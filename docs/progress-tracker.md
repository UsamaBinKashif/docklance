# Progress Tracker

**Update this file after every meaningful implementation change.**

Agents: read this file first when the user says “resume” or starts a new session. Then read [architecture.md](./architecture.md), [code-standards.md](./code-standards.md), and [ai-workflow-rules.md](./ai-workflow-rules.md).

Humans: update **Open Questions** and **Architecture Decisions** when you resolve or change direction. Agents: update **Completed**, **In Progress**, **Next Up**, and **Session Notes** at the end of each unit.

---

## Current Phase

- **Phase 1 — Monorepo scaffold & UI foundation** (in progress)

## Current Goal

- Web app shell with landing, mock auth, dashboard, clients kanban, and document create/edit UI (mock data).
- **Next milestone:** Auth vertical slice (register/login/refresh) wired to API.

---

## Completed

- [x] `docs/overview.md` — product scope, features, in/out of scope, MVP success criteria
- [x] `docs/architecture.md` — stack, folder boundaries, storage, auth, queues, invariants
- [x] `docs/code-standards.md` — concrete goals, user flow, features, scope, testable success criteria
- [x] `docs/ai-workflow-rules.md` — agent rules (spec-driven, scoping, verification checklist)
- [x] `docs/ui-context.md` — Bird Flower palette, light/dark semantics, typography, radius, AI accents
- [x] `docs/agents.md` — Cursor entry point (read order, update duties)
- [x] `.cursor/rules/docklance-entry.mdc` — Cursor always-on rule pointing at `docs/`
- [x] `README.md` — GitHub project intro + six-file methodology + generation prompts
- [x] **Monorepo scaffold** — `apps/web`, `apps/api`, `packages/ui`, `packages/shared`, Turborepo + pnpm workspaces
- [x] **API bootstrap** — Prisma (`apps/api/prisma/`), `User` model + migration, `PrismaModule`, Joi env validation, `HealthModule` (`/health`, `/health/ready`), `apps/api/.env.example`
- [x] **Local infra** — `docker-compose.yml` (Postgres 16 + Redis 7)
- [x] **Web API wiring** — `apps/web/lib/env.ts`, `NEXT_PUBLIC_API_URL` in `.env.example`
- [x] **Web UI shell (mock data)** — Landing (`/`), sign-in/sign-up → `/dashboard`, bento dashboard layout, clients + kanban, per-type document fields, split editor + preview, settings
- [x] **Document engine model (frontend + `docs/notes.md`)** — Base doc (`metadata` + `content`), businesses (Fluid/Zysotec), projects, business/project selectors on editor, `/dashboard/businesses`, `/dashboard/projects`

---

## In Progress

- None.

---

## Next Up

1. **Auth unit (first vertical slice)** — Register/login/refresh per [architecture.md](./architecture.md); `RefreshToken` model + JWT module; replace mock sign-in redirect.
2. **Clients & documents API** — Implement per [`docs/notes.md`](./notes.md): `Business`, `Project`, `Document` (metadata + content JSON); replace `apps/web/lib/mock-data.ts`.
3. **Redis / BullMQ skeleton** — Queue module stub when first async unit (email) starts.

---

## Open Questions

- **Email provider** — Resend vs SendGrid vs other (architecture lists TBD).
- **AI provider** — OpenAI vs other; model IDs for proposal/onboarding generation.
- **PDF renderer** — Puppeteer vs `@react-pdf/renderer` in API worker.
- **Package manager** — **pnpm 10** + **Turborepo 2.9.x** 
- **Hosting target** — Vercel + Railway vs single VPS vs other (affects deploy docs).
- **Review request rules** — Token expiry duration; allow resubmission or one-shot only.
- **Public slug** — `freelancerSlug` uniqueness and reserved words policy.

---

## Architecture Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Repo layout | Monorepo: `apps/web`, `apps/api`, `packages/shared` | Clear boundaries; web never touches DB |
| Monorepo tooling | pnpm 10 + Turborepo 2.9.x | Cached `dev`/`build`/`lint` from repository root |
| API style | REST (NestJS) | Public embed/review routes; simpler than GraphQL for MVP |
| Database | PostgreSQL + Prisma (API only) | Single source of truth; typed access |
| File storage | Cloudflare R2, presigned uploads | No long-lived credentials in browser |
| Background work | Redis + BullMQ (`email`, `pdf`, `ai`) | Retries; don’t block HTTP on flaky IO |
| Auth | JWT access + refresh rotation; httpOnly refresh cookie | Stateless API; stolen refresh mitigated |
| Tenancy | `userId` from JWT on all owned resources | Service-layer enforcement, not body trust |
| Public reviews | Opaque token submit; embed/profile **approved only** | Prevents leaking pending/rejected content |
| Community templates | Clone creates new owned copy | Mutations never alter published original |
| UI brand | Bird Flower `#D1C915`; AI actions use violet `ai-*` tokens | One brand pop; AI visually distinct |
| AI keys / secrets | `apps/api` env only; no `NEXT_PUBLIC_*` secrets | Invariant from architecture |

---

## Session Notes

**Last updated:** 2026-05-23 (Crextio-inspired UI: top pill nav, canvas + cream/gold shell, per-type doc fields)

**Repository state:** Turborepo with `apps/web`, `apps/api`, `packages/ui`, `packages/shared`. Web routes: `/`, `/sign-in`, `/sign-up`, `/dashboard/*` (clients, docs create/edit, settings). Distinct field schemas per document type in `apps/web/lib/types.ts` + `document-config.ts`. Mock data in `apps/web/lib/mock-data.ts`. Community UI removed from web (product docs may still mention templates for future API).

**Test locally:**

```bash
docker compose up -d
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
cd apps/api && pnpm exec prisma migrate dev
pnpm turbo dev --filter=api
# curl http://localhost:3000/health/ready
pnpm turbo dev --filter=web
# Open http://localhost:3001 — Sign up → dashboard → Clients → open Kappy Bara → kanban → click doc to edit
```

**Resume prompt (copy for new sessions):**

```text
Read docs/agents.md and docs/progress-tracker.md, then resume Docklance from "Next Up".
Follow docs/ai-workflow-rules.md. Do not skip the verification checklist.
```

**Doc index:**

| File | Purpose |
| --- | --- |
| [progress-tracker.md](./progress-tracker.md) | This file — live build state |
| [overview.md](./overview.md) | What the product is |
| [architecture.md](./architecture.md) | How the system is structured |
| [code-standards.md](./code-standards.md) | MVP scope and definition of done |
| [ai-workflow-rules.md](./ai-workflow-rules.md) | How agents must work |
| [ui-context.md](./ui-context.md) | Design tokens |
| [agents.md](./agents.md) | Cursor entry point |
| [setup.md](./setup.md) | Local dev setup and commands |

**After each implementation unit, the agent must:**

1. Move finished work from **In Progress** → **Completed** (checkbox or bullet with date).
2. Set **In Progress** to the current unit only.
3. Advance **Next Up** (pull from backlog or user direction).
4. Append **Session Notes** with: what shipped, commands to test, blockers, suggested next unit.
5. Add any new **Open Questions** or **Architecture Decisions** discovered during the unit.
