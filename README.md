# AI-Powered Productivity Platform

> Working title only. The official product name and brand identity
> will be established during the branding and product design phase.

An AI-powered productivity and task management platform for individuals and teams, currently under active development.

The project started as a React-based Kanban application and is being developed into a comprehensive productivity SaaS platform that combines project management, personal planning, team collaboration and conversational AI.

## Product vision

The platform aims to help individuals and teams organise their work, manage responsibilities, plan projects and turn goals into actionable tasks.

Core task management will remain fully usable without AI. AI capabilities will provide contextual assistance through text and voice, with appropriate user approval and permission controls.

## Planned capabilities

- Personal and team workspaces.
- Project and task management.
- Kanban, list and calendar views.
- Personal productivity and daily planning.
- Task assignments, priorities, deadlines and subtasks.
- Team collaboration and real-time updates.
- AI-assisted task creation, project planning and productivity insights.
- Conversational AI through text and voice.
- Freemium subscription plans.

These capabilities describe the intended product scope. They are not all implemented yet.

## Current development status

The initial development tooling migration is complete. The application has been migrated from Create React App to Vite, with a modern TypeScript configuration and Vitest testing infrastructure.

The existing Kanban interface remains the application foundation. Backend integration, authentication, production data persistence, branding and expanded productivity features are planned for subsequent development milestones.

## Technology stack

### Frontend

- React 18
- TypeScript 5.9
- Vite 8
- Redux Toolkit
- React Redux
- Tailwind CSS 3.4

### Testing

- Vitest 4
- React Testing Library
- DOM Testing Library
- Testing Library User Event
- Jest DOM
- jsdom

### Planned backend and infrastructure

- Supabase PostgreSQL
- Supabase Auth
- Row Level Security
- Supabase Realtime
- Supabase Storage
- Supabase Edge Functions
- Vercel

## Getting started

### Prerequisites

- Git
- Node.js 24.x
- npm 11 or newer

The verified development environment uses Node.js 24.23.0 and npm 11.21.3.

The repository includes an `.nvmrc` file containing the reference Node.js version.

### Clone the repository

```bash
git clone https://github.com/Hotmann/kanban-task-management.git
cd kanban-task-management
```

Switch to the active development branch:

```bash
git switch foundation/product-spec-and-architecture
```

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser, or use the URL displayed in the terminal.

## Available commands

| Command              | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `npm run dev`        | Start the Vite development server                           |
| `npm start`          | Alternative development server command                      |
| `npm test`           | Run automated tests once                                    |
| `npm run test:watch` | Run tests in watch mode                                     |
| `npm run build`      | Perform TypeScript checking and generate a production build |
| `npm run preview`    | Preview the production build locally                        |
| `npm audit`          | Check dependencies for known security vulnerabilities       |

Production build files are generated in the `dist/` directory.

## Environment configuration

The repository includes `.env.example` as the template for future Supabase integration.

When configuring the backend locally, create a `.env.local` file using the template.

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Only public browser configuration may use the `VITE_` prefix.

Database passwords, Supabase service-role credentials and AI provider API keys must never be exposed in frontend code or committed to the repository.

See [Supabase setup](docs/SUPABASE_SETUP.md) for additional guidance.

## Testing

The project uses Vitest and React Testing Library.

A reusable Redux testing utility is available at:

`src/test/test-utils.tsx`

It provides a separate Redux store for each render, allowing components to be tested with the required application context.

Global test setup is configured in:

`src/setupTests.ts`

The initial application smoke test verifies that the task management interface renders successfully.

Additional unit, integration and end-to-end tests will be introduced as application features are developed.

## Project structure

```text
kanban-task-management/
├── docs/
│   ├── PRODUCT_SPEC.md
│   ├── TECHNICAL_FOUNDATION.md
│   └── SUPABASE_SETUP.md
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── container/
│   ├── data/
│   ├── redux/
│   ├── test/
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── index.tsx
│   ├── setupTests.ts
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── .nvmrc
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.mts
```

The current structure will evolve towards a feature-oriented architecture as the platform expands.

## Project documentation

- [Product specification](docs/PRODUCT_SPEC.md): Product vision, requirements, planned functionality and product decisions.
- [Technical foundation](docs/TECHNICAL_FOUNDATION.md): Architecture, engineering decisions, technical history and implementation direction.
- [Supabase setup](docs/SUPABASE_SETUP.md): Backend configuration and security requirements.

Brand identity and design system documentation will be introduced once those decisions have been established.

## Development principles

- Maintain strict TypeScript checking.
- Preserve existing functionality during controlled migrations.
- Keep application state, server state and security responsibilities clearly separated.
- Enforce workspace permissions at the backend.
- Validate AI-generated proposals before execution.
- Keep credentials and privileged operations outside browser code.
- Write meaningful automated tests for application behaviour.
- Maintain focused, reviewable Git commits.
- Prioritise accessibility, responsive design and maintainability.

## Project status

Active development. The platform is not yet ready for production use.

The product name, visual identity, subscription pricing and AI provider remain undecided.
