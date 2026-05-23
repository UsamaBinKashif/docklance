# Code Standards

This document defines what Docklance is, what we are building, and what “done” means for the MVP. Use it alongside [overview.md](./overview.md) and [architecture.md](./architecture.md) when implementing or reviewing code.

---

## Overview

Docklance is a freelancer operating system delivered as a monorepo with a Next.js web app (`apps/web`) and a NestJS REST API (`apps/api`). Freelancers sign up, manage clients in a private dashboard, send review requests by email with opaque public links, approve submitted testimonials, and embed only approved reviews on external sites via a script and public API. They create invoices, estimates, agreements, and onboarding documents from personal or community templates, optionally fill drafts with AI generated on the server, export PDFs stored in Cloudflare R2, and deliver documents through a queued email system. PostgreSQL holds all business data; Redis and BullMQ handle email, PDF, and AI jobs; the web app never holds database or storage admin credentials.

---

## Goals

1. Give freelancers one dashboard to manage clients, documents, reviews, and templates instead of scattered spreadsheets and docs.
2. Let freelancers collect testimonials through shareable links and show only approved reviews on public pages and embeds.
3. Ship reusable document templates for invoices, estimates, proposals, agreements, and onboarding flows, including a community library users can clone.
4. Reduce repetitive writing with AI-generated drafts for proposals, agreements, onboarding content, invoice line descriptions, and review summaries—all processed in the API, not the browser.
5. Run a production-shaped stack: Next.js + NestJS + Prisma + PostgreSQL + R2 + Redis/BullMQ, with clear module boundaries and REST APIs.
6. Enforce multi-tenant safety: every owned resource is scoped by `userId` from the JWT; public routes use tokens or slugs, never broad data leaks.
7. Offload fragile work to workers: outbound email, PDF generation, and long AI calls go through BullMQ queues with retries.
8. Deliver a responsive, modern UI suitable for portfolio demonstration and real daily use by solo freelancers.

---

## Core User Flow

1. **Register** — User creates an account with email and password via `POST /auth/register`; API stores a bcrypt hash and returns access + refresh tokens; web stores refresh in an httpOnly cookie.
2. **Complete profile** — User sets business name, public `freelancerSlug`, branding fields, and uploads a logo via a presigned R2 URL; API saves file metadata in PostgreSQL.
3. **Add a client** — User creates a client (name, email, notes, tags, status) from the dashboard; API persists row with `userId` from JWT.
4. **Choose or create a template** — User picks a personal template or clones one from the community library; template body and variables live in PostgreSQL.
5. **Create a document** — User starts an invoice, estimate, proposal, agreement, or onboarding document from that template; API stores a document record with a variable snapshot (JSON) and optional `clientId`.
6. **Generate AI draft (optional)** — User requests AI fill; API enqueues an `ai` job; worker writes draft content to the document; user edits before sending.
7. **Export PDF (optional)** — User requests PDF; API enqueues `pdf` job; worker renders HTML to PDF, uploads to R2, sets `pdfKey` on the document; user downloads via short-lived signed GET.
8. **Send document or review request** — User triggers email; API enqueues `email` job (never sends synchronously from the controller for MVP paths).
9. **Client submits review** — Client opens `/reviews/submit/:token` (no login); submits rating and text; API creates `Review` with status `pending` if token is valid and not expired.
10. **Approve review** — Freelancer sets review status to `approved` or `rejected` in the dashboard; only `approved` reviews are eligible for embed and public profile APIs.
11. **Embed reviews** — Freelancer copies embed snippet; external site loads script; public API returns approved reviews for `freelancerSlug` or `embedKey` only.
12. **Publish template (optional)** — User publishes a personal template to the community; other users clone it into their own library without mutating the original.
13. **Ongoing management** — User searches clients, archives old ones, versions documents, and manages all entities from `(dashboard)/` routes backed by JWT-protected REST endpoints.

---

## Features

### Authentication and user management

- Email/password registration and login with bcrypt-hashed passwords in PostgreSQL.
- Short-lived JWT access tokens and refresh tokens with rotation on refresh; revoked refresh invalidates the session family.
- Password reset via single-use, time-limited tokens stored hashed in the database (not JWTs).
- User profile and freelancer branding: display name, business name, `freelancerSlug`, logo reference, and related settings via `users` module.

### Client management

- Create, read, update, archive, and delete clients owned by the authenticated user.
- Per-client notes, tags, and status fields for filtering pipeline stages.
- Dashboard search and filters; all list/detail queries scoped by `userId` in `ClientsService`.

### Reviews and testimonials

- Create review requests linked to a client; generate opaque token and expiry.
- Email review request links via `email` queue.
- Public submission page at token URL; one submission per valid request unless product rules define resubmission.
- Approval workflow: `pending` → `approved` | `rejected`.
- Dashboard to list, filter, and moderate reviews.
- Public freelancer review profile and embed widget fed only by approved reviews.
- Rate limiting on public submit endpoints (Redis).

### Documents

- Document types: invoice, estimate, proposal, agreement, onboarding (enumerated in shared package).
- Instantiate from template with variable substitution snapshot stored on the document row.
- Document versioning: new versions retain history without overwriting prior rows silently.
- PDF export to R2 with metadata pointer on the document record.
- Send document to client email via queue.

### AI

- Server-side generation in `AiModule` for: proposals, onboarding docs, agreement drafts, invoice descriptions, review summaries.
- Inputs from DB context (client, project notes, template type, branding); outputs saved as editable draft fields.
- Per-user rate limits; failures surface safe messages, not provider stack traces.
- Long runs use `ai` queue; API keys only in `apps/api` environment.

### Templates

- Personal template library per user.
- Publish template to community with visibility flag and categorization.
- Clone community template into a new owned personal copy.
- Search and filter community templates by type and category.

