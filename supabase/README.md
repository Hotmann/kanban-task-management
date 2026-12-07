# Supabase backend

Database schema changes must be committed as SQL migrations in `supabase/migrations/`.

Do not store credentials in this directory. Use the Supabase CLI for local development and migration application after the Supabase project has been created and linked.

Before implementing application queries:
1. Define tables, constraints, indexes and foreign keys in migrations.
2. Enable Row Level Security on all user/workspace data tables.
3. Add and test membership/role policies.
4. Verify access using at least two users in separate workspaces.
5. Keep service-role operations in trusted server-side functions only.

The initial migrations will be authored after project provisioning and schema review. No database schema has been applied yet.
