# Technical foundation

## Historical repository audit

Repository: `Hotmann/kanban-task-management`

Default branch: `master`

### Original technology stack

- React 18.2
- TypeScript 4.9 (strict mode enabled)
- Tailwind CSS 3.3
- Redux Toolkit 1.9 and React Redux 8
- Create React App / react-scripts 5
- Static sample board data in `src/data/data.json`

### Existing structure

- `src/components`: Header, NavBar, Task, Status, Modal, dropdown and UI components.
- `src/container`: Board, Sidebar, TaskModal and EditTask.
- `src/redux`: board, modal and theme state.
- `src/data/data.json`: static Kanban sample data.

### Initial findings

- The project is already TypeScript; no language conversion is required.
- The current application is a frontend challenge implementation backed by local JSON and localStorage.
- No Supabase integration, authentication, server data layer or backend authorization was found in the inspected files.
- The current Redux reducers contain browser side effects (localStorage/document access) and should be refactored before they become a production data boundary.
- The modal reducer imports `useDispatch` despite not using it; React hooks must not be called inside reducers.
- Some task-editing behavior appears incomplete or placeholder-based. The existing task model is limited to title, description, status and subtasks.
- The current app shell includes temporary fixed-position red debug UI in `App.tsx`.
- The README is still the Create React App starter README.
- The repository has one branch, `master`, and the initial codebase is preserved there.

This is an initial source audit, not a full interaction or runtime audit. We still need to verify behavior in a running browser and establish a baseline build/test result before removing or replacing existing behavior.

Additional verified findings from the component and configuration review:

- Board selection is populated from the bundled JSON file in the navigation; the "Add New Board" handler is empty.
- The header's "Add New Task" control has no implemented action.
- The board renderer displays columns and task cards, but no drag-and-drop implementation is present in the inspected component.
- The board reducer persists the selected board to localStorage, while the modal reducer separately rewrites board data in localStorage. This creates split state ownership and risks inconsistent updates.
- Task status and subtask updates are implemented through the modal reducer, but the task data model uses numeric IDs and has no workspace/project/assignee/priority/due-date fields.
- The "Edit Task" container is incomplete: the current rendered form does not provide a complete editable task form, and its add/remove subtask handlers do not implement the intended operations reliably.
- Dropdown items are presentational text rather than functional buttons.
- The theme reducer reads and writes browser globals, and the theme toggle dispatches initialization from an effect. Side effects should move outside reducers.
- The current app test still expects the Create React App "Learn React" link, which is absent from the product UI. This is a stale test and is expected to fail; it has not been executed in this environment.
- Tailwind currently replaces the full colour palette with challenge-specific colours. We should migrate these values into semantic design tokens rather than simply append another palette.
- The HTML title and description remain Create React App placeholders.
- .gitignore excludes several local environment files, but the foundation will add an explicit .env.example and continue to keep actual credentials untracked.

This remains a source-level audit. The GitHub connector can inspect and modify repository files, but it has not run the application or its npm scripts. We still need a local runtime/build/test baseline before removing or replacing existing behavior.

## Architecture decisions

### Frontend

- React + TypeScript.
- Vite for development and production bundling; the CRA migration is complete.
- Keep React 18 during the initial migration to reduce simultaneous change.
- Tailwind CSS with product design tokens and light/dark themes.
- Redux Toolkit for client/UI state only where appropriate.
- TanStack Query for server-state fetching, caching, invalidation and mutations.
- React Hook Form + Zod for forms and runtime validation.
- dnd-kit for accessible drag-and-drop.
- Lucide React for consistent iconography.
- Vitest + React Testing Library for unit/component tests.
- Playwright for critical end-to-end journeys.

### Backend

Supabase provides:

- PostgreSQL as the source of truth.
- Supabase Auth.
- Row Level Security for tenant and role enforcement.
- Realtime for collaboration updates.
- Storage for task attachments.
- Edge Functions for trusted server-side operations, AI provider calls and usage enforcement.

### AI boundary

- Provider secrets remain in Edge Function secrets.
- Browser clients call authenticated Edge Functions.
- Each request validates the user, active workspace, membership, role and usage entitlement.
- AI responses are schema-validated before becoming proposals or actions.
- AI never receives authority merely because it generated an instruction.
- Persist conversations and structured proposals with appropriate workspace/user ownership.
- Require user confirmation before applying consequential changes.
- Record usage for plan limits, cost monitoring and abuse prevention.

### Deployment

- Vercel hosts the frontend and preview deployments.
- Supabase hosts backend services and database.
- Environment variables are separated for local, preview and production.
- Only public Supabase project URL and anon/publishable key may be used in browser code; service-role and AI provider secrets must never be exposed.

## Initial domain model

All workspace-owned resources include `workspace_id` directly or through a parent relationship that is enforced by database policies.

- `profiles`
- `workspaces`
- `workspace_members`
- `projects`
- `boards`
- `columns`
- `tasks`
- `subtasks`
- `labels`
- `task_labels`
- `comments`
- `attachments`
- `activity_logs`
- `notifications`
- `reminders`
- `ai_conversations`
- `ai_messages`
- `ai_proposals`
- `subscriptions`
- `usage_records`
- `plan_entitlements`

The detailed schema, foreign keys, indexes, constraints, triggers and RLS policies will be designed in versioned Supabase migrations before application features depend on them.

## Proposed source organization

```
src/
  app/
    providers/
    router/
  components/
    ui/
    layout/
  features/
    auth/
    workspaces/
    projects/
    boards/
    tasks/
    calendar/
    assistant/
    notifications/
    settings/
  hooks/
  lib/
    supabase/
    validation/
  services/
  store/
  styles/
  types/
supabase/
  functions/
  migrations/
docs/
```

Feature modules own their UI, hooks, schemas and service interfaces. Shared components remain generic and reusable.

## Implementation milestones

1. Baseline audit: inspect all source files, run the existing app, document behavior and capture baseline checks.
2. Tooling migration: move CRA to Vite, retain React 18 and TypeScript, restore build/test/lint workflows.
3. Application foundation: app shell, routing, design tokens, theme handling, typed service boundaries.
4. Supabase foundation: project configuration, environment validation, migrations, Auth, profiles, personal workspace creation and RLS.
5. Core productivity: workspace switching, projects, boards, task CRUD, views, search and filters.
6. Collaboration: invitations, roles, comments, activity, notifications and realtime updates.
7. AI chat: secure Edge Function, workspace context, validated structured proposals, approvals and usage tracking.
8. Voice: push-to-talk interaction, transcription and spoken responses, followed by realtime voice improvements.
9. Billing and launch readiness: entitlements, payment integration, analytics, accessibility, performance, security review and deployment.

## Working agreements

- Work on feature branches; do not develop directly on `master`.
- Make small, reviewable commits.
- Do not remove existing functionality without understanding and recording it.
- Run relevant checks after each meaningful change.
- Never claim a build or test passed unless it was actually run.
- Keep secrets out of source control.
- Database changes are migrations, not manual-only dashboard edits.
- Keep production deployment and schema changes deliberate and reversible.
