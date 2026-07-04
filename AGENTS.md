# expense-manager-app AI instructions

This repository is a monorepo with two main apps:
- `backend/` — Node + Express + TypeScript + Prisma + SQLite
- `frontend/` — React + TypeScript + Vite

## Use this file as the default AI agent guide

### Key project conventions
- `backend` controllers should stay thin and only handle request/response and status codes.
- Business logic, Prisma access, and validation after schema belong in `backend/src/services/`.
- `backend` uses Zod validators in `backend/src/validators` and `backend/src/validations/`.
- Errors should use the app error pattern and middleware flow:
  - `backend/src/utils/ApiError.ts`
  - `backend/src/middlewares/error.middleware.ts`
  - `backend/src/middlewares/notFound.middleware.ts`
- API responses are standardized:
  - success: `{ success: true, message?, data }`
  - error: `{ success: false, error: { code, message } }`

### Backend commands
- `cd backend && npm run dev` — start dev server with `ts-node-dev`
- `cd backend && npm run build` — compile TypeScript
- `cd backend && npm run start` — run compiled server
- `cd backend && npm run prisma:migrate` — apply Prisma migrations
- `cd backend && npm run prisma:generate` — generate Prisma client
- `cd backend && npm run prisma:studio` — open Prisma Studio

### Frontend commands
- `cd frontend && npm run dev` — start Vite dev server
- `cd frontend && npm run build` — build frontend
- `cd frontend && npm run lint` — run ESLint
- `cd frontend && npm run preview` — preview production build

### Important docs
- `docs/backend-architecture.md` — backend architecture, folder roles, request flow
- `docs/coding-rules.md` — naming, TypeScript, error-handling, response format
- `docs/api.md` — API behavior and shape
- `docs/frontend-architecture.md` — frontend architecture notes

### What AI should do first
- When changing backend code, preserve the existing controller/service/middleware structure.
- When adding or updating API routes, keep the standardized response schema.
- When editing frontend code, follow React + TypeScript + Vite conventions and existing ESLint setup.
- Prefer linking to docs instead of duplicating them.

### Notes for future work
- The repo currently uses SQLite in development and plans PostgreSQL for production.
- There is no existing GitHub AI instruction file in `.github/`.
- `backend/src/config/env.ts` loads environment variables via `dotenv`.
