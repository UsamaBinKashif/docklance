# Docklance — Local setup

How to run Docklance on your machine: prerequisites, environment, database, and day-to-day commands.

For product and architecture context, see [overview.md](./overview.md) and [architecture.md](./architecture.md). For current build status, see [progress-tracker.md](./progress-tracker.md).

---

## Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| **Node.js** | 18+ (24 LTS recommended) | See root `package.json` `engines` |
| **pnpm** | 8.15.5 (repo pin) | Enable via Corepack: `corepack enable && corepack prepare pnpm@8.15.5 --activate` |
| **Docker** | Recent | For local Postgres and Redis via `docker compose` |
| **Git** | Any | Clone the repository |

Optional: [Docker Compose](https://docs.docker.com/compose/) v2 (included with Docker Desktop).

---

## Quick start (first time)

From the repository root:

```bash
# 1. Install dependencies
pnpm install

# 2. Start Postgres + Redis
docker compose up -d

# 3. API environment
cp apps/api/.env.example apps/api/.env

# 4. Web environment
cp apps/web/.env.example apps/web/.env.local

# 5. Apply database migrations + generate Prisma client
cd apps/api && pnpm exec prisma migrate dev && cd ../..

# 6. Run API and web (separate terminals, or use turbo — see below)
pnpm turbo dev --filter=api
pnpm turbo dev --filter=web
```

**URLs (default):**

| Service | URL |
| --- | --- |
| Web (Next.js) | http://localhost:3001 |
| API (NestJS) | http://localhost:3000 |
| API health | http://localhost:3000/health |
| API readiness (DB) | http://localhost:3000/health/ready |
| Prisma Studio | `cd apps/api && pnpm db:studio` → http://localhost:5555 |

**Smoke test:**

```bash
curl http://localhost:3000/health/ready
# Expected: {"status":"ok","database":"up"}
```

---

## Repository layout

```text
docklance/
├── apps/
│   ├── api/          # NestJS REST API — Prisma, Postgres, queues (future)
│   └── web/          # Next.js App Router — UI only, no direct DB access
├── packages/
│   ├── shared/       # Shared enums and types (@repo/shared)
│   ├── ui/           # shadcn + Tailwind design system (@repo/ui)
│   └── api/          # Shared API DTOs for web (@repo/api)
├── docs/             # Product, architecture, and agent context
├── docker-compose.yml
└── package.json      # Turborepo root scripts
```

**Important:** The web app must not import `@prisma/client` or connect to PostgreSQL. All persistence goes through `apps/api`.

---

## Infrastructure (Docker)

Postgres and Redis are defined in the root `docker-compose.yml`.

| Service | Host port | Default credentials |
| --- | --- | --- |
| PostgreSQL 16 | `5432` | user `docklance`, password `docklance`, database `docklance` |
| Redis 7 | `6379` | no password (local dev) |

```bash
# Start
docker compose up -d

# Stop (keep data)
docker compose stop

# Stop and remove containers + volumes (wipes DB data)
docker compose down -v

# Logs
docker compose logs -f postgres
docker compose logs -f redis
```

If you use your own Postgres/Redis, set `DATABASE_URL` and `REDIS_URL` in `apps/api/.env` to match.

---

## Environment variables

Never commit real secrets. Copy examples and edit locally (both are gitignored).

### API — `apps/api/.env`

Copy from `apps/api/.env.example`:

```bash
cp apps/api/.env.example apps/api/.env
```

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `PORT` | No (default `3000`) | HTTP port for Nest |
| `NODE_ENV` | No | `development` \| `production` \| `test` |
| `WEB_ORIGIN` | No (default `http://localhost:3001`) | CORS origin for the Next app |
| `REDIS_URL` | No (until queues) | Redis for BullMQ / rate limits |
| `JWT_ACCESS_SECRET` | Before auth routes | Min 16 characters |
| `JWT_REFRESH_SECRET` | Before auth routes | Min 16 characters |

Default `DATABASE_URL` matches `docker-compose.yml`:

```text
postgresql://docklance:docklance@localhost:5432/docklance
```

### Web — `apps/web/.env.local`

Copy from `apps/web/.env.example`:

```bash
cp apps/web/.env.example apps/web/.env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | No (default `http://localhost:3000`) | Nest API base URL (no trailing slash) |

Only **public** web env vars use the `NEXT_PUBLIC_` prefix. Never put database URLs, JWT secrets, or AI keys in the web app.

---

## Database and Prisma

Prisma lives under **`apps/api/prisma/`** only.

```bash
cd apps/api

# Create/apply migrations (interactive name in dev)
pnpm db:migrate
# or: pnpm exec prisma migrate dev

# Regenerate client after schema changes
pnpm db:generate

# Push schema without migration (prototyping only)
pnpm db:push

# Open Prisma Studio
pnpm db:studio
```

From the repo root (via filter):

```bash
pnpm --filter api db:migrate
pnpm --filter api db:studio
```

Migrations are committed under `apps/api/prisma/migrations/`. Generated client output under `node_modules/.prisma` is gitignored.

---

## Development commands

### Monorepo (repository root)

| Command | Description |
| --- | --- |
| `pnpm install` | Install all workspace packages |
| `pnpm dev` | Start every package that defines `dev` |
| `pnpm build` | Build all apps and packages |
| `pnpm lint` | Lint across the monorepo |
| `pnpm test` | Run tests where configured |
| `pnpm format` | Prettier format `**/*.{ts,tsx,md}` |

### Run one app (recommended)

```bash
pnpm turbo dev --filter=api    # Nest on :3000
pnpm turbo dev --filter=web    # Next on :3001
pnpm turbo build --filter=api
pnpm turbo build --filter=web
pnpm turbo lint --filter=web
```

### API (`apps/api`)

| Command | Description |
| --- | --- |
| `pnpm dev` | Nest watch mode |
| `pnpm build` | `prisma generate` + `nest build` |
| `pnpm start:prod` | Run compiled `dist/main.js` |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | E2E tests |

### Web (`apps/web`)

| Command | Description |
| --- | --- |
| `pnpm dev` | Next.js with Turbopack on port **3001** |
| `pnpm build` | Production build |
| `pnpm start` | Serve production build |
| `pnpm check-types` | `tsc --noEmit` |

---

## Typical daily workflow

```bash
docker compose up -d
pnpm turbo dev --filter=api --filter=web
```

Or two terminals:

```bash
pnpm turbo dev --filter=api
pnpm turbo dev --filter=web
```

After pulling changes that include new migrations:

```bash
cd apps/api && pnpm exec prisma migrate dev && cd ../..
```

---

## Troubleshooting

### `DATABASE_URL` / connection refused

- Ensure Postgres is running: `docker compose ps`
- Wait for healthcheck: `docker compose logs postgres`
- Confirm `apps/api/.env` matches compose credentials and port `5432`

### `pnpm install` / lockfile errors

```bash
pnpm install --no-frozen-lockfile
```

Use the pnpm version from root `packageManager` when possible.

### Prisma client out of date

```bash
cd apps/api && pnpm db:generate
```

### Web cannot reach API

- API running on port `3000`?
- `NEXT_PUBLIC_API_URL` in `apps/web/.env.local` matches API URL
- `WEB_ORIGIN` in `apps/api/.env` includes `http://localhost:3001` (CORS)

### Port already in use

- API: change `PORT` in `apps/api/.env`
- Web: `pnpm dev` uses `--port 3001`; override with `next dev --port <n>`

### Reset local database

```bash
docker compose down -v
docker compose up -d
cd apps/api && pnpm exec prisma migrate dev
```

---

## Related documentation

| Document | Purpose |
| --- | --- |
| [progress-tracker.md](./progress-tracker.md) | What is done and what to build next |
| [architecture.md](./architecture.md) | Stack, boundaries, invariants |
| [agents.md](./agents.md) | Cursor agent read order |
| [README.md](../README.md) | Project intro and Turborepo overview |
