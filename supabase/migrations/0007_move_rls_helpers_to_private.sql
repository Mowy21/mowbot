-- Move RLS helper functions out of the exposed public API schema.
-- Policies keep their function dependencies by OID when the functions move.
create schema private;

revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

alter function public.has_workspace_role(uuid, text[]) set schema private;
alter function public.is_workspace_member(uuid) set schema private;

alter function private.has_workspace_role(uuid, text[])
  set search_path = pg_catalog, public;
alter function private.is_workspace_member(uuid)
  set search_path = pg_catalog, public;

revoke all on function private.has_workspace_role(uuid, text[])
  from public, anon;
revoke all on function private.is_workspace_member(uuid)
  from public, anon;

grant execute on function private.has_workspace_role(uuid, text[])
  to authenticated;
grant execute on function private.is_workspace_member(uuid)
  to authenticated;
