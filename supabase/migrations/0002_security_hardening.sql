-- MowBot security hardening and workspace bootstrap.
-- Apply after 0001_initial_schema.sql. Review in a non-production Supabase project first.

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
  select wm.role into actor_role
  from public.workspace_members wm
  where wm.workspace_id = old.workspace_id
    and wm.user_id = auth.uid();

  if tg_op = 'UPDATE' then
    if new.workspace_id <> old.workspace_id or new.user_id <> old.user_id then
      raise exception 'Membership identity cannot be changed';
    end if;

    if old.role = 'owner' and actor_role is distinct from 'owner' then
      raise exception 'Only an owner can modify an owner membership';
    end if;

    if new.role = 'owner' and old.role <> 'owner' and actor_role is distinct from 'owner' then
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
    if old.role = 'owner' and actor_role is distinct from 'owner' then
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

    return old;
  end if;

  return null;
end;
$$;

drop trigger if exists trg_guard_workspace_membership_changes on public.workspace_members;
create trigger trg_guard_workspace_membership_changes
before update or delete on public.workspace_members
for each row execute function public.guard_workspace_membership_changes();

create or replace function public.create_workspace(
  p_name text,
  p_slug text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_workspace_id uuid;
  clean_name text := trim(coalesce(p_name, ''));
  clean_slug text := lower(trim(coalesce(p_slug, '')));
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if char_length(clean_name) < 1 or char_length(clean_name) > 120 then
    raise exception 'Workspace name must contain 1 to 120 characters';
  end if;

  if clean_slug !~ '^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$' then
    raise exception 'Workspace slug must be 3 to 60 characters using lowercase letters, numbers and hyphens';
  end if;

  insert into public.workspaces (name, slug)
  values (clean_name, clean_slug)
  returning id into new_workspace_id;

  insert into public.workspace_members (workspace_id, user_id, role)
  values (new_workspace_id, auth.uid(), 'owner');

  insert into public.business_profiles (workspace_id, business_name)
  values (new_workspace_id, clean_name);

  insert into public.assistants (workspace_id)
  values (new_workspace_id);

  return new_workspace_id;
end;
$$;

revoke all on function public.create_workspace(text, text) from public;
grant execute on function public.create_workspace(text, text) to authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'workspaces',
    'business_profiles',
    'knowledge_sources',
    'assistants',
    'channel_connections',
    'contacts',
    'conversations'
  ]
  loop
    execute format('drop trigger if exists trg_%I_updated_at on public.%I', table_name, table_name);
    execute format(
      'create trigger trg_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name, table_name
    );
  end loop;
end;
$$;

create index if not exists idx_contacts_workspace on public.contacts(workspace_id, created_at desc);
create index if not exists idx_messages_workspace_created on public.messages(workspace_id, created_at desc);
create index if not exists idx_conversations_assigned on public.conversations(workspace_id, assigned_user_id, status);

-- Replace the broad ALL policy from 0001 with explicit membership operations.
drop policy if exists "owners and admins manage memberships" on public.workspace_members;

create policy "owners and admins add non-owner members" on public.workspace_members
for insert to authenticated
with check (
  role in ('admin', 'agent', 'analyst')
  and public.has_workspace_role(workspace_id, array['owner','admin'])
);

create policy "owners and admins update memberships" on public.workspace_members
for update to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']))
with check (public.has_workspace_role(workspace_id, array['owner','admin']));

create policy "owners and admins remove memberships" on public.workspace_members
for delete to authenticated
using (public.has_workspace_role(workspace_id, array['owner','admin']));
