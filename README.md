# megaProduct

A requirement graph tool for managing software requirements as a directed graph. Tracks requirements, dependencies, milestones, and exports -- built for teams that use AI-assisted development.

**Stack:** Fastify + Prisma (API), React 19 + Vite + Tailwind + Cytoscape.js (Web), PostgreSQL.

## Quick Start (Production)

```bash
# Clone and configure
cp .env.example .env
# Edit .env with your GitHub OAuth credentials and JWT secret

# Start all services
docker compose -f docker-compose.prod.yml up -d

# Run migrations and seed demo data
docker compose -f docker-compose.prod.yml exec api npx prisma migrate deploy
docker compose -f docker-compose.prod.yml exec api pnpm run db:seed

# Open http://localhost
```

## Development Setup

```bash
# Install dependencies
pnpm install

# Start PostgreSQL
docker compose up -d postgres

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Push schema to database
pnpm db:push

# Seed demo data (optional)
cd apps/api && pnpm run db:seed && cd ../..

# Start dev servers (API on :3001, Web on :5173)
pnpm dev
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `GITHUB_CLIENT_ID` | Yes | GitHub OAuth app client ID |
| `GITHUB_CLIENT_SECRET` | Yes | GitHub OAuth app client secret |
| `JWT_SECRET` | Yes | Secret for JWT signing (32+ chars) |
| `API_PORT` | No | API server port (default: 3001) |
| `WEB_URL` | No | Frontend URL (default: http://localhost:5173) |
| `API_URL` | No | API URL (default: http://localhost:3001) |

## Architecture

```
megaProduct/
├── apps/
│   ├── api/              # Fastify + Prisma backend
│   │   ├── prisma/       # Schema, migrations, seed
│   │   └── src/          # Routes, plugins, services
│   └── web/              # React 19 + Vite frontend
│       ├── src/
│       │   ├── components/  # UI components
│       │   ├── pages/       # Route pages
│       │   └── lib/         # API client, stores
│       └── nginx.conf       # Production reverse proxy
├── packages/
│   └── shared/           # Shared types and schemas (Zod)
├── Dockerfile.api        # Multi-stage API production build
├── Dockerfile.web        # Multi-stage Web production build (nginx)
├── docker-compose.yml    # Development (postgres + hot-reload)
└── docker-compose.prod.yml  # Production (all services)
```

## Features

- **CRUD** -- Create, read, update, delete requirements with MoSCoW priority and status tracking
- **Graph View** -- Visualize requirement dependencies as an interactive directed graph (Cytoscape.js)
- **Milestones** -- Group requirements into milestones with hard caps and locking
- **Multi-Export** -- Export projects as JSON, CSV, or Markdown
- **Hook Generation** -- Generate React hook code from project schemas
- **Guest Links** -- Share read-only project views via expiring guest links
- **GitHub OAuth** -- Authentication via GitHub

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start all dev servers |
| `pnpm build` | Build all packages |
| `pnpm test` | Run all tests |
| `pnpm lint` | Type-check all packages |
| `pnpm db:push` | Push Prisma schema to database |
| `pnpm db:migrate` | Run Prisma migrations |

## License

Private.
