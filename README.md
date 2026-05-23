# Docklance

A freelancer operating system: manage clients, collect and embed testimonials, generate invoices and agreements from templates, and use AI-assisted drafting in one dashboard.

**Stack:** pnpm monorepo · Turborepo · Next.js (`apps/web`) · NestJS (`apps/api`) · PostgreSQL · Redis · Prisma (API only)

Product details: [`docs/overview.md`](docs/overview.md) · Architecture: [`docs/architecture.md`](docs/architecture.md) · Build status: [`docs/progress-tracker.md`](docs/progress-tracker.md)

---

## Development (Turborepo)

From the repository root:

| Command | Description |
| --- | --- |
| `pnpm install` | Install all workspace dependencies |
| `pnpm dev` | Start dev servers for apps with a `dev` script |
| `pnpm build` | Build all apps and packages |
| `pnpm lint` | Lint across the monorepo |
| `pnpm test` | Run tests where configured |
| `pnpm format` | Format with Prettier |

Run a single app:

```bash
pnpm turbo dev --filter=web
pnpm turbo dev --filter=api
```

**Requirements:** Node.js **18+** (see root `package.json`; Node **24 LTS** recommended). Package manager: **pnpm** (version in root `packageManager` field).

Before first run, copy env examples when present (`apps/api/.env`, `apps/web/.env.local`) and start local Postgres/Redis if the API needs them — see [`docs/architecture.md`](docs/architecture.md).

