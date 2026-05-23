# Architecture

This document describes how Docklance is structured: technology stack, folder boundaries, data placement, security model, async work, and non-negotiable rules. It complements [overview.md](./overview.md) and is the reference for implementation decisions.

---

## Stack

| Layer | Technology | Role |
| --- | --- | --- |
| **Web app** | Next.js (App Router), React, TypeScript | Dashboard UI, authenticated flows, public review submission pages, server components where useful for SEO and initial data |
| **API** | NestJS, TypeScript | REST API, domain modules, authorization guards, orchestration of DB, storage, queues, and AI |
| **ORM / DB access** | Prisma | Schema migrations, type-safe queries; used only inside the API |
| **Database** | PostgreSQL | System of record for users, clients, reviews, documents, templates, tokens, and file metadata |
| **Object storage** | Cloudflare R2 (S3-compatible API) | Binary assets: logos, avatars, generated PDFs, private uploads; public CDN URLs for embed-safe assets |
| **Cache & queues** | Redis | BullMQ backing store, short-lived cache (rate limits, idempotency keys), optional session denylist for revoked refresh tokens |
| **Background jobs** | BullMQ (via `@nestjs/bullmq`) | Email delivery, PDF generation, AI calls that should not block HTTP, retries with backoff |
| **Auth** | JWT (access + refresh), bcrypt password hashing | Stateless API auth; refresh rotation stored or validated server-side |
| **Email** | Provider TBD (e.g. Resend, SendGrid) via queue workers | Transactional mail: auth, review requests, document delivery, notifications |
| **AI** | Provider TBD (e.g. OpenAI API) via API-only service | Proposal, agreement, onboarding, invoice description, and review summary generation |
| **PDF** | Server-side renderer (e.g. Puppeteer or `@react-pdf/renderer` in API worker) | HTML/template → PDF export; output stored in R2 |
| **Shared contracts** | TypeScript package in monorepo | DTO shapes, enums, validation schemas shared between web and API where needed |
| **Monorepo tooling** | pnpm workspaces + Turborepo 2.9.x | Root `dev` / `build` / `lint` / `typecheck`; task caching across `apps/*` and `packages/*` |
| **Config** | Environment variables per app (`apps/web`, `apps/api`) | Secrets and service URLs never committed; validated at API bootstrap |

**Key decisions**

- **Monorepo, two deployable apps**: Next.js and NestJS are separate processes. The web app does not talk to PostgreSQL or R2 with service credentials.
- **REST over GraphQL**: Simpler caching, public embed/review endpoints, and portfolio-friendly boundaries.
- **API owns all writes**: Even when Next.js uses Server Actions or route handlers, they call the Nest API (or shared server-only client), not Prisma directly.
- **Signed uploads to R2**: Clients receive short-lived presigned URLs; the API records metadata after upload completes.
- **Queues for slow or flaky work**: Email, PDF, and AI generation run in workers with retries; HTTP handlers enqueue and return quickly where appropriate.

---

## System boundaries

Planned repository layout and ownership:

| Path | Owns | Must not |
| --- | --- | --- |
| `apps/web/` | UI, routing, forms, client-side state, calling API with user tokens, public review pages, embed loader script served as static asset | Direct DB/Prisma access, R2 admin credentials, AI API keys, sending email directly |
| `apps/api/` | REST controllers, guards, domain services, Prisma, enqueueing jobs, presigned URL issuance, PDF/AI orchestration | Rendering full dashboard UI or owning frontend routing |
| `apps/api/src/modules/*/` | One Nest module per domain (see below) | Cross-module business logic duplicated in controllers; reach into another module’s persistence without its service |
| `apps/api/prisma/` | Schema, migrations, seed scripts | Application UI or HTTP concerns |
| `packages/shared/` | Shared types, Zod/class-validator mirrors, constants (review statuses, document types) | Runtime dependencies on Nest or Next |
| `packages/email-templates/` (optional) | React/HTML email layouts consumed by API workers | HTTP or auth logic |
| `docs/` | Product and architecture documentation | Executable application code |

**API module map** (each under `apps/api/src/modules/`):

