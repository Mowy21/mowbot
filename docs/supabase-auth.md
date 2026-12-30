# Supabase authentication and workspace foundation

MowBot uses Supabase Auth and a multi-tenant PostgreSQL schema.

## Authentication

- `lib/supabase/client.ts`: browser client.
- `lib/supabase/server.ts`: server client using Next.js cookies.
- `middleware.ts`: validates Auth claims and protects `/app` and `/setup`.
- `app/login/page.tsx`: email/password sign-in and account registration.
- `app/auth/callback/route.ts`: exchanges the email confirmation code for a session.
- `app/reset-password/*`: guarded password-recovery flow.

## Environment

Set these values in local `.env.local` and in the Cloudflare Worker build/runtime configuration:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key or legacy anon key)

The service-role key is server-only and must never be placed in a `NEXT_PUBLIC_*` variable or browser bundle.

In Supabase Authentication URL Configuration, set the deployed MowBot origin as the Site URL and allow the deployed `/auth/callback` URL. For local development, allow `http://localhost:3000/auth/callback`.

## Database migrations and current production state

The repository contains these migration scripts:

1. `0001_initial_schema.sql`: multi-tenant tables, initial RLS policies and explicit API grants.
2. `0002_security_hardening.sql`: workspace creation RPC, membership protections and updated-at triggers.
3. `0003_tenant_integrity.sql`: composite foreign keys and tenant-consistency protections.
4. `0004_limit_owned_workspaces.sql`: one-workspace-per-account constraint and race-safe workspace creation.
5. `0005_restrict_trigger_function_execute.sql`: restricts direct execution of trigger functions.
6. `0006_service_role_webhook_permissions.sql`: grants the webhook service role only the table operations it uses.
7. `0007_move_rls_helpers_to_private.sql`: moves RLS helper functions to the non-exposed `private` schema.
8. `0008_index_foreign_keys.sql`: adds indexes for uncovered foreign keys.
9. `0009_split_admin_rls_policies.sql`: separates admin INSERT, UPDATE and DELETE policies from member SELECT policies.
10. `0010_harden_definer_search_path.sql`: puts `pg_catalog` before `public` in application SECURITY DEFINER routines.

Migrations 0008, 0009 and 0010 have been applied to the production database and verified. The live Supabase migration registry currently reports seven tracked migrations: `restrict_trigger_function_execute`, `service_role_webhook_permissions`, `limit_owned_workspaces`, `move_rls_helpers_to_private`, `index_foreign_keys`, `split_admin_rls_policies`, and `harden_definer_search_path`.

The original schema scripts 0001-0003 are present in the repository and the corresponding schema objects exist in production, but the migration registry is not a one-to-one record of every numbered SQL file. Reconcile this history before using a bulk migration push; do not blindly replay the numbered files against production.

The workspace creation RPC creates the workspace, assigns the authenticated user as owner, and seeds its business profile and assistant configuration. Each account is currently limited to one workspace.

## Current application scope

- `/login` supports email/password registration and sign-in.
- `/auth/callback` exchanges confirmation codes for a session.
- `/setup` creates the first workspace through `create_workspace`.
- `/app` loads the signed-in user's membership, workspace and business profile and shows setup progress derived from saved profile fields.
- `/app` is wrapped in an authenticated workspace shell with responsive navigation and a Supabase sign-out action.
- `/app/settings` lets workspace owners and admins update the business profile. Row-level security remains the database authorization boundary.
- `/app/channels` explains the WhatsApp Business coexistence onboarding path and displays the channel state from Supabase. Provider onboarding and real coexistence still require separate verification.
- `/app/knowledge` lists workspace knowledge sources from Supabase and allows owners/admins to create draft entries. Drafts are not yet indexed or used by an assistant.

Read-only and no-op write tests against both existing accounts confirmed that each account can access its own workspace data but cannot see or update the other account's workspace data. The tests were repeated after the RLS policy changes. These checks are useful evidence, but they are not a substitute for a full adversarial authorization test suite across every role and operation.

This is a working foundation, not a completed production release. WhatsApp provider onboarding, knowledge-source indexing and activation, coexistence verification, message delivery, team invitations, billing, monitoring and end-to-end security tests remain separate work items. Do not present those modules as active until they are implemented and tested.
