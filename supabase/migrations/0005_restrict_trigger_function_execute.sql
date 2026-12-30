-- Restrict direct API execution of database trigger/event-trigger functions.
-- PostgreSQL invokes these functions through their attached triggers; callers
-- do not need EXECUTE privileges to cause a trigger to run through its table
-- operation. Keep only the RPC helpers that the application intentionally uses.

revoke all on function public.guard_workspace_membership_changes()
  from public, anon, authenticated;

revoke all on function public.prevent_channel_connection_workspace_move()
  from public, anon, authenticated;

revoke all on function public.validate_conversation_workspace_links()
  from public, anon, authenticated;

revoke all on function public.rls_auto_enable()
  from public, anon, authenticated;

revoke all on function public.set_updated_at()
  from public, anon, authenticated;

-- Intentionally retain EXECUTE for:
--   public.create_workspace(text, text)       authenticated workspace setup
--   public.is_workspace_member(uuid)           RLS membership checks
--   public.has_workspace_role(uuid, text[])    RLS role checks