| Module | Responsibility |
| --- | --- |
| `auth` | Register, login, refresh, logout, password reset, JWT issuance |
| `users` | Profile, freelancer branding settings |
| `clients` | CRUD, tags, archive, search scoped to owner |
| `reviews` | Review requests, public submission tokens, approval workflow, public profile data for embeds |
| `documents` | Document instances, versioning, variables, PDF export triggers |
| `templates` | Personal and community templates, clone, publish, categorization |
| `storage` | Presigned URLs, file metadata, public vs private key conventions |
| `email` | Enqueue outbound messages; no direct SMTP from controllers |
| `ai` | Prompt assembly, provider calls, persistence of generated drafts |
| `health` | Liveness/readiness for deploys |

**Web route groups** (under `apps/web/app/`):

| Area | Responsibility |
| --- | --- |
| `(auth)/` | Login, register, forgot password |
| `(dashboard)/` | Authenticated freelancer UI (clients, reviews, documents, templates, settings) |
| `(public)/` | Token-based review submission (no account required) |
| `api/` (optional BFF) | Thin proxies only if needed; prefer calling Nest API from server components with server env |

---

## Storage model

### PostgreSQL (source of truth)

| Domain | Stored in DB |
| --- | --- |
| **Identity** | Users, hashed passwords, refresh token/session records, password reset tokens |
| **Profile** | Display name, business name, slug, branding fields (text/JSON), references to logo file keys |
| **Clients** | Contact fields, notes, tags, status, `userId` ownership |
| **Reviews** | Review requests (token, expiry, client link), submissions (content, rating), approval status, embed visibility flags |
| **Documents** | Type, title, status, version history, template reference, variable snapshot (JSON), `clientId`, `userId`, link to PDF object key when generated |
| **Templates** | Body/structure (JSON or markdown), type, visibility (private/community), author `userId`, clone lineage |
| **Files (metadata only)** | `storageKey`, bucket, mime, size, `userId`, purpose (`logo`, `avatar`, `document_pdf`, etc.), created_at |
| **Jobs (optional audit)** | Idempotency keys or outbox rows for critical emails if not inferred from entity state alone |

Do **not** store in PostgreSQL: file bytes, large generated PDF buffers, or AI provider raw responses beyond what is needed as document/template content.

### Cloudflare R2 (binary blobs)

| Asset | Bucket / access | Referenced by |
| --- | --- | --- |
| User logos, avatars | Private bucket; public read via signed or CDN URL if needed for profile | `files.storageKey` in DB |
| Generated PDFs | Private bucket; download via short-lived signed GET | Document record `pdfKey` |
| Email attachments (if any) | Private, ephemeral | Job payload only |
| Embed widget static assets | Public bucket or Next static | URL in embed snippet docs |

The database always holds **pointers** (`storageKey`, URL expiry is not stored long-term). Deleting a user or document triggers API-level cleanup of R2 objects and rows.

### Redis (ephemeral / coordination)

| Use | TTL / pattern |
| --- | --- |
| BullMQ queues | Durable until job completes; failed jobs retained per retry policy |
| Rate limiting (login, public review submit, AI) | Short TTL counters per IP or token |
| Refresh token revocation denylist (optional) | Until refresh token natural expiry |
| Presigned URL generation nonce (optional) | Minutes |

Redis is **not** a source of truth for business entities. Rebuilding cache from PostgreSQL must always be possible.

---

## Auth and access model

### Authentication

1. User registers or logs in via `POST /auth/*` with email and password.
2. API returns a short-lived **access JWT** (claims: `sub` = user id, `email`, standard `exp`) and a **refresh token**.
3. Web stores refresh token in **httpOnly, Secure, SameSite** cookie (preferred) or secure storage pattern documented in web README; access token in memory or short-lived cookie for API calls.
4. Protected API routes use a Nest `JwtAuthGuard`; missing or invalid token → `401`.
5. Refresh endpoint rotates refresh token and issues new access token; old refresh invalidated.

Password reset and email verification use **single-use, time-limited tokens** stored hashed in PostgreSQL, not JWTs.

### Authorization (ownership)

