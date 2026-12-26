# Supabase authentication foundation

The repository includes the first integration layer for Supabase Auth:

- `lib/supabase/client.ts`: browser client.
- `lib/supabase/server.ts`: server client using Next.js cookies.
- `middleware.ts`: refreshes/validates the Auth token when Supabase environment variables exist.
- `app/login/page.tsx`: email/password sign-in and account registration.
- `app/auth/callback/route.ts`: exchanges the email confirmation code for a session.

## Environment

Set these values in local `.env.local` and in the Cloudflare Worker environment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key or legacy anon key)

Never put a service-role key in a `NEXT_PUBLIC_*` variable or in browser code.

In Supabase Authentication URL Configuration, set the deployed MowBot origin as the Site URL and add `https://YOUR_MOWBOT_DOMAIN/auth/callback` to the allowed Redirect URLs. For local development, add `http://localhost:3000/auth/callback`.

## Current limitations

This is an authentication foundation, not a completed production access-control rollout. The root route remains the clearly labelled local demo. The new `/app` route requires a valid Supabase session, loads the signed-in user's workspace membership and workspace profile, and redirects users without a workspace to `/setup`. The setup form calls the `create_workspace` RPC. Middleware protects `/app` and `/setup` when Supabase is configured. The remaining work is to validate these flows against a real Supabase project, add role-specific authorization for every operation, and replace the local demo modules with database-backed features.

The SQL migrations in `supabase/migrations` have not been applied to a live Supabase project. Validate them in a new test project before production use.