### File storage

- Presigned upload URLs from `storage` module; purposes: `logo`, `avatar`, `document_pdf`, etc.
- Private R2 objects for PDFs and sensitive uploads; signed download URLs with short TTL.
- Public or CDN-backed assets only where required for embed static loader.
- File metadata rows in PostgreSQL; bytes never in Postgres.

### Email system

- Queues: `email` with idempotent handling per `reviewRequestId` or equivalent where applicable.
- Email types: registration/verification, password reset, review request, document delivery, in-app notifications.
- Templates in optional `packages/email-templates`; sending only from API workers.

### Platform and developer experience

- Monorepo: `apps/web`, `apps/api`, `packages/shared`.
- Nest domain modules: `auth`, `users`, `clients`, `reviews`, `documents`, `templates`, `storage`, `email`, `ai`, `health`.
- Prisma schema and migrations under `apps/api/prisma/`.
- REST API consumed by Next.js; no Prisma in the web app.
- Environment-based config validated at API bootstrap; no secrets in `NEXT_PUBLIC_*`.

---

## In Scope

**Applications and packages**

- `apps/web` — Next.js App Router: `(auth)/`, `(dashboard)/`, `(public)/` review pages, embed static asset.
- `apps/api` — NestJS REST API with module-per-domain structure.
- `packages/shared` — Shared TypeScript types, enums, and validation shapes.
- `packages/email-templates` (optional) — HTML/React layouts for transactional email.

**Backend capabilities**

- PostgreSQL as system of record via Prisma (users, clients, reviews, documents, templates, files metadata, auth tokens).
- JWT authentication with refresh rotation and password reset flow.
- Multi-tenant ownership checks on all private mutations and queries.
- Public review submission by opaque token; public read of approved reviews by slug/embed key.
- Cloudflare R2 for uploads and PDFs with presigned URLs.
- Redis + BullMQ workers for `email`, `pdf`, and `ai` queues.
- REST endpoints documented enough for web integration (OpenAPI optional but not required for MVP).

**Product features (MVP)**

- Client CRUD with archive, tags, and search.
- Review request, submit, approve, embed, and public profile.
- Document creation from templates with variables and versioning.
- PDF generation and download.
- AI-assisted drafts for core document types listed above.
- Personal and community templates with clone-only sharing model.
- Responsive dashboard UI for desktop and mobile viewports.
- Production deployment of web, API, database, Redis, and R2 (single environment minimum).

**Engineering standards enforced in code**

- Architecture invariants from [architecture.md](./architecture.md) (single data path, tenancy, approval gating, presigned uploads, queue-backed side effects, refresh rotation, template clone isolation).

---

## Out of Scope

The following are explicitly **not** built in the MVP codebase or product:

- Double-entry accounting, ledgers, bank reconciliation, or tax filing.
- In-app payment processing, Stripe Connect marketplace, or subscription billing (unless added in a later phase).
- Multi-user teams, roles, permissions, or shared workspaces.
- Real-time chat between freelancer and client.
- Kanban boards, Gantt charts, or full project management suites.
- Video calls or calendar scheduling integrations.
- Native iOS/Android apps (responsive web only).
- Business intelligence dashboards, funnel analytics, or custom report builders.
- Drag-and-drop website builder for freelancer sites (embed script only for reviews).
- Legally binding e-signature workflows (DocuSign-level compliance).
- i18n / multi-language UI and content.
- Social media post scheduling or cross-posting.
- Training or fine-tuning custom AI models on user data.
- GraphQL API or direct database access from the Next.js app.
- Storing file bytes or large PDF buffers in PostgreSQL.

---

## Success Criteria

MVP is **done** when each item below is true in a deployed environment (not only on localhost):

1. **Auth** — A new user can register, log in, refresh a session, log out, and reset password; invalid or expired tokens receive `401`; refresh reuse revokes the session family.
2. **Profile** — User can set branding and `freelancerSlug`; logo upload completes via presigned URL and appears on profile-backed surfaces.
3. **Clients** — User can create, edit, archive, delete, search, and filter clients; user A cannot read or modify user B’s clients (verified by API tests or manual check).
4. **Review collection** — User can send a review request email; client can submit via public token URL without an account; duplicate or expired tokens are rejected per defined rules.
5. **Review moderation** — User can approve or reject submissions; pending and rejected reviews do not appear on public or embed endpoints.
6. **Embed** — Approved reviews render on an external HTML page using the provided embed script and public API; no private client PII is exposed beyond published review content.
7. **Documents** — User can create invoice, estimate, proposal, agreement, and onboarding documents from templates with variables; versions are retained.
8. **AI** — User can generate at least proposal and onboarding drafts via queued jobs; edited content persists; rate limits and error states behave predictably.
9. **PDF** — User can export a document to PDF stored in R2 and download it via a signed URL; `pdfKey` is set on the document row.
10. **Email** — Auth, review request, and document delivery emails send via the `email` queue with retries; failed jobs are visible in logs or admin tooling.
11. **Templates** — User can save personal templates, publish to community, and clone a community template without modifying the original.
12. **Storage** — No long-lived R2 credentials in the browser; orphaned file cleanup runs on document or user deletion (or is documented with a follow-up ticket if deferred).
13. **Deployment** — Web and API run in production with PostgreSQL, Redis, and R2 configured; health check responds; environment secrets are not committed to git.
14. **Structure** — Repository matches documented layout (`apps/web`, `apps/api`, `packages/shared`); domain logic lives in Nest services; [architecture.md](./architecture.md) invariants are satisfied in code review.

---

## Related documents

- [overview.md](./overview.md) — product summary and feature list
- [architecture.md](./architecture.md) — stack, boundaries, storage, auth, queues, and invariants