| Actor | Access |
| --- | --- |
| **Authenticated freelancer** | Full CRUD on rows where `resource.userId === jwt.sub` (clients, documents, templates, review management) |
| **Anonymous client (review link)** | `POST` review submission only when `reviewRequest.token` matches, not expired, and request not already fulfilled; no dashboard access |
| **Public embed / profile** | Read-only list of **approved** reviews for a public `freelancerSlug` or `embedKey`; no PII beyond what the freelancer published |
| **Community templates** | Read published templates; write publish/clone only as authenticated owner |

Enforcement lives in **services**, not only controllers: e.g. `ClientsService.findOne(id, userId)` always filters by `userId`. Nest guards establish identity; services enforce tenancy.

### Public vs private routes

| Route class | Auth |
| --- | --- |
| `/auth/*`, health | Public (rate-limited) |
| `/clients`, `/documents`, `/templates/me`, etc. | JWT required |
| `/reviews/submit/:token` | Public with opaque token |
| `/public/freelancers/:slug/reviews` | Public read, approved only |

---

## AI model

- **All AI calls run in `apps/api`** (`AiModule` + queue processor for long requests).
- Input: structured context from DB (client name, project notes, template type, user branding snippets). Output: draft text stored on document/template fields; user edits before send/export.
- API keys live in API environment only.
- **Rate limits** per `userId` (and optionally per day) enforced in API and reflected in Redis.
- Failures: job retries with backoff; user sees draft status `failed` with safe error message, never raw provider errors.
- No training on user data; prompts must not include secrets or full passwords.

Supported generation types (MVP): proposals, onboarding documents, agreement drafts, invoice line descriptions, review summaries.

---

## Background tasks

| Queue | Producer | Worker action |
| --- | --- | --- |
| `email` | Auth, reviews, documents modules | Send templated email via provider |
| `pdf` | Documents module after render request | Generate PDF → upload R2 → update document `pdfKey` |
| `ai` | Documents/templates modules | Call AI provider → save draft content on entity |

**Flow (example: send review request)**

1. HTTP: create `ReviewRequest` + token in DB, enqueue `email` job with `{ reviewRequestId }`.
2. Worker: load entity, send email, mark `emailSentAt` (idempotent on `reviewRequestId`).
3. Client opens public link; submission writes `Review` with status `pending`.
4. Freelancer approves → status `approved` → embed endpoint may include review.

Workers share the same Prisma and env config as API; they do not expose HTTP.

---

## Invariants

Rules the codebase must **never** violate:

1. **Single data path** — The Next.js app must not import `@prisma/client` or connect to PostgreSQL/R2 with server credentials. All persistence goes through the Nest API (except static public assets).

2. **Tenancy on every mutating query** — Updates and deletes for clients, documents, templates, and review management must include `userId` (or equivalent owner key) in the WHERE clause derived from the JWT, not from client-supplied body fields alone.

3. **Embed and public surfaces are approval-gated** — Only reviews with status `approved` (and not soft-deleted) may be returned from public profile or embed APIs. Pending or rejected content must never leak via public routes or CDN keys.

4. **Secrets stay server-side** — Database URLs, R2 secret keys, email provider keys, AI API keys, and JWT signing secrets exist only in `apps/api` (and worker) environment, never in `NEXT_PUBLIC_*` or client bundles.

5. **Uploads are presigned** — Browser uploads go to R2 via presigned PUT/POST from API; the API creates `files` metadata only after validating ownership and purpose. Clients never receive long-lived bucket credentials.

6. **Side effects are queue-backed when fragile** — Sending email, generating PDFs, and calling AI providers must not run unbounded inside request handlers without a queue and retry policy (except documented trivial health checks).

7. **Refresh token rotation** — Reusing a revoked or rotated refresh token invalidates the session family (logout all devices for that user) to limit token theft impact.

8. **Community templates are copies** — Cloning a community template creates a new personal template owned by the cloner; mutating a clone must not alter the published community original.

---

## Deployment view (logical)

```text
[Browser]
    → Next.js (apps/web)
    → Nest API (apps/api) → PostgreSQL
                         → Redis / BullMQ workers
                         → R2
                         → Email provider
                         → AI provider

[External site] → embed script → public API (approved reviews only)
[Client email link] → public review page → public submit API (token)
```

---

## Related documents

- [overview.md](./overview.md) — product scope, features, and MVP success criteria
