-- The YCloud webhook uses the server-only service-role client.
-- BYPASSRLS does not replace SQL table privileges, so grant only the
-- operations used by app/api/webhooks/ycloud/route.ts.

-- The webhook filters by provider and provider_event_id when updating or
-- deleting, so the service role also needs SELECT on this server-only table.
grant select, insert, update, delete
on table public.webhook_events
to service_role;

grant select, insert, update
on table public.channel_connections
to service_role;
