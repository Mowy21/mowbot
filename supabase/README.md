# Supabase database

MowBot uses PostgreSQL with Row Level Security (RLS). The initial schema is in `migrations/0001_initial_schema.sql`.

## Setup (when ready)

1. Create a free Supabase project only when we are ready to configure the backend.
2. Open the SQL Editor and review/run the migration.
3. Configure the project URL and anon key in server/client environment variables as appropriate.
4. Keep the service-role key server-only. Never expose it through `NEXT_PUBLIC_*` or commit it.
5. Implement server-side workspace provisioning as one trusted transaction: create workspace, add the authenticated user as `owner`, and create the business profile and default assistant.
6. Add automated RLS tests with at least two users and two workspaces before using real customer data.

The schema is a starting migration, not a claim that authentication or database access is already wired into the app. The webhook events table is intentionally inaccessible to browser roles.
