-- MowBot tenant-integrity hardening.
-- Apply after 0001_initial_schema.sql and 0002_security_hardening.sql.
-- This migration adds database-enforced workspace consistency for relationships
-- that must never cross tenant boundaries, and tightens membership administration.

-- Composite keys allow foreign keys to prove that related rows belong to the
-- same workspace, even if an application query accidentally mixes IDs.
create unique index if not exists channel_connections_workspace_id_id_uidx
  on public.channel_connections (workspace_id, id);
create unique index if not exists contacts_workspace_id_id_uidx
  on public.contacts (workspace_id, id);
create unique index if not exists conversations_workspace_id_id_uidx
  on public.conversations (workspace_id, id);

-- A conversation can only reference a contact from its own workspace.
alter table public.conversations
  drop constraint if exists conversations_contact_id_fkey;
alter table public.conversations
  add constraint conversations_workspace_contact_fkey
  foreign key (workspace_id, contact_id)
  references public.contacts (workspace_id, id)
  on delete cascade;

-- A message can only reference a conversation from its own workspace.
alter table public.messages
  drop constraint if exists messages_conversation_id_fkey;
alter table public.messages
  add constraint messages_workspace_conversation_fkey
  foreign key (workspace_id, conversation_id)
  references public.conversations (workspace_id, id)
  on delete cascade;

-- Connection and assignee are optional relationships. Validate them with a
-- SECURITY DEFINER trigger so the workspace_id column is never nulled by an
-- ON DELETE SET NULL action and RLS cannot hide a conflicting row.
create or replace function public.validate_conversation_workspace_links()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (
    select 1
    from public.contacts c
    where c.id = new.contact_id
      and c.workspace_id = new.workspace_id
  ) then
    raise exception 'Conversation contact must belong to the same workspace';
  end if;

  if new.connection_id is not null and not exists (
    select 1
    from public.channel_connections cc
    where cc.id = new.connection_id
      and cc.workspace_id = new.workspace_id
  ) then
    raise exception 'Conversation connection must belong to the same workspace';
  end if;

  if new.assigned_user_id is not null and not exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = new.workspace_id
      and wm.user_id = new.assigned_user_id
  ) then
    raise exception 'Conversation assignee must be a member of the same workspace';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_validate_conversation_workspace_links on public.conversations;
create trigger trg_validate_conversation_workspace_links
before insert or update of workspace_id, contact_id, connection_id, assigned_user_id
on public.conversations
for each row execute function public.validate_conversation_workspace_links();

-- Membership changes must not let an administrator manage another admin or
-- grant/revoke owner/admin privileges. Only an owner can do that.
create or replace function public.guard_workspace_membership_changes()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  actor_role text;
  owner_count integer;
begin
  -- Trusted server-side operations may manage memberships; ordinary users
  -- must pass the owner/admin checks below.
  if auth.role() = 'service_role' then
    if tg_op = 'DELETE' then
      return old;
    end if;
    return new;
  end if;

  select wm.role into actor_role
  from public.workspace_members wm
  where wm.workspace_id = old.workspace_id
    and wm.user_id = auth.uid();

  if actor_role is null then
    raise exception 'A workspace owner or administrator must perform this action';
  end if;

  if tg_op = 'UPDATE' then
    if new.workspace_id <> old.workspace_id or new.user_id <> old.user_id then
      raise exception 'Membership identity cannot be changed';
    end if;

    if actor_role = 'admin'
       and (old.role not in ('agent', 'analyst') or new.role not in ('agent', 'analyst')) then
      raise exception 'Only an owner can modify administrator or owner memberships';
    end if;

    if old.role = 'owner' and actor_role <> 'owner' then
      raise exception 'Only an owner can modify an owner membership';
    end if;

    if new.role = 'owner' and old.role <> 'owner' and actor_role <> 'owner' then
      raise exception 'Only an owner can promote another member to owner';
    end if;

    if old.role = 'owner' and new.role <> 'owner' then
      select count(*) into owner_count
      from public.workspace_members
      where workspace_id = old.workspace_id and role = 'owner';
      if owner_count <= 1 then
        raise exception 'A workspace must retain at least one owner';
      end if;
    end if;

    return new;
  end if;

  if tg_op = 'DELETE' then
    if actor_role = 'admin' and old.role not in ('agent', 'analyst') then
      raise exception 'Only an owner can remove administrator or owner memberships';
    end if;

    if old.role = 'owner' and actor_role <> 'owner' then
      raise exception 'Only an owner can remove an owner membership';
    end if;

    if old.role = 'owner' then
      select count(*) into owner_count
      from public.workspace_members
      where workspace_id = old.workspace_id and role = 'owner';
      if owner_count <= 1 then
        raise exception 'A workspace must retain at least one owner';
      end if;
    end if;

    -- Clear assignments before the member is removed, avoiding orphaned
    -- conversation ownership while retaining the conversation history.
    update public.conversations
      set assigned_user_id = null
      where workspace_id = old.workspace_id
        and assigned_user_id = old.user_id;

    return old;
  end if;

  return null;
end;
$$;

-- Replace the policies from 0002 with role-sensitive membership policies.
drop policy if exists "owners and admins add non-owner members" on public.workspace_members;
drop policy if exists "owners and admins update memberships" on public.workspace_members;
drop policy if exists "owners and admins remove memberships" on public.workspace_members;

create policy "owners and admins add permitted members" on public.workspace_members
for insert to authenticated
with check (
  (
    role in ('agent', 'analyst')
    and public.has_workspace_role(workspace_id, array['owner','admin'])
  )
  or
  (
    role = 'admin'
    and public.has_workspace_role(workspace_id, array['owner'])
  )
);

create policy "owners and admins update permitted members" on public.workspace_members
for update to authenticated
using (
  public.has_workspace_role(workspace_id, array['owner'])
  or (
    role in ('agent', 'analyst')
    and public.has_workspace_role(workspace_id, array['admin'])
  )
)
with check (
  public.has_workspace_role(workspace_id, array['owner'])
  or (
    role in ('agent', 'analyst')
    and public.has_workspace_role(workspace_id, array['admin'])
  )
);

create policy "owners and admins remove permitted members" on public.workspace_members
for delete to authenticated
using (
  public.has_workspace_role(workspace_id, array['owner'])
  or (
    role in ('agent', 'analyst')
    and public.has_workspace_role(workspace_id, array['admin'])
  )
);

-- The trigger must also run for DELETE/UPDATE after policy checks.

-- A linked channel connection cannot be moved to another workspace after
-- conversations have started using it.
create or replace function public.prevent_channel_connection_workspace_move()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.workspace_id <> old.workspace_id and exists (
    select 1
    from public.conversations c
    where c.connection_id = old.id
  ) then
    raise exception 'A channel connection used by conversations cannot change workspace';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_prevent_channel_connection_workspace_move on public.channel_connections;
create trigger trg_prevent_channel_connection_workspace_move
before update of workspace_id on public.channel_connections
for each row execute function public.prevent_channel_connection_workspace_move();
