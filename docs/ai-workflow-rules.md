# AI Workflow Rules

Direct instructions for any AI coding agent working on Docklance. Follow these rules on every task. When a rule conflicts with a user message, obey the user message and state which rule you are overriding.

**Read first on every session:** [progress-tracker.md](./progress-tracker.md) (especially when resuming), then [architecture.md](./architecture.md), [code-standards.md](./code-standards.md), and the task-specific doc the user references.

---

## Overall approach

1. Work **spec-driven**. Treat `docs/overview.md`, `docs/architecture.md`, and `docs/code-standards.md` as the source of truth for scope and structure. Do not invent features, routes, or folders that contradict them.

2. Work **incrementally**. Ship one vertical slice at a time (e.g. “client list API + Prisma model + dashboard list page”), not half of every module at once.

3. **Read before you write.** Open the files you will change and their callers. Match existing naming, module layout, validation style, and error shapes.

4. **Implement the smallest change** that satisfies the current unit. Do not refactor unrelated code, rename across the repo, or add dependencies unless the current unit requires it.

5. **Stop at the unit boundary.** When the user assigns a unit, finish that unit and run the verification checklist before proposing the next unit.

6. **Preserve architecture invariants** from [architecture.md](./architecture.md) on every change. If a user request would break an invariant, implement the safe alternative and explain the conflict in one sentence.

---

## Scoping rules

1. **Change one unit per task** unless the user explicitly lists multiple units. A unit is one of: a single Nest module endpoint group, a single Prisma migration + model, a single web route group, a single queue worker, or a single shared type package export.

2. **Do not make speculative changes.** Do not add “while I’m here” features, TODO stubs for future phases, unused abstractions, or config for services not in the current unit.

3. **Do not touch out-of-scope systems** listed in [code-standards.md](./code-standards.md) (payments, teams, chat, native apps, GraphQL, etc.) even if they seem easy to scaffold.

4. **Do not add packages or apps** (`apps/*`, `packages/*`) beyond what [architecture.md](./architecture.md) defines unless the user explicitly authorizes it.

5. **Do not wire secrets or providers** (email, AI, R2) in the web app. Add API-side env vars and document them in `.env.example` only when the current unit needs them.

6. **Do not bypass the API** for persistence. Never add `@prisma/client` to `apps/web`. Never add `NEXT_PUBLIC_*` variables for database URLs, R2 keys, AI keys, or JWT secrets.

7. **Limit diff size.** If a change would exceed roughly 400 lines of production code across files, split the work and ask the user which sub-unit to do first—unless the user ordered the full unit in one go.

8. **One concern per commit mindset.** Group changes so a reviewer can understand the unit from the diff title alone (e.g. “clients: list and create API” not “misc fixes”).

---

## When to split work into smaller steps

Split the current task into sequential sub-units when any of the following apply. Complete and verify each sub-unit before starting the next.

1. The unit spans **both** `apps/api` and `apps/web` — default order: Prisma schema → API module (service + controller + DTOs) → web UI consuming the API.

2. The unit introduces a **new domain entity** — order: migration and model → service with tenancy → controller and guards → queue worker (if any) → web forms and lists.

3. The unit touches **auth or public access** — order: private authenticated path first, then public token/slug path, then embed/read-only surface.

4. The unit involves **async side effects** — order: synchronous API that enqueues a job → worker implementation → status field on the entity → UI feedback for pending/success/failed.

5. The unit requires **new environment variables or infrastructure** — order: document in `.env.example` → API config validation → feature code → never commit real secrets.

6. Requirements mention **“full CRUD” or “end-to-end”** for a domain — split into create, read one, list, update, delete, and archive as separate sub-units if the user did not ask for all at once.

7. You cannot run migrations, tests, or the app in the environment — split into “schema + API only” and “web UI in follow-up,” and state what the user must run locally.

8. **Ambiguity affects data shape** — stop and ask before writing Prisma schema or public API contracts (see below).

---

## Missing or ambiguous requirements

1. **Do not guess business rules** that affect security or data integrity: review approval states, token expiry, who can resubmit a review, rate limits, or soft-delete behavior. Ask one focused question with two or three concrete options.

2. **Do not guess API contracts** shared between web and API. If request/response shape is unclear, propose a minimal DTO in `packages/shared` or in the task description and wait for confirmation before implementing both sides.

3. **Prefer the documented default** when [architecture.md](./architecture.md) or [code-standards.md](./code-standards.md) already decides (JWT + refresh, `userId` tenancy, queue-backed email/PDF/AI, approved-only public reviews). Do not ask about settled decisions.

4. **Infer UI copy and layout** only when the user did not specify and the choice does not affect API or security. Use boring, accessible defaults.

5. **If the user says “make it work” without a spec**, implement the narrowest MVP path that satisfies [code-standards.md](./code-standards.md) success criteria for that feature, and list assumptions at the end in three bullets or fewer.

6. **If blocked after one clarifying question**, implement the safer option (deny by default, stricter auth, no public leak) and note the assumption.

7. **Do not expand scope** to solve a problem the user did not report. Fix the reported unit; mention related bugs in one sentence without fixing them unless asked.

---

## Do not modify without explicit instruction

Never edit, reformat, or regenerate the following unless the user names the path or says to update them:

| Category | Examples |
| --- | --- |
| **Vendor / generated UI** | `components/ui/*` from shadcn or similar, `*.generated.ts`, `openapi.generated.ts`, Prisma client output under `node_modules/.prisma` |
| **Lockfiles** | `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` — only when adding/removing a dependency the user approved for the current unit |
| **Environment secrets** | `.env`, `.env.local`, production secret files — only update `.env.example` with placeholder keys |
| **CI / deploy config** | `.github/workflows/*`, `Dockerfile`, `docker-compose.yml`, Terraform, Pulumi — unless the task is explicitly infrastructure |
| **Git metadata** | `.gitignore`, hooks, branch protection — unless asked |
| **Unrelated apps in monorepo** | If working in `apps/api`, do not change `apps/web` except endpoints/UI the current unit requires |
| **Community or third-party trees** | `node_modules/`, `.next/`, `dist/`, `coverage/` |
| **Docs outside `docs/`** | Root `README.md`, ADRs — only when the user includes them in the task or the verification checklist requires a doc update for the unit |

**Allowed without explicit mention:** files you create for the current unit; `apps/api/prisma/schema.prisma` when the unit includes that model; `packages/shared` types the unit needs; `.env.example` keys the unit needs.

**shadcn / UI library rule:** Add new primitives with the project’s CLI when the user asks for UI work. Do not hand-edit generated component internals to “fix” styling—wrap or compose in feature components under `apps/web/components/` or `apps/web/app/`.

---

## Keep documentation in sync

1. **When you add or change** any of the following, update docs in the same unit (same PR / same task):
   - New env var → `apps/api/.env.example` and, if web needs a public URL only, document non-secret vars in `apps/web/.env.example`
   - New REST route or auth rule → comment in module README or `docs/architecture.md` route table only if the user maintains such a table; otherwise add a one-line note to the module’s task summary for the user
   - New Prisma model or enum → ensure `packages/shared` enums match if they are exposed to the web
   - New queue name or job payload shape → align with [architecture.md](./architecture.md) background tasks table; if you introduce a new queue, update that section

2. **Do not update** `docs/overview.md` or `docs/code-standards.md` for small implementation details. Update them only when product scope or MVP success criteria change per user instruction.

3. **Update `docs/architecture.md`** when you permanently change stack choices, folder layout, invariants, or storage boundaries—not for routine endpoint additions.

4. **If you violate an invariant temporarily** (e.g. stub without queue), add a `// DOCKLANCE-TODO:` comment with the invariant id and remove it in the follow-up unit the user assigns.

5. **Never document features as done** in markdown unless the verification checklist for that unit passes.

6. **Update [progress-tracker.md](./progress-tracker.md)** at the end of every completed unit: Completed, In Progress, Next Up, Session Notes; add Open Questions or Architecture Decisions if the unit surfaced any.

---

## Verification checklist before the next unit

Do not start the next unit until every item that applies to the current unit is satisfied. Report failures explicitly.

### Architecture and security

- [ ] Web code does not import `@prisma/client` or use server DB/R2/AI credentials.
- [ ] Mutations on owned resources filter by `userId` from JWT, not from request body alone.
- [ ] Public/embed routes return only `approved` reviews where reviews are involved.
- [ ] No secrets in `NEXT_PUBLIC_*` or client bundles.
- [ ] File uploads use presigned URLs if the unit touches uploads.
- [ ] Email, PDF, or AI side effects use BullMQ (or the user explicitly allowed a synchronous stub with a tracked TODO).

### Code quality

- [ ] Typecheck passes for touched packages (`apps/api`, `apps/web`, `packages/shared` as applicable).
- [ ] Lint passes on touched files, or you fixed only pre-existing issues you were asked to fix.
- [ ] New API inputs use DTOs with validation; errors use consistent HTTP status codes (`401`, `403`, `404`, `409`, `422`).
- [ ] No dead code, commented-out blocks, or debug `console.log` left from the unit.

### Data and API

- [ ] Prisma migration applies cleanly if schema changed (state command for user if you cannot run it: `npx prisma migrate dev`).
- [ ] Shared types match API responses if the web consumes them.
- [ ] New endpoints have at least manual test steps listed in your handoff message.

### Web (if touched)

- [ ] Pages handle loading, empty, and error states for the new data.
- [ ] Authenticated routes do not flash protected content before auth check fails.

### Documentation and handoff

- [ ] `.env.example` updated for any new required env vars.
- [ ] Architecture or invariant docs updated if stack or rules changed.
- [ ] Handoff message states: what was built, how to run/test it, assumptions made, and the suggested next unit.

### Prohibited “done” claims

- [ ] Do not mark the unit complete if tests were not run when you could run them—say what you ran and what the user should run.
- [ ] Do not commit unless the user asked you to commit.

---

## Handoff format

End every completed unit with this structure:

```text
## Done
<one sentence>

## Test
<numbered commands or clicks>

## Assumptions
<only if any; max 3 bullets>

## Next unit (suggested)
<one line; do not implement unless asked>
```

---

## Related documents

- [architecture.md](./architecture.md) — invariants, boundaries, storage
- [code-standards.md](./code-standards.md) — scope and MVP success criteria
- [overview.md](./overview.md) — product features and out-of-scope list
- [progress-tracker.md](./progress-tracker.md) — current phase, backlog, session resume context
