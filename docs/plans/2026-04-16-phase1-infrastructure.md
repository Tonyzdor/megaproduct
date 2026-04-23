# Phase 1: Infrastructure + Data Layer + Auth

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a production-ready full-stack scaffold with auth, database, Docker, and CI — the foundation everything else builds on.

**Architecture:** pnpm monorepo with `apps/web` (React+Vite) and `apps/api` (Fastify+Prisma). Postgres in Docker. GitHub OAuth for auth. JWT sessions. All TypeScript strict mode.

**Tech Stack:** TypeScript 5.7, React 19, Vite 6, Fastify 5, Prisma 6, Postgres 16, Tailwind CSS 4, Vitest, Docker Compose, pnpm workspaces, GitHub Actions.

---

## File Structure

```
megaProduct/
├── .github/workflows/ci.yml
├── .gitignore
├── .env.example
├── docker-compose.yml
├── Dockerfile.api
├── Dockerfile.web
├── pnpm-workspace.yaml
├── package.json                    # root workspace
├── turbo.json                      # optional, for caching
├── apps/
│   ├── api/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   ├── src/
│   │   │   ├── index.ts            # server entrypoint
│   │   │   ├── app.ts              # Fastify app factory
│   │   │   ├── env.ts              # env validation (zod)
│   │   │   ├── routes/
│   │   │   │   ├── health.ts
│   │   │   │   └── auth.ts
│   │   │   ├── plugins/
│   │   │   │   ├── prisma.ts       # Prisma plugin
│   │   │   │   └── auth.ts         # JWT/cookie auth plugin
│   │   │   └── lib/
│   │   │       └── github-oauth.ts # GitHub OAuth helpers
│   │   └── test/
│   │       ├── setup.ts
│   │       ├── health.test.ts
│   │       └── auth.test.ts
│   └── web/
│       ├── package.json
│       ├── tsconfig.json
│       ├── vite.config.ts
│       ├── index.html
│       ├── tailwind.config.ts
│       ├── src/
│       │   ├── main.tsx
│       │   ├── App.tsx
│       │   ├── index.css           # Tailwind imports
│       │   ├── lib/
│       │   │   ├── api.ts          # fetch wrapper
│       │   │   └── auth.ts         # auth context
│       │   ├── pages/
│       │   │   ├── Landing.tsx
│       │   │   ├── Login.tsx
│       │   │   ├── Dashboard.tsx
│       │   │   └── AuthCallback.tsx
│       │   └── components/
│       │       └── Layout.tsx
│       └── test/
│           └── App.test.tsx
└── packages/
    └── shared/
        ├── package.json
        └── src/
            └── types.ts            # shared types (Requirement, Project, etc.)
```

---

### Task 1: Git init + monorepo scaffold + Docker

**Files:**
- Create: `.gitignore`, `package.json`, `pnpm-workspace.yaml`, `docker-compose.yml`, `.env.example`, `Dockerfile.api`, `Dockerfile.web`

- [ ] **Step 1: Initialize git repository**

```bash
cd /Users/tonyzdor/_Products/megaProduct
git init
```

- [ ] **Step 2: Create .gitignore**

```gitignore
node_modules/
dist/
.env
*.local
.turbo
.DS_Store
coverage/
prisma/*.db
```

- [ ] **Step 3: Create root package.json and pnpm workspace**

`package.json`:
```json
{
  "name": "megaproduct",
  "private": true,
  "scripts": {
    "dev": "pnpm --filter './apps/*' --parallel run dev",
    "build": "pnpm --filter './apps/*' run build",
    "test": "pnpm --filter './apps/*' --filter './packages/*' run test",
    "lint": "pnpm --filter './apps/*' --filter './packages/*' run lint",
    "db:push": "pnpm --filter api run db:push",
    "db:migrate": "pnpm --filter api run db:migrate",
    "docker:up": "docker compose up -d",
    "docker:down": "docker compose down"
  },
  "packageManager": "pnpm@9.15.0"
}
```

`pnpm-workspace.yaml`:
```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

- [ ] **Step 4: Create .env.example**

```env
# Database
DATABASE_URL=postgresql://megaproduct:megaproduct@localhost:5432/megaproduct

