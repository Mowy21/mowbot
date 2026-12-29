-- Enforce the current product model: one owned workspace per account.
-- Fail with a clear message instead of silently choosing a workspace if legacy
-- data already contains duplicate owner memberships.
do $$
begin
  if exists (
    select 1
    from public.workspace_members
    where role = 'owner'
    group by user_id
    having count(*) > 1
  ) then
    raise exception 'Cannot enforce one owned workspace: duplicate owner memberships exist. Review workspace_members before retrying.';
  end if;
end;
$$;

-- Database-level guarantee, including writes that do not call create_workspace.
create unique index if not exists workspace_members_one_owned_workspace_per_user_uidx
  on public.workspace_members (user_id)
  where role = 'owner';

-- The transaction-scoped advisory lock closes the race where parallel requests
-- could otherwise create multiple workspaces for the same user.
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

  perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text, 0));

  if exists (
    select 1
    from public.workspace_members wm
    where wm.user_id = auth.uid()
      and wm.role = 'owner'
  ) then
    raise exception 'This account already owns a workspace';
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
