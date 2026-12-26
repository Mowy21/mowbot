# Supabase authentication foundation

The repository includes the first integration layer for Supabase Auth:

- `lib/supabase/client.ts`: browser client.
- `lib/supabase/server.ts`: server client using Next.js cookies.
- `middleware.ts`: refreshes/validates the Auth token when Supabase environment variables exist.
- `app/login/page.tsx`: email/password sign-in and account registration.
- `app/auth/callback/route.ts`: exchanges the email confirmation code for a session.

## Environment

Set these values in local `.env.local` and in the Cloudflare Worker build/runtime environment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key or legacy anon key)

Never put a service-role or secret key in a `NEXT_PUBLIC_*` variable or in browser code.

In Supabase Authentication URL Configuration, set the deployed MowBot origin as the Site URL and add the deployed `/auth/callback` URL to the allowed Redirect URLs. For local development, add `http://localhost:3000/auth/callback`.

## Database setup status

The following migrations have been applied successfully to the current Supabase project:

- `0001_initial_schema.sql`
- `0002_security_hardening.sql`
- `0003_tenant_integrity.sql`

The initial account and workspace flow has also been exercised successfully in the deployed app: account registration, email confirmation, sign-in, workspace creation, and loading the workspace membership/profile.

These checks confirm the basic onboarding path only. They are not a substitute for automated authorization tests, tenant-isolation tests, or a broader security review.

## Current limitations

This is an authentication and workspace foundation, not a completed production access-control rollout. The root route remains the clearly labelled local demo. The `/app` route requires a valid Supabase session, loads the signed-in user's workspace membership and workspace profile, and redirects users without a workspace to `/setup`. The setup form calls the `create_workspace` RPC. Middleware protects `/app` and `/setup` when Supabase is configured.

Before treating the product as production-ready, remaining work includes role-specific authorization for every operation, automated tests for row-level security and tenant isolation, database-backed business modules, and end-to-end tests for critical user flows.
