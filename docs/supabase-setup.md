# Supabase setup for MowBot

This repository contains the initial multi-tenant database design. The migrations are source code only: they do not create a Supabase project, run automatically, or enable authentication until an administrator applies them.

## Required order

1. Create a Supabase project in the free tier while evaluating the MVP.
2. Open the project's SQL Editor.
3. Review and run `supabase/migrations/0001_initial_schema.sql`.
4. Review and run `supabase/migrations/0002_security_hardening.sql`.
5. Review and run `supabase/migrations/0003_tenant_integrity.sql`.
6. In Authentication settings, configure the allowed sign-in methods and site URL before inviting real users.
7. Add the project URL and publishable/anon key to the deployment environment as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
8. Keep the service-role key server-only. Never prefix it with `NEXT_PUBLIC_`, commit it, or expose it in browser code.

## Workspace creation

After authentication is integrated, the application should call the `public.create_workspace(name, slug)` RPC for the signed-in user. The function creates the workspace, owner membership, business profile, and an inactive assistant in one database transaction.

## Tenant integrity and permissions

- Row Level Security is enabled for workspace-owned tables in migration 0001.
- Migration 0002 restricts membership role escalation and prevents removing the last workspace owner.
- Migration 0003 adds database-enforced workspace consistency for conversation/contact and message/conversation relationships.
- Migration 0003 also validates that a conversation's optional channel connection and assignee belong to the same workspace.
- Only owners can add, modify, or remove administrator memberships. Administrators can manage agent and analyst memberships.
- Removing a workspace member clears that member's conversation assignments but preserves conversation history.
- Channel credentials and provider tokens must be stored server-side, never in browser storage.
- The service-role key bypasses RLS and must only be used in trusted server code.
- Do not import real customer data until authentication, authorization, backups, and tenant-isolation tests have been reviewed.

## Current status

The migrations have not been applied to a live database. The dashboard's demo data is browser-local and is not connected to Supabase. WhatsApp, AI messaging, billing, and production account management are not enabled by these files.
