# Supabase authentication and workspace foundation

MowBot uses Supabase Auth and a multi-tenant PostgreSQL schema.

## Authentication

- `lib/supabase/client.ts`: browser client.
- `lib/supabase/server.ts`: server client using Next.js cookies.
- `middleware.ts`: refreshes/validates the Auth token and protects `/app` and `/setup`.
- `app/login/page.tsx`: email/password sign-in and account registration.
- `app/auth/callback/route.ts`: exchanges the email confirmation code for a session.

## Environment

Set these values in local `.env.local` and in the Cloudflare Worker build/runtime configuration:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key or legacy anon key)

Never put a service-role or secret key in a `NEXT_PUBLIC_*` variable or in browser code.

In Supabase Authentication URL Configuration, set the deployed MowBot origin as the Site URL and allow the deployed `/auth/callback` URL. For local development, allow `http://localhost:3000/auth/callback`.

## Database

The three migrations in `supabase/migrations` have been applied successfully to the current Supabase project:

1. `0001_initial_schema.sql`: multi-tenant tables, initial RLS policies and explicit API grants.
2. `0002_security_hardening.sql`: workspace creation RPC, membership protections and updated-at triggers.
3. `0003_tenant_integrity.sql`: composite foreign keys and tenant-consistency protections.

The workspace creation RPC creates the workspace, assigns the authenticated user as owner, and seeds its business profile and assistant configuration.

## Current application scope

- `/login` supports email/password registration and sign-in.
- `/auth/callback` exchanges confirmation codes for a session.
- `/setup` creates the first workspace through `create_workspace`.
- `/app` loads the signed-in user's membership, workspace and business profile and shows setup progress derived from saved profile fields.
- `/app` is wrapped in an authenticated workspace shell with responsive navigation and a Supabase sign-out action.
- `/app/settings` lets workspace owners and admins update the business profile. Row-level security remains the database authorization boundary.
- `/app/channels` explains the WhatsApp Business coexistence onboarding path and accurately displays the channel as disconnected while provider approval and connection work remain pending. It does not collect credentials or claim to have connected a number.
- `/app/knowledge` lists workspace knowledge sources from Supabase and allows owners/admins to create draft entries. RLS and a server-side role check protect writes; drafts are not yet indexed or used by an assistant.

The initial account and workspace flow has been exercised successfully: registration, email confirmation, sign-in, workspace creation, and loading the workspace membership/profile. These checks validate the onboarding path only; they are not a substitute for automated authorization tests, tenant-isolation tests, or a broader security review.

This is a working foundation, not a completed production release. WhatsApp provider onboarding, knowledge-source editing, activation and indexing, an actual embedded connection flow, coexistence verification, webhook processing, conversations, message delivery, team invitations, billing, monitoring and end-to-end security tests remain separate work items. The current channel page is onboarding guidance only; it is not an active integration. Do not present those modules as active until they are implemented and tested.
