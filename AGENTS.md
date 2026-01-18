# AGENTS.md

This file provides guidance for AI coding agents working on this project. It describes the architecture, conventions, and workflows to ensure consistent and effective contributions.

## Project Overview

This is a full-stack web application built with a fast, lean stack:
- **Frontend**: React with TypeScript, using Vite for development and SWC for compilation.
- **Backend**: Express.js with TypeScript, running on Node.js (LTS v22.20.0 or compatible).
- **Key Features**: Separation of client and server, API proxying via Vite to handle CORS, lightweight setup without heavy frameworks.

The project emphasizes transparency, control, and performance by avoiding unnecessary abstractions.

## Folder Structure

Follow this structure strictly:

```
react-express/
├── client/                # React frontend (Vite project)
│   ├── src/               # React source code
│   ├── vite.config.ts     # Vite configuration (includes API proxy)
│   ├── tsconfig.json      # TypeScript config for client
│   └── package.json       # Client dependencies and scripts
└── server/                # Express backend
├── src/               # Server source code
│   └── index.ts       # Main entry point
├── tsconfig.json      # TypeScript config for server
└── package.json       # Server dependencies and scripts
```

- Do not add files outside these directories without explicit approval.
- Use `src/` for all source code in both client and server.

## Code Style and Conventions

- **Language**: TypeScript everywhere. Use strict mode.
- **Naming**: CamelCase for variables/functions, PascalCase for components/classes. Use descriptive names.
- **Formatting**: Follow default TypeScript conventions. Use ESLint/Prettier if integrated later; for now, rely on IDE auto-formatting.
- **Modules**: CommonJS for server (as per tsconfig). ES modules for client via Vite.
- **Error Handling**: Use try-catch for async operations. Log errors meaningfully.
- **API Routes**: Prefix backend routes without `/api` (e.g., `/hello`). Frontend proxies via `/api`.
- **CORS**: Configured on server for `http://localhost:5173`. Update origins as needed for production.
- **Dependencies**: Minimize additions. Core: React, Express, cors. Dev: nodemon, ts-node, typescript, @types/*.

Avoid:
- Heavy libraries unless necessary.
- Mixing JavaScript and TypeScript files.

## Build, Test, and Run Instructions

### Running Locally
1. **Client** (in `/client`):
    - Install: `npm install`
    - Dev: `npm run dev` (starts Vite server at `http://localhost:5173`)
2. **Server** (in `/server`):
    - Install: `npm install`
    - Dev: `npm run dev` (uses nodemon and ts-node, starts at `http://localhost:3000`)

Run both simultaneously for full-stack development. Frontend proxies API calls to backend.

### Building for Production
- **Client**: `npm run build` (outputs to `/dist`).
- **Server**: Compile with `tsc` (outputs to `/dist`). Run with `node dist/index.js`.

No tests configured yet; add Jest or Vitest if needed, following TypeScript setup.

## Git and PR Workflows

- **Branching**: Use feature branches (e.g., `feature/new-endpoint`). Main branch is `main`.
- **Commits**: Descriptive messages, e.g., "feat: add user authentication route".
- **PRs**: Include descriptions, test steps. Ensure code builds and runs locally before merging.

## Boundaries and Constraints

- **Security**: Do not expose sensitive data. Use environment variables for secrets.
- **Performance**: Optimize for speed; avoid blocking operations.
- **Files to Avoid**: Do not modify `vite.config.ts` or `tsconfig.json` without review, as they handle proxy and compilation.
- **Frontend-Backend Interaction**: All API calls from client go through `/api` proxy to avoid CORS issues.

For questions, refer to the original guide: https://www.internetdrew.com/guides/building-a-fast-lean-stack-with-react-and-express