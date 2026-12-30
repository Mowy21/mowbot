-- Split broad admin ALL policies into explicit write policies.
-- The existing member SELECT policies already allow admins to read their own
-- workspace because admins are workspace members. This preserves access while
-- avoiding overlapping permissive SELECT policies.

drop policy if exists "admins manage assistant" on public.assistants;
create policy "admins insert assistant" on public.assistants
  for insert to authenticated
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins update assistant" on public.assistants
  for update to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']))
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins delete assistant" on public.assistants
  for delete to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']));

drop policy if exists "admins manage business profile" on public.business_profiles;
create policy "admins insert business profile" on public.business_profiles
  for insert to authenticated
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins update business profile" on public.business_profiles
  for update to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']))
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins delete business profile" on public.business_profiles
  for delete to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']));

drop policy if exists "admins manage channel connections" on public.channel_connections;
create policy "admins insert channel connections" on public.channel_connections
  for insert to authenticated
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins update channel connections" on public.channel_connections
  for update to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']))
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins delete channel connections" on public.channel_connections
  for delete to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']));

drop policy if exists "admins manage knowledge" on public.knowledge_sources;
create policy "admins insert knowledge" on public.knowledge_sources
  for insert to authenticated
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins update knowledge" on public.knowledge_sources
  for update to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']))
  with check (private.has_workspace_role(workspace_id, array['owner', 'admin']));
create policy "admins delete knowledge" on public.knowledge_sources
  for delete to authenticated
  using (private.has_workspace_role(workspace_id, array['owner', 'admin']));
