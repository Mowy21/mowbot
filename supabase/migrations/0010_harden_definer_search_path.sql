-- Put pg_catalog before public for SECURITY DEFINER routines.
-- All application objects referenced by these functions are schema-qualified.
alter function public.create_workspace(text, text)
  set search_path = pg_catalog, public;

alter function public.guard_workspace_membership_changes()
  set search_path = pg_catalog, public;

alter function public.prevent_channel_connection_workspace_move()
  set search_path = pg_catalog, public;

alter function public.validate_conversation_workspace_links()
  set search_path = pg_catalog, public;