# Auth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
JWT_SECRET=change-me-in-production-min-32-chars

# App
API_PORT=3001
WEB_PORT=5173
API_URL=http://localhost:3001
WEB_URL=http://localhost:5173
```

- [ ] **Step 5: Create docker-compose.yml**

```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: megaproduct
      POSTGRES_PASSWORD: megaproduct
      POSTGRES_DB: megaproduct
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U megaproduct"]
      interval: 5s
      timeout: 3s
      retries: 5

  api:
    build:
      context: .
      dockerfile: Dockerfile.api
    ports:
      - "3001:3001"
    env_file: .env
    depends_on:
      postgres:
        condition: service_healthy
    volumes:
      - ./apps/api/src:/app/apps/api/src

  web:
    build:
      context: .
      dockerfile: Dockerfile.web
    ports:
      - "5173:5173"
    env_file: .env
    volumes:
      - ./apps/web/src:/app/apps/web/src

volumes:
  pgdata:
```

- [ ] **Step 6: Create Dockerfiles**

`Dockerfile.api`:
```dockerfile
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* ./
COPY apps/api/package.json apps/api/
COPY packages/shared/package.json packages/shared/
RUN pnpm install --frozen-lockfile || pnpm install

COPY apps/api apps/api
COPY packages/shared packages/shared

WORKDIR /app/apps/api
RUN pnpm run build 2>/dev/null || true
EXPOSE 3001
CMD ["pnpm", "run", "dev"]
```

`Dockerfile.web`:
```dockerfile
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* ./
COPY apps/web/package.json apps/web/
COPY packages/shared/package.json packages/shared/
RUN pnpm install --frozen-lockfile || pnpm install

COPY apps/web apps/web
COPY packages/shared packages/shared

WORKDIR /app/apps/web
EXPOSE 5173
CMD ["pnpm", "run", "dev", "--host"]
```

- [ ] **Step 7: Copy .env.example to .env and commit**

```bash
cp .env.example .env
git add .gitignore package.json pnpm-workspace.yaml docker-compose.yml Dockerfile.api Dockerfile.web .env.example
git commit -m "chore: init monorepo scaffold with Docker"
```

---

### Task 2: Shared types package

**Files:**
- Create: `packages/shared/package.json`, `packages/shared/tsconfig.json`, `packages/shared/src/types.ts`

- [ ] **Step 1: Create shared package**

`packages/shared/package.json`:
```json
{
  "name": "@megaproduct/shared",
  "private": true,
  "version": "0.0.1",
  "main": "./src/types.ts",
  "types": "./src/types.ts",
  "scripts": {
    "test": "echo ok",
    "lint": "echo ok"
  }
}
```

- [ ] **Step 2: Create shared types from data model**

`packages/shared/src/types.ts`:
```typescript
export type RequirementStatus = 'draft' | 'pending' | 'accepted' | 'in_progress' | 'review' | 'done' | 'blocked' | 'client_decision' | 'disputed' | 'deferred' | 'deprecated' | 'rejected' | 'proposed_by_ai';

export type RequirementType = 'user_story' | 'functional' | 'acceptance_criterion' | 'constraint' | 'decision';

export type Priority = 'must' | 'should' | 'could' | 'wont';

export type EdgeType = 'parent_of' | 'depends_on' | 'blocks' | 'relates_to' | 'conflicts_with' | 'refines';