More on Turborepo: [turborepo.dev/docs](https://turbo.build/repo/docs).

---

## AI context system (six files + entry point)

Coding agents **do not remember past sessions**. This repo uses **seven markdown files** so every Cursor session starts with the same product, architecture, and rules—without re-explaining the project for fifteen minutes.

| # | File | Role |
| --- | --- | --- |
| — | [`docs/agents.md`](docs/agents.md) | **Entry point** — read order, Cursor prompts, update duties |
| 1 | [`docs/progress-tracker.md`](docs/progress-tracker.md) | Phase, done / in progress / next, open questions (**update often**) |
| 2 | [`docs/overview.md`](docs/overview.md) | Product, goals, features, in/out of scope |
| 3 | [`docs/architecture.md`](docs/architecture.md) | Stack, boundaries, storage, auth, invariants |
| 4 | [`docs/ui-context.md`](docs/ui-context.md) | Colors, typography, radius, design rules |
| 5 | [`docs/code-standards.md`](docs/code-standards.md) | MVP scope and definition of done |
| 6 | [`docs/ai-workflow-rules.md`](docs/ai-workflow-rules.md) | How agents must work (one unit at a time) |

**Cursor:** [`.cursor/rules/docklance-entry.mdc`](.cursor/rules/docklance-entry.mdc) applies the read order automatically (`alwaysApply: true`).

### Why this speeds up AI work

| Problem | Fix |
| --- | --- |
| “What are we building?” | `overview.md` + `code-standards.md` |
| Agent puts Prisma in the frontend | `architecture.md` invariants |
| Huge, unfocused PRs | `ai-workflow-rules.md` |
| Lost context between sessions | `progress-tracker.md` |
| Inconsistent UI colors | `ui-context.md` |

### Daily workflow (Cursor)

**Start a session:**

```text
Read docs/agents.md and docs/progress-tracker.md, then implement the first item under "Next Up".
Follow docs/ai-workflow-rules.md and run the verification checklist before stopping.
```

**End of a unit:** Agent updates `docs/progress-tracker.md` (Completed, In Progress, Next Up, Session Notes). You update it when phase, providers, or priorities change.

---

## Adopt this on your own project

Works with any stack; this repo uses Next + Nest. About **30–60 minutes** to generate the six docs once.

1. Create a `docs/` folder.
2. Generate each file below with **one prompt per file** in Cursor Chat (review and edit output).
3. Add [`docs/agents.md`](docs/agents.md) using prompt **7**.
4. Seed [`docs/progress-tracker.md`](docs/progress-tracker.md) (prompt **6** — start manually).
5. Add `.cursor/rules/your-project.mdc` with `alwaysApply: true` (copy from this repo’s `docklance-entry.mdc`).

---

## Generation prompts

Replace `[YOUR APP]`, `[STACK]`, and bracketed hints. Save each answer under `docs/`.

### 1. `docs/overview.md`

```text
I'm building [YOUR APP — one sentence]. Help me write docs/overview.md.

Include:
- A one-paragraph overview of what the application does
- A numbered list of goals (6–10)
- A step-by-step core user flow from signup to main outcome (10–15 steps)
- A features section broken down by category
- An in-scope section for MVP
- An out-of-scope section
- A success criteria section (10–12 testable items)

Stack/context: [STACK]
Write in plain Markdown. Be specific. Avoid vague language.
```

### 2. `docs/architecture.md`

```text
I'm building [YOUR APP]. Help me write docs/architecture.md using this product context:
[paste overview.md or summarize]

Include:
- Stack table (layer, technology, role)
- System boundaries (which app owns what; what it must NOT do)
- Storage model (database vs object storage vs cache)
- Auth and access model
- Background jobs / AI if relevant
- At least 6 invariants the codebase must never violate

My decisions: [monorepo layout, ORM, auth, queues, file storage]
Plain Markdown with tables. Be specific to my stack.
```

### 3. `docs/ui-context.md`

```text
I'm building [YOUR APP]. Help me write docs/ui-context.md.

Aesthetic: [dark/light/both, technical/friendly, minimal/rich]
Brand: [hex codes or reference sites]

Output Markdown tables for:
- Semantic color tokens + hex (light and dark if both)
- Typography (fonts, sizes, weights)
- Border radius scale
- AI/accent colors if applicable
- Short usage rules

Be specific enough to paste into the file.
```

### 4. `docs/code-standards.md`

```text
I'm building [YOUR APP]. Help me write docs/code-standards.md.

Use docs/overview.md and docs/architecture.md:
[paste or attach]

Same sections as overview but implementation-focused:
- Overview mentioning repo layout from architecture
- Goals tied to engineering outcomes
- User flow with concrete steps (endpoints, statuses where known)
- Features with module hints
- In-scope (paths, MVP features)
- Out-of-scope
- Success criteria: testable checks for deployed MVP (14–16 items)

Plain Markdown. Be specific to my architecture.
```

### 5. `docs/ai-workflow-rules.md`

```text
Help me write docs/ai-workflow-rules.md for [YOUR APP].

Use imperative rules (not suggestions) for AI coding agents:

- Spec-driven, incremental approach
- Scoping rules (one unit at a time, no speculative changes)
- When to split work into smaller steps
- Handling missing or ambiguous requirements
- Files that must NOT be edited without explicit instruction
- Keeping docs in sync with implementation
- Verification checklist before the next unit

Reference invariants from docs/architecture.md:
[paste invariant list]
```

### 6. `docs/progress-tracker.md` (start manually)

```markdown
# Progress Tracker

Update after every meaningful implementation change.

## Current Phase
- Phase 0 — Documentation

## Current Goal
- [what you are building now]

## Completed
- [x] docs/overview.md
- [x] docs/architecture.md
- [x] docs/ui-context.md
- [x] docs/code-standards.md
- [x] docs/ai-workflow-rules.md
- [x] docs/agents.md

## In Progress
- None.

## Next Up
1. [first implementation unit]

## Open Questions
- [unresolved decisions]

## Architecture Decisions
| Decision | Choice | Rationale |
| --- | --- | --- |

## Session Notes
**Last updated:** YYYY-MM-DD

**Resume prompt:**
Read docs/agents.md and docs/progress-tracker.md, then continue from "Next Up".
```

### 7. `docs/agents.md` (entry point — Cursor only)

```text
Write docs/agents.md for [YOUR APP] (Cursor only).

Require reading in order:
1. docs/progress-tracker.md (first when resuming)
2. docs/overview.md
3. docs/architecture.md
4. docs/ui-context.md
5. docs/code-standards.md
6. docs/ai-workflow-rules.md

Require updating progress-tracker after each implementation unit.
Include "How to use with Cursor": alwaysApply .mdc rule, example Agent prompts, @docs/agents.md attachment.
Do not include Claude Code, Windsurf, or Copilot sections.
```

---

## Documentation index

| Document | Purpose |
| --- | --- |
| [docs/agents.md](docs/agents.md) | Cursor entry point |
| [docs/progress-tracker.md](docs/progress-tracker.md) | Live build state |
| [docs/overview.md](docs/overview.md) | Product definition |
| [docs/architecture.md](docs/architecture.md) | System design and invariants |
| [docs/ui-context.md](docs/ui-context.md) | Design tokens |
| [docs/code-standards.md](docs/code-standards.md) | Definition of done |
| [docs/ai-workflow-rules.md](docs/ai-workflow-rules.md) | Agent workflow rules |

---

## License

UNLICENSED (private). Add a `LICENSE` file when you choose a public license.
