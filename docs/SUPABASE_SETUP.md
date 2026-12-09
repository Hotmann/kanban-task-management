# Supabase project setup

This guide prepares the Supabase project for local development. Do not paste passwords, service-role keys or provider secrets into GitHub, chat messages or frontend source files.

## 1. Create the project

1. Sign in to the Supabase dashboard at https://supabase.com/dashboard.
2. Create an organization if you do not already have one.
3. Create a new project for this application.
4. Use a temporary, descriptive project name. The product brand can be applied later.
5. Choose a strong database password and store it in a password manager. Do not commit it.
6. Choose a region close to the majority of the expected users and your latency requirements. The region cannot be treated as a cosmetic setting; select carefully before creating production data.
7. Select a suitable plan for development. We can review production requirements and costs before launch.
8. Wait for the database project to finish provisioning.

## 2. Record the safe project details

In Project Settings / API (the dashboard labels may change), locate:

- Project URL.
- Publishable/anon client key.

These are the browser application's public connection details. They are not substitutes for database security: Row Level Security must be enabled and correctly configured on every exposed table.

Never expose:

- Database password.
- Service-role key / secret key.
- Supabase access tokens.
- AI provider API keys.

Do not send secrets to ChatGPT. When configuration is needed, enter them locally in your own environment.

## 3. Configure local environment

The frontend migration to Vite is complete. When beginning Supabase integration, create a local .env.local file in the repository root using the variable names in `.env.example`.

Set:

- `VITE_SUPABASE_URL` to the Project URL.
- `VITE_SUPABASE_ANON_KEY` to the public client key.

Vite exposes variables prefixed with `VITE_` to browser code. Therefore only public values belong there. Keep service-role credentials and AI provider keys in Supabase Edge Function secrets, never in `VITE_*` variables.

The repository ignores local environment files. Verify this before adding any credentials.

## 4. Authentication configuration

For the first implementation milestone:

- Enable email/password authentication.
- Configure the project's site URL and local development redirect URL.
- Keep email confirmation enabled for production; use the dashboard's development settings intentionally while testing.
- Add Google OAuth only after the basic email flow works and the OAuth client credentials are configured securely.
- Configure password reset and email templates before launch.

We will implement profile creation and personal-workspace provisioning through a trusted database trigger or server-side flow with transaction-safe behavior. The exact implementation will be chosen alongside the first migrations.

## 5. Before connecting application data

Do not create production tables manually in the dashboard. We will define schema changes as committed Supabase SQL migrations, then apply and test them in the development project.

The initial schema will include profiles, workspaces, workspace memberships, projects, boards, columns, tasks and related records. RLS policies will ensure a user can only access workspaces they belong to and only perform actions allowed by their role.

## 6. What to bring back to the project

Once the project is provisioned, report only:

- Whether project creation succeeded.
- The project region selected.
- Whether you can see the Project URL and public client key in the dashboard.

Do not paste the key or password here. We can then configure your local environment and proceed with migrations safely.