export interface Requirement {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  type: RequirementType;
  status: RequirementStatus;
  priority: Priority;
  ownerId: string | null;
  confidence: 'low' | 'medium' | 'high' | null;
  milestoneId: string | null;
  positionX: number | null;
  positionY: number | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  lockedAt: string | null;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  ownerId: string;
  settings: {
    hardCapDefault: number;
    defaultView: 'list' | 'graph';
    mcpEnabled: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  description: string | null;
  hardCap: number;
  locked: boolean;
  lockedAt: string | null;
  targetDate: string | null;
  orderIndex: number;
}

export interface Edge {
  id: string;
  projectId: string;
  fromReqId: string;
  toReqId: string;
  type: EdgeType;
  description: string | null;
  createdBy: 'user' | 'ai_suggested';
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  githubId: string | null;
  avatarUrl: string | null;
  tier: 'free' | 'pro' | 'pro_plus' | 'team';
  createdAt: string;
}

export interface GuestLink {
  id: string;
  projectId: string;
  slug: string;
  viewScope: 'locked_only' | 'all_with_status';
  expiresAt: string | null;
  viewCount: number;
  createdAt: string;
}
```

- [ ] **Step 3: Commit shared types**

```bash
git add packages/shared/
git commit -m "feat: add shared types package (Requirement, Project, Milestone, Edge, User)"
```

---

### Task 3: Backend scaffold (Fastify + Prisma)

**Files:**
- Create: `apps/api/package.json`, `apps/api/tsconfig.json`, `apps/api/src/index.ts`, `apps/api/src/app.ts`, `apps/api/src/env.ts`, `apps/api/src/routes/health.ts`, `apps/api/src/plugins/prisma.ts`, `apps/api/prisma/schema.prisma`

- [ ] **Step 1: Create API package.json**

`apps/api/package.json`:
```json
{
  "name": "@megaproduct/api",
  "private": true,
  "version": "0.0.1",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "test": "vitest run",
    "test:watch": "vitest",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@megaproduct/shared": "workspace:*",
    "@prisma/client": "^6.0.0",
    "fastify": "^5.0.0",
    "@fastify/cors": "^10.0.0",
    "@fastify/cookie": "^10.0.0",
    "@fastify/jwt": "^9.0.0",
    "zod": "^3.23.0"
  },
  "devDependencies": {
    "prisma": "^6.0.0",
    "tsx": "^4.19.0",
    "typescript": "^5.7.0",
    "vitest": "^2.1.0",
    "@types/node": "^22.0.0"
  }
}
```

- [ ] **Step 2: Create tsconfig.json**

`apps/api/tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "declaration": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "test"]
}
```

- [ ] **Step 3: Create env validation**

`apps/api/src/env.ts`:
```typescript
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  GITHUB_CLIENT_ID: z.string().min(1),
  GITHUB_CLIENT_SECRET: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  API_PORT: z.coerce.number().default(3001),
  WEB_URL: z.string().url().default('http://localhost:5173'),
  API_URL: z.string().url().default('http://localhost:3001'),
});

export const env = envSchema.parse(process.env);
```

- [ ] **Step 4: Create Prisma schema**

`apps/api/prisma/schema.prisma`:
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id              String    @id @default(cuid())
  email           String    @unique
  githubId        String?   @unique
  avatarUrl       String?
  displayName     String?
  tier            String    @default("free")
  subscriptionStatus String @default("active")
  createdAt       DateTime  @default(now())
  lastActiveAt    DateTime  @default(now())

  projects     Project[]
  requirements Requirement[] @relation("RequirementOwner")
}

model Project {
  id          String   @id @default(cuid())
  ownerId     String
  name        String
  description String?
  settings    Json     @default("{\"hardCapDefault\":3,\"defaultView\":\"list\",\"mcpEnabled\":false}")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  owner        User          @relation(fields: [ownerId], references: [id])
  milestones   Milestone[]
  requirements Requirement[]
  edges        Edge[]
  guestLinks   GuestLink[]
}

model Milestone {
  id          String    @id @default(cuid())
  projectId   String
  name        String
  description String?
  hardCap     Int       @default(3)
  locked      Boolean   @default(false)
  lockedAt    DateTime?
  targetDate  DateTime?
  orderIndex  Int       @default(0)

  project      Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  requirements Requirement[]
}

model Requirement {
  id           String    @id @default(cuid())
  projectId    String
  title        String
  description  String?
  type         String    @default("user_story")
  status       String    @default("draft")
  priority     String    @default("should")
  ownerId      String?
  confidence   String?
  milestoneId  String?
  positionX    Float?
  positionY    Float?
  tags         String[]  @default([])
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  lockedAt     DateTime?

  project   Project    @relation(fields: [projectId], references: [id], onDelete: Cascade)
  owner     User?      @relation("RequirementOwner", fields: [ownerId], references: [id])
  milestone Milestone? @relation(fields: [milestoneId], references: [id])

  edgesFrom Edge[] @relation("EdgeFrom")
  edgesTo   Edge[] @relation("EdgeTo")
  versions  RequirementVersion[]
}

model Edge {
  id          String   @id @default(cuid())
  projectId   String
  fromReqId   String
  toReqId     String
  type        String   @default("depends_on")
  description String?
  createdBy   String   @default("user")
  createdAt   DateTime @default(now())

  project Project     @relation(fields: [projectId], references: [id], onDelete: Cascade)
  fromReq Requirement @relation("EdgeFrom", fields: [fromReqId], references: [id], onDelete: Cascade)
  toReq   Requirement @relation("EdgeTo", fields: [toReqId], references: [id], onDelete: Cascade)

  @@unique([fromReqId, toReqId, type])
}

model RequirementVersion {
  id            String   @id @default(cuid())
  requirementId String
  versionNumber Int
  snapshot      Json
  changedBy     String   @default("user")
  changedById   String?
  changeReason  String?
  createdAt     DateTime @default(now())

  requirement Requirement @relation(fields: [requirementId], references: [id], onDelete: Cascade)

  @@unique([requirementId, versionNumber])
}

model GuestLink {
  id         String    @id @default(cuid())
  projectId  String
  slug       String    @unique
  viewScope  String    @default("locked_only")
  expiresAt  DateTime?
  viewCount  Int       @default(0)
  createdAt  DateTime  @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
}
```

