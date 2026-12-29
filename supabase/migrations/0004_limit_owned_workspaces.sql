-- Enforce the product rule: each account belongs to exactly one workspace.
-- Stop with a clear message if legacy data already links an account to multiple
-- workspaces; do not silently detach users from an existing team.
do $$
begin
  if exists (
    select 1
    from public.workspace_members
    group by user_id
    having count(distinct workspace_id) > 1
  ) then
    raise exception 'Cannot enforce one workspace per account: some accounts belong to multiple workspaces. Review workspace_members before retrying.';
  end if;
end;
$$;

-- Database-level guarantee for every membership write, not only workspace
-- creation through the RPC. Each user can have one workspace membership.
create unique index if not exists workspace_members_one_workspace_per_user_uidx
  on public.workspace_members (user_id);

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
  ) then
    raise exception 'This account already belongs to a workspace';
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
