-- Trusted workspace bootstrap. A new tenant and its owner membership must be
-- created atomically; a browser must never be able to self-assign ownership.
create or replace function public.create_workspace_for_current_user(
  p_name text,
  p_slug text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := (select auth.uid());
  new_workspace_id uuid;
begin
  if current_user_id is null then
    raise exception 'Authentication required' using errcode = '28000';
  end if;

  if p_name is null or char_length(trim(p_name)) < 2 or char_length(trim(p_name)) > 120 then
    raise exception 'Workspace name must contain between 2 and 120 characters' using errcode = '22023';
  end if;

  if p_slug is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or char_length(p_slug) > 80 then
    raise exception 'Invalid workspace slug' using errcode = '22023';
  end if;

  insert into public.workspaces (name, slug, created_by)
  values (trim(p_name), p_slug, current_user_id)
  returning id into new_workspace_id;

  insert into public.workspace_members (workspace_id, user_id, role)
  values (new_workspace_id, current_user_id, 'owner');

  insert into public.business_profiles (workspace_id)
  values (new_workspace_id);

  insert into public.assistants (workspace_id)
  values (new_workspace_id);

  return new_workspace_id;
end;
$$;

revoke all on function public.is_workspace_member(uuid) from public;
revoke all on function public.has_workspace_role(uuid, public.workspace_role[]) from public;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;

revoke all on function public.create_workspace_for_current_user(text, text) from public;
revoke all on function public.create_workspace_for_current_user(text, text) from anon;
grant execute on function public.create_workspace_for_current_user(text, text) to authenticated;

-- Keep updated_at consistent for mutable business records.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger workspaces_set_updated_at before update on public.workspaces
for each row execute function public.set_updated_at();
create trigger business_profiles_set_updated_at before update on public.business_profiles
for each row execute function public.set_updated_at();
create trigger knowledge_sources_set_updated_at before update on public.knowledge_sources
for each row execute function public.set_updated_at();
create trigger products_set_updated_at before update on public.products
for each row execute function public.set_updated_at();
create trigger assistants_set_updated_at before update on public.assistants
for each row execute function public.set_updated_at();
create trigger channel_connections_set_updated_at before update on public.channel_connections
for each row execute function public.set_updated_at();
create trigger contacts_set_updated_at before update on public.contacts
for each row execute function public.set_updated_at();
create trigger conversations_set_updated_at before update on public.conversations
for each row execute function public.set_updated_at();