- [ ] **Step 5: Create Prisma plugin for Fastify**

`apps/api/src/plugins/prisma.ts`:
```typescript
import { PrismaClient } from '@prisma/client';
import fp from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

const prisma = new PrismaClient();

export default fp(async (app: FastifyInstance) => {
  await prisma.$connect();
  app.decorate('prisma', prisma);
  app.addHook('onClose', async () => {
    await prisma.$disconnect();
  });
});

declare module 'fastify' {
  interface FastifyInstance {
    prisma: PrismaClient;
  }
}
```

Note: add `fastify-plugin` to deps: `"fastify-plugin": "^5.0.0"`

- [ ] **Step 6: Create health route**

`apps/api/src/routes/health.ts`:
```typescript
import type { FastifyInstance } from 'fastify';

export async function healthRoutes(app: FastifyInstance) {
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  app.get('/health/db', async () => {
    await app.prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', db: 'connected' };
  });
}
```

- [ ] **Step 7: Create app factory**

`apps/api/src/app.ts`:
```typescript
import Fastify from 'fastify';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import jwt from '@fastify/jwt';
import prismaPlugin from './plugins/prisma.js';
import { healthRoutes } from './routes/health.js';
import { env } from './env.js';

export async function buildApp() {
  const app = Fastify({ logger: true });

  await app.register(cors, { origin: env.WEB_URL, credentials: true });
  await app.register(cookie);
  await app.register(jwt, { secret: env.JWT_SECRET });
  await app.register(prismaPlugin);
  await app.register(healthRoutes, { prefix: '/api' });

  return app;
}
```

- [ ] **Step 8: Create server entrypoint**

`apps/api/src/index.ts`:
```typescript
import { buildApp } from './app.js';
import { env } from './env.js';

async function main() {
  const app = await buildApp();
  await app.listen({ port: env.API_PORT, host: '0.0.0.0' });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

- [ ] **Step 9: Install deps, push DB schema, test health**

```bash
cd /Users/tonyzdor/_Products/megaProduct
pnpm install
docker compose up -d postgres
cp .env.example .env
cd apps/api && pnpm run db:push
pnpm run dev &
sleep 2
curl http://localhost:3001/api/health
# Expected: {"status":"ok","timestamp":"..."}
curl http://localhost:3001/api/health/db
# Expected: {"status":"ok","db":"connected"}
```

- [ ] **Step 10: Commit backend scaffold**

```bash
git add apps/api/ packages/shared/
git commit -m "feat: backend scaffold — Fastify + Prisma + health routes"
```

---

### Task 4: Auth routes (GitHub OAuth + JWT)

**Files:**
- Create: `apps/api/src/routes/auth.ts`, `apps/api/src/lib/github-oauth.ts`, `apps/api/src/plugins/auth.ts`
- Modify: `apps/api/src/app.ts` (register auth routes)

- [ ] **Step 1: Create GitHub OAuth helpers**

`apps/api/src/lib/github-oauth.ts`:
```typescript
import { env } from '../env.js';

