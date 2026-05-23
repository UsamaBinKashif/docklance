# Docklance — Cursor Agent Entry Point

Read this file first every Cursor Agent or Chat session. Then read the context files below **in order** before implementing anything or making architectural decisions.

---

## Application building context

Read the following files in order:

1. [`progress-tracker.md`](./progress-tracker.md) — current phase, completed work, open questions, and **what to build next** (start here when resuming)
2. [`overview.md`](./overview.md) — product definition, goals, features, and scope
3. [`architecture.md`](./architecture.md) — system structure, boundaries, storage model, auth, queues, and invariants
4. [`ui-context.md`](./ui-context.md) — theme, colors, typography, radius, and component conventions
5. [`code-standards.md`](./code-standards.md) — MVP scope, user flow, and definition of done
6. [`ai-workflow-rules.md`](./ai-workflow-rules.md) — development workflow, scoping rules, verification checklist

**After each meaningful implementation unit:**

- Update [`progress-tracker.md`](./progress-tracker.md) (Completed, In Progress, Next Up, Session Notes).
- If the unit changes architecture, scope, or standards, update the relevant doc **before** continuing.

**Non-negotiable:** Obey all invariants in `docs/architecture.md`. Follow imperative rules in `docs/ai-workflow-rules.md`.

---

## How to use this with Cursor

### What Cursor loads automatically

Cursor applies project rules from [`.cursor/rules/`](.cursor/rules/). The file `docklance-entry.mdc` is set to **always apply**, so every Agent / Chat session in this repo gets the read order and update duties above without you repeating them.

### Starting a new session (recommended prompts)

**Resume build:**

```text
Read docs/agents.md and docs/progress-tracker.md, then implement the first item under "Next Up".
Follow docs/ai-workflow-rules.md and run the verification checklist before stopping.
```

**Single unit:**

```text
Read docs/agents.md. Implement only: [describe one unit].
Update docs/progress-tracker.md when done.
```

**Docs / design only:**

```text
Read docs/agents.md. Do not write application code. Update [specific doc] because [reason].
```

**Force context in Chat:** Type `@docs/agents.md` and `@docs/progress-tracker.md` if rules did not load.

### When you (the human) should update context

| You changed… | Update |
| --- | --- |
| Phase, priority, or “what’s next” | `docs/progress-tracker.md` — Current Phase, Current Goal, Next Up |
| Resolved provider, hosting, or product rule | `docs/progress-tracker.md` — Open Questions; move answer to Architecture Decisions |
| Stack, folders, storage, or invariants | `docs/architecture.md` + progress tracker Architecture Decisions |
| MVP scope or success criteria | `docs/code-standards.md` + `docs/overview.md` if product-facing |
| Colors, fonts, radius | `docs/ui-context.md` |
| How agents should work | `docs/ai-workflow-rules.md` |

Agents should update **progress-tracker** after each implementation unit; you own strategic decisions and conflict resolution.

### Optional: more Cursor rules

Add focused rules under `.cursor/rules/` when needed, for example:

| File | `globs` | Purpose |
| --- | --- | --- |
| `nestjs-api.mdc` | `apps/api/**` | Module layout, DTOs, tenancy in services |
| `next-web.mdc` | `apps/web/**` | No Prisma; API client patterns; theme tokens |
| `prisma.mdc` | `**/prisma/**` | Migration naming, model conventions |

Keep each rule short; link to `docs/` for full detail.

### Cursor setup checklist

1. Open this repo as the Cursor workspace root (so `.cursor/rules/` is detected).
2. Confirm **Rules** include `docklance-entry` with *Always Apply* enabled (Project Rules).
3. Use **Agent** mode for multi-file implementation units; use **Chat** for questions and doc edits.
4. Keep one canonical read-order list: this file + `.cursor/rules/docklance-entry.mdc` — do not duplicate elsewhere.

---

## Repository map (quick)

| Path | Role |
| --- | --- |
| `docs/` | All planning and agent context (six files) |
| `apps/web/` | Next.js (planned) |
| `apps/api/` | NestJS REST API (planned) |
| `packages/shared/` | Shared types and enums (planned) |
| `.cursor/rules/` | Cursor-specific always-on and glob rules |