interface GitHubTokenResponse {
  access_token: string;
  token_type: string;
  scope: string;
}

interface GitHubUser {
  id: number;
  login: string;
  email: string | null;
  avatar_url: string;
  name: string | null;
}

export function getGitHubAuthUrl(): string {
  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: `${env.API_URL}/api/auth/github/callback`,
    scope: 'user:email',
  });
  return `https://github.com/login/oauth/authorize?${params}`;
}

export async function exchangeCodeForToken(code: string): Promise<string> {
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = (await res.json()) as GitHubTokenResponse;
  if (!data.access_token) throw new Error('Failed to get GitHub access token');
  return data.access_token;
}

export async function getGitHubUser(accessToken: string): Promise<GitHubUser> {
  const res = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return (await res.json()) as GitHubUser;
}

export async function getGitHubEmails(accessToken: string): Promise<string> {
  const res = await fetch('https://api.github.com/user/emails', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const emails = (await res.json()) as Array<{ email: string; primary: boolean; verified: boolean }>;
  const primary = emails.find((e) => e.primary && e.verified);
  if (!primary) throw new Error('No verified primary email on GitHub');
  return primary.email;
}
```

- [ ] **Step 2: Create auth routes**

`apps/api/src/routes/auth.ts`:
```typescript
import type { FastifyInstance } from 'fastify';
import { getGitHubAuthUrl, exchangeCodeForToken, getGitHubUser, getGitHubEmails } from '../lib/github-oauth.js';
import { env } from '../env.js';

export async function authRoutes(app: FastifyInstance) {
  app.get('/auth/github', async (_req, reply) => {
    reply.redirect(getGitHubAuthUrl());
  });

  app.get('/auth/github/callback', async (req, reply) => {
    const { code } = req.query as { code?: string };
    if (!code) return reply.status(400).send({ error: 'Missing code parameter' });

    const accessToken = await exchangeCodeForToken(code);
    const ghUser = await getGitHubUser(accessToken);
    const email = ghUser.email ?? (await getGitHubEmails(accessToken));

    const user = await app.prisma.user.upsert({
      where: { githubId: String(ghUser.id) },
      update: { email, avatarUrl: ghUser.avatar_url, displayName: ghUser.name, lastActiveAt: new Date() },
      create: { email, githubId: String(ghUser.id), avatarUrl: ghUser.avatar_url, displayName: ghUser.name },
    });

    const token = app.jwt.sign({ userId: user.id, email: user.email }, { expiresIn: '7d' });
    reply
      .setCookie('token', token, { path: '/', httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 })
      .redirect(env.WEB_URL);
  });

  app.get('/auth/me', async (req, reply) => {
    try {
      const token = req.cookies.token;
      if (!token) return reply.status(401).send({ error: 'Not authenticated' });
      const payload = app.jwt.verify<{ userId: string }>(token);
      const user = await app.prisma.user.findUnique({ where: { id: payload.userId } });
      if (!user) return reply.status(401).send({ error: 'User not found' });
      return { id: user.id, email: user.email, displayName: user.displayName, avatarUrl: user.avatarUrl, tier: user.tier };
    } catch {
      return reply.status(401).send({ error: 'Invalid token' });
    }
  });

  app.post('/auth/logout', async (_req, reply) => {
    reply.clearCookie('token', { path: '/' }).send({ ok: true });
  });
}
```

- [ ] **Step 3: Register auth routes in app.ts**

Add to `apps/api/src/app.ts` after healthRoutes:
```typescript
import { authRoutes } from './routes/auth.js';
// ...
await app.register(authRoutes, { prefix: '/api' });
```

- [ ] **Step 4: Commit auth**

```bash
git add apps/api/src/
git commit -m "feat: GitHub OAuth auth with JWT cookie sessions"
```

---

### Task 5: Frontend scaffold (Vite + React + Tailwind + Router)

**Files:**
- Create: `apps/web/package.json`, `apps/web/vite.config.ts`, `apps/web/tsconfig.json`, `apps/web/index.html`, `apps/web/src/main.tsx`, `apps/web/src/App.tsx`, `apps/web/src/index.css`, `apps/web/src/lib/api.ts`, `apps/web/src/lib/auth.ts`, `apps/web/src/pages/Landing.tsx`, `apps/web/src/pages/Login.tsx`, `apps/web/src/pages/Dashboard.tsx`, `apps/web/src/pages/AuthCallback.tsx`, `apps/web/src/components/Layout.tsx`

- [ ] **Step 1: Create web package.json**

`apps/web/package.json`:
```json
{
  "name": "@megaproduct/web",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@megaproduct/shared": "workspace:*",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.0.0",
    "@tanstack/react-query": "^5.60.0",
    "zustand": "^5.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0",
    "vitest": "^2.1.0"
  }
}
```

- [ ] **Step 2: Create vite.config.ts**

`apps/web/vite.config.ts`:
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:3001', changeOrigin: true },
    },
  },
});
```

- [ ] **Step 3: Create index.html + main.tsx + App.tsx + CSS**

`apps/web/index.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>megaProduct</title>
</head>
<body class="bg-slate-950 text-slate-200 antialiased">
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

`apps/web/src/index.css`:
```css
@import "tailwindcss";
```

`apps/web/src/main.tsx`:
```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import './index.css';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
```

`apps/web/src/App.tsx`:
```tsx
import { Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { AuthCallback } from './pages/AuthCallback';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
    </Routes>
  );
}
```

- [ ] **Step 4: Create API client + auth hook**

`apps/web/src/lib/api.ts`:
```typescript
export async function apiFetch<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
    ...opts,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}
```

`apps/web/src/lib/auth.ts`:
```typescript
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from './api';

interface AuthUser {
  id: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  tier: string;
}

export function useAuth() {
  const qc = useQueryClient();
  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => apiFetch<AuthUser>('/auth/me'),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  const logout = async () => {
    await apiFetch('/auth/logout', { method: 'POST' });
    qc.invalidateQueries({ queryKey: ['auth'] });
  };

  return { user: user ?? null, isLoading, isAuthenticated: !!user, logout };
}
```

- [ ] **Step 5: Create pages**

`apps/web/src/pages/Landing.tsx`:
```tsx
import { useAuth } from '../lib/auth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export function Landing() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
  }, [isAuthenticated, navigate]);

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white">
          Lock the scope.<br />Your AI honors it.
        </h1>
        <p className="mt-4 max-w-lg text-lg text-slate-400">
          Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits.
        </p>
      </div>
      <a
        href="/api/auth/github"
        className="rounded-xl bg-violet-600 px-8 py-3 text-lg font-semibold text-white transition hover:bg-violet-500"
      >
        Sign in with GitHub
      </a>
    </div>
  );
}
```

`apps/web/src/pages/Dashboard.tsx`:
```tsx
import { useAuth } from '../lib/auth';
import { Navigate } from 'react-router-dom';

export function Dashboard() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="flex h-screen flex-col">
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-3">
        <span className="text-lg font-extrabold text-violet-400">megaProduct</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">{user?.email}</span>
          {user?.avatarUrl && <img src={user.avatarUrl} className="h-8 w-8 rounded-full" alt="" />}
          <button onClick={logout} className="text-sm text-slate-500 hover:text-white">Logout</button>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center text-slate-500">
        <p>Dashboard — projects will appear here. Phase 2 implements this.</p>
      </main>
    </div>
  );
}
```

`apps/web/src/pages/AuthCallback.tsx`:
```tsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function AuthCallback() {
  const navigate = useNavigate();
  useEffect(() => { navigate('/dashboard'); }, [navigate]);
  return <div className="flex h-screen items-center justify-center">Authenticating...</div>;
}
```

- [ ] **Step 6: Install deps, run dev, verify frontend loads**

```bash
cd /Users/tonyzdor/_Products/megaProduct
pnpm install
pnpm run dev
# Open http://localhost:5173 — should see landing page
# Click "Sign in with GitHub" — redirects to GitHub (requires valid GITHUB_CLIENT_ID)
```

- [ ] **Step 7: Commit frontend**

```bash
git add apps/web/
git commit -m "feat: frontend scaffold — React + Vite + Tailwind + auth flow"
```

---

### Task 6: Health test

**Files:**
- Create: `apps/api/test/setup.ts`, `apps/api/test/health.test.ts`

- [ ] **Step 1: Create test setup**

`apps/api/test/setup.ts`:
```typescript
import { buildApp } from '../src/app.js';
import type { FastifyInstance } from 'fastify';

let app: FastifyInstance;

export async function getTestApp() {
  if (!app) {
    app = await buildApp();
    await app.ready();
  }
  return app;
}
```

- [ ] **Step 2: Write health test**

`apps/api/test/health.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { getTestApp } from './setup.js';

describe('Health endpoints', () => {
  it('GET /api/health returns ok', async () => {
    const app = await getTestApp();
    const res = await app.inject({ method: 'GET', url: '/api/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toHaveProperty('status', 'ok');
  });
});
```

- [ ] **Step 3: Run test**

```bash
cd apps/api && pnpm test
# Expected: PASS
```

- [ ] **Step 4: Commit**

```bash
git add apps/api/test/
git commit -m "test: add health endpoint test"
```

---

### Task 7: CI/CD GitHub Actions

**Files:**
- Create: `.github/workflows/ci.yml`

- [ ] **Step 1: Create CI workflow**

`.github/workflows/ci.yml`:
```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_USER: megaproduct
          POSTGRES_PASSWORD: megaproduct
          POSTGRES_DB: megaproduct
        options: >-
          --health-cmd "pg_isready -U megaproduct"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install
      - run: pnpm --filter api run db:push
        env:
          DATABASE_URL: postgresql://megaproduct:megaproduct@localhost:5432/megaproduct
      - run: pnpm test
        env:
          DATABASE_URL: postgresql://megaproduct:megaproduct@localhost:5432/megaproduct
          GITHUB_CLIENT_ID: test
          GITHUB_CLIENT_SECRET: test
          JWT_SECRET: test-secret-at-least-32-characters-long
          API_PORT: 3001
          WEB_URL: http://localhost:5173
          API_URL: http://localhost:3001

  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install
      - run: pnpm lint
```

- [ ] **Step 2: Commit CI**

```bash
git add .github/
git commit -m "ci: add GitHub Actions workflow with Postgres service"
```

---

### Task 8: Final verification

- [ ] **Step 1: Full docker-compose up test**

```bash
cd /Users/tonyzdor/_Products/megaProduct
docker compose up --build
# In another terminal:
curl http://localhost:3001/api/health
# Expected: {"status":"ok","timestamp":"..."}
curl http://localhost:3001/api/health/db
# Expected: {"status":"ok","db":"connected"}
# Open http://localhost:5173 — landing page renders
```

- [ ] **Step 2: Run full test suite**

```bash
pnpm test
# Expected: all tests pass
```

- [ ] **Step 3: Final commit with README update**

```bash
git add -A
git commit -m "feat: Phase 1 complete — infrastructure, auth, Docker, CI"
```

---

## Phase 1 delivers:

- ✅ Git repo initialized
- ✅ pnpm monorepo (apps/api + apps/web + packages/shared)
- ✅ Full Prisma schema (User, Project, Milestone, Requirement, Edge, RequirementVersion, GuestLink)
- ✅ Fastify backend with health + auth routes
- ✅ GitHub OAuth + JWT cookie sessions
- ✅ React frontend with landing + dashboard + auth flow
- ✅ Tailwind CSS dark theme
- ✅ Docker Compose (Postgres + API + Web)
- ✅ Health endpoint test
- ✅ GitHub Actions CI/CD

## Next phases:

- **Phase 2**: Requirements CRUD API + List view frontend
- **Phase 3**: Milestones + Hard cap + Locking
- **Phase 4**: Graph view with Cytoscape.js
- **Phase 5**: Hook-gen + Multi-export
- **Phase 6**: Guest Link + MCP server
- **Phase 7**: Demo mode + Pricing + Polish
