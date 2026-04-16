# Foundation Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Унифицировать статус-enum на 7 значений и реализовать двухуровневый lock (individual + milestone) со строгой pre-gate-политикой и авто-переходом `review ↔ accepted`.

**Architecture:** Canonical enum в `packages/shared`, API-enforcement через Zod + Prisma CHECK constraint, lock-guard plugin инъектируется в mutation endpoints, Serializable-транзакции для cascade-переходов. Test-first vertical slicing.

**Tech Stack:** TypeScript 5.7, Fastify 5, Prisma 6, PostgreSQL, Zod 3, Vitest 2, React 19, @testing-library/react 16, @megaproduct/shared (workspace package).

**Spec:** `docs/superpowers/specs/2026-04-16-foundation-fix-design.md`

**Scope Check:** Single cohesive sub-project. No further decomposition.

---

## File Structure

### Create

| Path | Responsibility |
|---|---|
| `packages/shared/src/status.ts` | Canonical `REQUIREMENT_STATUSES` + Zod schema + helpers (`canLockRequirement`, `transitionOnLock`, `transitionOnUnlock`, `isValidTransition`) |
| `packages/shared/src/errors.ts` | `ApiErrorSchema` (shared shape) |
| `packages/shared/test/status.test.ts` | Tests для canonical enum и transition-helpers |
| `packages/shared/vitest.config.ts` | Vitest config для shared |
| `apps/api/src/lib/requirement.ts` | Helpers: `computeIsLocked`, `assertNotLocked`, `assertValidTransition` |
| `apps/api/src/plugins/lock-guard.ts` | Fastify plugin — регистрирует helpers, экспортирует `RequirementLockedError` |
| `apps/api/test/fixtures.ts` | `seedDogfoodProject()`, `seedTodoProject()`, `seedEcommerceProject()` |
| `apps/api/test/requirement-lock.test.ts` | Tests для individual `POST /lock`, `/unlock` |
| `apps/api/test/lock-guard.test.ts` | Tests для edit-guard на PATCH/DELETE/edges |
| `apps/api/test/milestones.test.ts` | Tests для milestone lock semantics (новый файл) |
| `apps/api/test/seed.test.ts` | Tests — seed создаёт 3 проекта с канон. статусами |
| `apps/api/prisma/migrations/20260416120000_foundation_status_unification/migration.sql` | SQL миграция |
| `apps/web/vitest.config.ts` | Vitest config для web с jsdom |
| `apps/web/test/setup.ts` | Web test setup (jest-dom matchers) |
| `apps/web/src/lib/status.test.ts` | Tests для frontend labels sync |
| `apps/web/src/components/RequirementDetail.test.tsx` | Tests для lock UI + edit guard |

### Modify

| Path | What changes |
|---|---|
| `packages/shared/src/types.ts` | `RequirementStatus` — импорт из `status.ts` |
| `packages/shared/package.json` | Add vitest devDep + test script |
| `apps/api/prisma/seed.ts` | Полный rewrite — 3 проекта, dogfood, экспортирует fixtures |
| `apps/api/src/routes/requirements.ts` | Новый `statusEnum`, lock/unlock endpoints, guard на PATCH/DELETE, `isLocked` в response |
| `apps/api/src/routes/milestones.ts` | Pre-gate, cascade `review→accepted`, hard cap check, hardCap PATCH guard, DELETE locked guard |
| `apps/api/src/routes/edges.ts` | Guard на POST/DELETE |
| `apps/api/src/routes/export.ts` | Использует shared `TERMINAL_STATUSES` |
| `apps/web/src/lib/status-colors.ts` | Импорт канон. из `@megaproduct/shared` |
| `apps/web/src/components/RequirementDetail.tsx` | Lock/Unlock button, edit-disabled UI, 409 error banner с CTA |
| `apps/web/src/components/RequirementList.tsx` | `RequirementStatus[]` фильтр только из канон. |
| `apps/web/src/components/MilestoneHeader.tsx` | Pre-gate hint, 400/409 error handling |
| `apps/web/package.json` | Add `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `@testing-library/user-event` |

---

## Task 1: Shared canonical status module

**Files:**
- Create: `packages/shared/src/status.ts`
- Create: `packages/shared/src/errors.ts`
- Create: `packages/shared/test/status.test.ts`
- Create: `packages/shared/vitest.config.ts`
- Modify: `packages/shared/package.json`
- Modify: `packages/shared/src/types.ts:1`

- [ ] **Step 1.1: Add vitest to shared package**

Modify `packages/shared/package.json`:
```json
{
  "name": "@megaproduct/shared",
  "private": true,
  "version": "0.0.1",
  "main": "./src/types.ts",
  "types": "./src/types.ts",
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "zod": "^3.23.0"
  },
  "devDependencies": {
    "typescript": "^5.7.0",
    "vitest": "^2.1.0"
  }
}
```

Run: `pnpm install`
Expected: installed, no errors.

- [ ] **Step 1.2: Create vitest config**

Create `packages/shared/vitest.config.ts`:
```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: false,
  },
});
```

- [ ] **Step 1.3: Write failing status tests**

Create `packages/shared/test/status.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import {
  REQUIREMENT_STATUSES,
  RequirementStatusSchema,
  LOCK_GATE_ALLOWED,
  TERMINAL_STATUSES,
  canLockRequirement,
  transitionOnLock,
  transitionOnUnlock,
  isValidTransition,
} from '../src/status.js';

describe('REQUIREMENT_STATUSES', () => {
  it('contains exactly 7 canonical values', () => {
    expect(REQUIREMENT_STATUSES).toEqual([
      'draft', 'active', 'in_progress', 'review',
      'accepted', 'rejected', 'archived',
    ]);
  });
});

describe('RequirementStatusSchema', () => {
  it('accepts every canonical value', () => {
    for (const s of REQUIREMENT_STATUSES) {
      expect(RequirementStatusSchema.parse(s)).toBe(s);
    }
  });

  it.each(['pending', 'deferred', 'in_review', 'done', 'completed'])(
    'rejects legacy value %s',
    (v) => {
      expect(() => RequirementStatusSchema.parse(v)).toThrow();
    },
  );
});

describe('canLockRequirement', () => {
  it.each(['review', 'accepted', 'rejected'] as const)(
    'allows lock on %s',
    (status) => {
      expect(canLockRequirement({ status })).toBe(true);
    },
  );

  it.each(['draft', 'active', 'in_progress', 'archived'] as const)(
    'blocks lock on %s',
    (status) => {
      expect(canLockRequirement({ status })).toBe(false);
    },
  );
});

describe('transitionOnLock', () => {
  it('maps review → accepted', () => {
    expect(transitionOnLock('review')).toBe('accepted');
  });

  it('keeps accepted as accepted', () => {
    expect(transitionOnLock('accepted')).toBe('accepted');
  });

  it('keeps rejected as rejected', () => {
    expect(transitionOnLock('rejected')).toBe('rejected');
  });
});

describe('transitionOnUnlock', () => {
  it('maps accepted → review', () => {
    expect(transitionOnUnlock('accepted')).toBe('review');
  });

  it('keeps review as review', () => {
    expect(transitionOnUnlock('review')).toBe('review');
  });
});

describe('isValidTransition (manual PATCH)', () => {
  it('allows draft → active', () => {
    expect(isValidTransition('draft', 'active')).toBe(true);
  });

  it('allows active → review', () => {
    expect(isValidTransition('active', 'review')).toBe(true);
  });

  it('blocks draft → accepted (must go through review + lock)', () => {
    expect(isValidTransition('draft', 'accepted')).toBe(false);
  });

  it('blocks active → accepted', () => {
    expect(isValidTransition('active', 'accepted')).toBe(false);
  });

  it('blocks review → accepted via PATCH (only via lock)', () => {
    expect(isValidTransition('review', 'accepted')).toBe(false);
  });

  it('blocks accepted → anything-except-archived via PATCH', () => {
    expect(isValidTransition('accepted', 'review')).toBe(false);
    expect(isValidTransition('accepted', 'draft')).toBe(false);
    expect(isValidTransition('accepted', 'archived')).toBe(true);
  });

  it('allows archived → draft (restore)', () => {
    expect(isValidTransition('archived', 'draft')).toBe(true);
  });

  it('allows rejected → review (reopen)', () => {
    expect(isValidTransition('rejected', 'review')).toBe(true);
  });
});

describe('TERMINAL_STATUSES & LOCK_GATE_ALLOWED', () => {
  it('terminal includes accepted, rejected, archived', () => {
    expect(TERMINAL_STATUSES).toEqual(['accepted', 'rejected', 'archived']);
  });

  it('lock gate allows review, accepted, rejected', () => {
    expect(LOCK_GATE_ALLOWED).toEqual(['review', 'accepted', 'rejected']);
  });
});
```

- [ ] **Step 1.4: Run tests — verify fail**

Run: `pnpm --filter @megaproduct/shared test`
Expected: FAIL — `Cannot find module '../src/status.js'`.

- [ ] **Step 1.5: Create status module**

Create `packages/shared/src/status.ts`:
```typescript
import { z } from 'zod';

export const REQUIREMENT_STATUSES = [
  'draft',
  'active',
  'in_progress',
  'review',
  'accepted',
  'rejected',
  'archived',
] as const;

export type RequirementStatus = (typeof REQUIREMENT_STATUSES)[number];

export const RequirementStatusSchema = z.enum(REQUIREMENT_STATUSES);

export const LOCK_GATE_ALLOWED: RequirementStatus[] = [
  'review',
  'accepted',
  'rejected',
];

export const TERMINAL_STATUSES: RequirementStatus[] = [
  'accepted',
  'rejected',
  'archived',
];

export const LEGAL_MANUAL_TRANSITIONS: Record<RequirementStatus, RequirementStatus[]> = {
  draft: ['active', 'archived'],
  active: ['in_progress', 'review', 'rejected', 'archived'],
  in_progress: ['review', 'active', 'rejected', 'archived'],
  review: ['active', 'rejected', 'archived'],
  accepted: ['archived'],
  rejected: ['review', 'archived'],
  archived: ['draft'],
};

export function canLockRequirement(req: { status: RequirementStatus }): boolean {
  return LOCK_GATE_ALLOWED.includes(req.status);
}

export function transitionOnLock(status: RequirementStatus): RequirementStatus {
  return status === 'review' ? 'accepted' : status;
}

export function transitionOnUnlock(status: RequirementStatus): RequirementStatus {
  return status === 'accepted' ? 'review' : status;
}

export function isValidTransition(
  from: RequirementStatus,
  to: RequirementStatus,
): boolean {
  if (from === to) return true;
  return LEGAL_MANUAL_TRANSITIONS[from]?.includes(to) ?? false;
}
```

- [ ] **Step 1.6: Create errors module**

Create `packages/shared/src/errors.ts`:
```typescript
import { z } from 'zod';

export const ApiErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
  details: z.record(z.unknown()).optional(),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;

export const API_ERROR_CODES = {
  REQUIREMENT_LOCKED: 'requirement_locked',
  MILESTONE_UNREADY: 'milestone_has_unready_requirements',
  HARD_CAP_EXCEEDED: 'hard_cap_exceeded',
  INVALID_STATUS_TRANSITION: 'invalid_status_transition',
  NOT_LOCKABLE_STATUS: 'not_lockable_status',
  CANNOT_LOWER_CAP: 'cannot_lower_cap_below_accepted',
  MILESTONE_LOCKED: 'milestone_locked',
} as const;
```

- [ ] **Step 1.7: Update types.ts to import from status**

Modify `packages/shared/src/types.ts:1` — replace the manually-listed status union:
```typescript
export type { RequirementStatus } from './status.js';
export * from './status.js';
export * from './errors.js';

export type RequirementType = 'user_story' | 'functional' | 'acceptance_criterion' | 'constraint' | 'decision';

export type Priority = 'must' | 'should' | 'could' | 'wont';

export type EdgeType = 'parent_of' | 'depends_on' | 'blocks' | 'relates_to' | 'conflicts_with' | 'refines';

export interface Requirement {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  type: RequirementType;
  status: import('./status.js').RequirementStatus;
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
  isLocked?: boolean;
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

- [ ] **Step 1.8: Run tests — verify pass**

Run: `pnpm --filter @megaproduct/shared test`
Expected: all tests PASS.

- [ ] **Step 1.9: Commit**

```bash
git add packages/shared/src/status.ts packages/shared/src/errors.ts packages/shared/src/types.ts packages/shared/test/status.test.ts packages/shared/vitest.config.ts packages/shared/package.json pnpm-lock.yaml
git commit -m "feat(shared): canonical RequirementStatus enum + transition helpers

- 7 canonical statuses: draft/active/in_progress/review/accepted/rejected/archived
- Lock gate (review/accepted/rejected) and transition helpers
- LEGAL_MANUAL_TRANSITIONS map enforces review→accepted via lock only
- Shared ApiError schema and API_ERROR_CODES constants

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 2: Prisma migration + seed rewrite + fixtures

**Files:**
- Create: `apps/api/prisma/migrations/20260416120000_foundation_status_unification/migration.sql`
- Create: `apps/api/test/fixtures.ts`
- Create: `apps/api/test/seed.test.ts`
- Modify: `apps/api/prisma/seed.ts` (full rewrite)

- [ ] **Step 2.1: Write failing seed.test.ts**

Create `apps/api/test/seed.test.ts`:
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { seedDogfoodProject, seedTodoProject, seedEcommerceProject } from './fixtures.js';
import { REQUIREMENT_STATUSES } from '@megaproduct/shared';
import type { FastifyInstance } from 'fastify';

describe('Seed fixtures', () => {
  let app: FastifyInstance;
  let userId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const user = await app.prisma.user.create({
      data: { email: `seed-test-${Date.now()}@test.com`, displayName: 'Seed Test' },
    });
    userId = user.id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  it('seedDogfoodProject creates megaProduct project with 20+ requirements', async () => {
    const { projectId, milestones } = await seedDogfoodProject(app.prisma, userId);
    expect(projectId).toBeTruthy();
    const reqs = await app.prisma.requirement.findMany({ where: { projectId } });
    expect(reqs.length).toBeGreaterThanOrEqual(20);
    expect(milestones.v0Foundation).toBeTruthy();
  });

  it('dogfood v0 milestone is locked with 7 accepted requirements', async () => {
    const user2 = await app.prisma.user.create({
      data: { email: `seed-test2-${Date.now()}@test.com`, displayName: 'Seed Test 2' },
    });
    const { milestones } = await seedDogfoodProject(app.prisma, user2.id);
    const v0 = await app.prisma.milestone.findUnique({ where: { id: milestones.v0Foundation } });
    expect(v0?.locked).toBe(true);
    const accepted = await app.prisma.requirement.count({
      where: { milestoneId: milestones.v0Foundation, status: 'accepted' },
    });
    expect(accepted).toBe(7);
    await app.prisma.project.deleteMany({ where: { ownerId: user2.id } });
    await app.prisma.user.delete({ where: { id: user2.id } });
  });

  it('all requirements use canonical statuses only', async () => {
    const user3 = await app.prisma.user.create({
      data: { email: `seed-test3-${Date.now()}@test.com`, displayName: 'Seed Test 3' },
    });
    await seedDogfoodProject(app.prisma, user3.id);
    await seedTodoProject(app.prisma, user3.id);
    await seedEcommerceProject(app.prisma, user3.id);

    const reqs = await app.prisma.requirement.findMany({
      where: { project: { ownerId: user3.id } },
    });
    const nonCanonical = reqs.filter(
      (r) => !(REQUIREMENT_STATUSES as readonly string[]).includes(r.status),
    );
    expect(nonCanonical).toEqual([]);

    await app.prisma.project.deleteMany({ where: { ownerId: user3.id } });
    await app.prisma.user.delete({ where: { id: user3.id } });
  });

  it('dogfood has at least 1 rejected requirement (context of decisions)', async () => {
    const user4 = await app.prisma.user.create({
      data: { email: `seed-test4-${Date.now()}@test.com`, displayName: 'Seed Test 4' },
    });
    const { projectId } = await seedDogfoodProject(app.prisma, user4.id);
    const rejected = await app.prisma.requirement.count({
      where: { projectId, status: 'rejected' },
    });
    expect(rejected).toBeGreaterThanOrEqual(1);
    await app.prisma.project.deleteMany({ where: { ownerId: user4.id } });
    await app.prisma.user.delete({ where: { id: user4.id } });
  });
});
```

- [ ] **Step 2.2: Run — verify fail**

Run: `pnpm --filter @megaproduct/api test seed.test.ts`
Expected: FAIL — fixtures module not found.

- [ ] **Step 2.3: Create migration SQL**

Create `apps/api/prisma/migrations/20260416120000_foundation_status_unification/migration.sql`:
```sql
-- Step 1: Normalize any legacy status values to canonical
UPDATE "Requirement" SET status = 'active' WHERE status IN ('pending', 'todo');
UPDATE "Requirement" SET status = 'archived' WHERE status IN ('deferred', 'cancelled', 'deprecated');
UPDATE "Requirement" SET status = 'review' WHERE status IN ('in_review', 'needs_review', 'proposed_by_ai');
UPDATE "Requirement" SET status = 'accepted' WHERE status = 'done';
UPDATE "Requirement" SET status = 'draft' WHERE status NOT IN (
  'draft','active','in_progress','review','accepted','rejected','archived'
);

-- Step 2: Index for hard cap queries and future filters
CREATE INDEX IF NOT EXISTS "Requirement_status_milestoneId_idx"
  ON "Requirement"(status, "milestoneId");

-- Step 3: CHECK constraint (DB-level enforcement even beyond Zod)
ALTER TABLE "Requirement"
  ADD CONSTRAINT "Requirement_status_check"
  CHECK (status IN ('draft','active','in_progress','review','accepted','rejected','archived'));
```

Also create `apps/api/prisma/migrations/20260416120000_foundation_status_unification/` dir (implicit on file create).

- [ ] **Step 2.4: Apply migration**

Run: `pnpm --filter @megaproduct/api prisma migrate dev --name foundation_status_unification`
Expected: migration applied, Prisma client regenerated.

If Prisma insists on creating its own migration dir, adapt: run `pnpm prisma migrate dev --create-only` first, replace the generated SQL with content from Step 2.3, then `pnpm prisma migrate dev`.

- [ ] **Step 2.5: Create fixtures**

Create `apps/api/test/fixtures.ts`:
```typescript
import type { PrismaClient } from '@prisma/client';

export interface DogfoodResult {
  projectId: string;
  milestones: {
    v0Foundation: string;
    v1Crud: string;
    v2Discovery: string;
  };
  reqs: Record<string, string>;
}

export async function seedDogfoodProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<DogfoodResult> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'megaProduct MVP',
      description: 'Dogfood — this product tracking itself as requirements',
    },
  });

  const v0 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'v0 Foundation Fix',
      description: 'Status enum unification + lock semantics',
      hardCap: 7,
      orderIndex: 0,
      locked: true,
      lockedAt: new Date(),
    },
  });

  const v1 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'v1 CRUD Completion',
      description: 'All missing create/edit/delete operations',
      hardCap: 10,
      orderIndex: 1,
    },
  });

  const v2 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'v2 Discovery & Depth',
      description: 'Search, filters, AC entity, version history, graph editing',
      hardCap: 10,
      orderIndex: 2,
    },
  });

  const reqs: Record<string, string> = {};
  const createReq = async (
    key: string,
    data: {
      title: string;
      description?: string;
      status: string;
      priority?: string;
      milestoneId?: string;
      tags?: string[];
    },
  ) => {
    const r = await prisma.requirement.create({
      data: {
        projectId: project.id,
        ownerId,
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority ?? 'should',
        milestoneId: data.milestoneId,
        tags: data.tags ?? [],
        lockedAt: data.status === 'accepted' && data.milestoneId === v0.id ? new Date() : null,
      },
    });
    reqs[key] = r.id;
    await prisma.requirementVersion.create({
      data: {
        requirementId: r.id,
        versionNumber: 1,
        snapshot: JSON.parse(JSON.stringify(r)),
        changedBy: 'system',
        changedById: ownerId,
        changeReason: 'seed',
      },
    });
    return r;
  };

  // v0 Foundation Fix — 7 accepted (matches hardCap)
  await createReq('enum', {
    title: 'Canonical status enum in shared package',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'shared'],
  });
  await createReq('migration', {
    title: 'Prisma migration with CHECK constraint',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'database'],
  });
  await createReq('reqLock', {
    title: 'Individual requirement lock endpoint',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'api'],
  });
  await createReq('mstLock', {
    title: 'Milestone lock with pre-gate and cascade',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'api'],
  });
  await createReq('editGuard', {
    title: 'Edit guard on locked requirements',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'api'],
  });
  await createReq('frontStatus', {
    title: 'Frontend status labels synced to shared',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('dogfoodSeed', {
    title: 'Dogfood seed with 3 projects for integration tests',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'testing'],
  });

  // v1 CRUD — in various states
  await createReq('reqDelete', {
    title: 'Requirement delete button in UI',
    status: 'review', milestoneId: v1.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('mstCrud', {
    title: 'Milestone create/edit/delete UI',
    status: 'review', milestoneId: v1.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('projCrud', {
    title: 'Project edit/delete/settings UI',
    status: 'in_progress', milestoneId: v1.id, priority: 'should',
    tags: ['frontend'],
  });
  await createReq('edgeCrud', {
    title: 'Edge CRUD from graph and form',
    status: 'active', milestoneId: v1.id, priority: 'must',
    tags: ['frontend', 'graph'],
  });
  await createReq('tags', {
    title: 'Tag editor on requirement detail',
    status: 'draft', milestoneId: v1.id, priority: 'should',
    tags: ['frontend'],
  });

  // v2 Discovery — early stage
  await createReq('search', {
    title: 'Search requirements by title/description',
    status: 'review', milestoneId: v2.id, priority: 'must',
    tags: ['frontend', 'backend'],
  });
  await createReq('filter', {
    title: 'Filter by status/priority/tags/milestone',
    status: 'active', milestoneId: v2.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('ac', {
    title: 'Acceptance criteria as first-class entity',
    status: 'draft', milestoneId: v2.id, priority: 'should',
    tags: ['backend', 'schema'],
  });
  await createReq('versions', {
    title: 'Version history timeline with diff',
    status: 'active', milestoneId: v2.id, priority: 'could',
    tags: ['frontend'],
  });
  await createReq('graphEdit', {
    title: 'Drag-to-connect in graph view',
    status: 'draft', milestoneId: v2.id, priority: 'should',
    tags: ['frontend', 'graph'],
  });

  // Backlog — no milestone
  await createReq('notifications', {
    title: 'Real-time notifications on scope changes',
    status: 'draft', priority: 'could',
    tags: ['future'],
  });
  await createReq('aiAgent', {
    title: 'AI agent suggests new requirements from diffs',
    status: 'draft', priority: 'could',
    tags: ['future', 'ai'],
  });

  // Rejected — explicit decision
  await createReq('projectLock', {
    title: 'Project-level lock (all milestones at once)',
    description: 'Rejected: milestone-level granularity is sufficient for MVP. Adds complexity without clear use case. Revisit post-launch.',
    status: 'rejected', priority: 'wont',
    tags: ['rejected'],
  });

  // Dependency edges (v0 internal chain)
  await prisma.edge.createMany({
    data: [
      { projectId: project.id, fromReqId: reqs.enum, toReqId: reqs.migration, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.migration, toReqId: reqs.reqLock, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.reqLock, toReqId: reqs.mstLock, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.mstLock, toReqId: reqs.editGuard, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.frontStatus, toReqId: reqs.enum, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.dogfoodSeed, toReqId: reqs.migration, type: 'depends_on', createdBy: 'user' },
    ],
  });

  return {
    projectId: project.id,
    milestones: { v0Foundation: v0.id, v1Crud: v1.id, v2Discovery: v2.id },
    reqs,
  };
}

export async function seedTodoProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<{ projectId: string }> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'Todo App MVP',
      description: 'Classic CRUD example for demo',
    },
  });

  const v1 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'MVP',
      hardCap: 5,
      orderIndex: 0,
    },
  });

  const createReq = (title: string, status: string, milestoneId?: string, priority = 'should') =>
    prisma.requirement.create({
      data: {
        projectId: project.id,
        ownerId,
        title,
        status,
        priority,
        milestoneId,
      },
    });

  await createReq('Users can create todos', 'review', v1.id, 'must');
  await createReq('Users can mark todos complete', 'review', v1.id, 'must');
  await createReq('Users can delete todos', 'active', v1.id, 'must');
  await createReq('Todos persist across sessions', 'draft', v1.id, 'must');
  await createReq('Todos have due dates', 'draft', undefined, 'should');
  await createReq('Dark mode toggle', 'draft', undefined, 'could');
  await createReq('Offline mode', 'rejected', undefined, 'wont');

  return { projectId: project.id };
}

export async function seedEcommerceProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<{ projectId: string }> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'E-commerce Checkout Redesign',
      description: 'Early-stage project, nothing locked yet',
    },
  });

  const createReq = (title: string, status: string, priority = 'should') =>
    prisma.requirement.create({
      data: { projectId: project.id, ownerId, title, status, priority },
    });

  await createReq('Single-page checkout flow', 'active', 'must');
  await createReq('Guest checkout option', 'active', 'must');
  await createReq('Apple Pay integration', 'draft', 'should');
  await createReq('Address autocomplete', 'draft', 'should');
  await createReq('Order summary sidebar', 'draft', 'could');

  return { projectId: project.id };
}
```

- [ ] **Step 2.6: Rewrite seed.ts**

Replace `apps/api/prisma/seed.ts` entirely:
```typescript
import { PrismaClient } from '@prisma/client';
import { seedDogfoodProject, seedTodoProject, seedEcommerceProject } from '../test/fixtures.js';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@megaproduct.app' },
    update: { lastActiveAt: new Date() },
    create: {
      email: 'demo@megaproduct.app',
      displayName: 'Demo User',
      tier: 'pro',
    },
  });

  // Clean old projects for idempotency
  await prisma.project.deleteMany({ where: { ownerId: demoUser.id } });

  const dogfood = await seedDogfoodProject(prisma, demoUser.id);
  const todo = await seedTodoProject(prisma, demoUser.id);
  const ecom = await seedEcommerceProject(prisma, demoUser.id);

  const reqCount = await prisma.requirement.count({ where: { project: { ownerId: demoUser.id } } });

  console.log(`✓ Demo user: ${demoUser.email}`);
  console.log(`✓ Projects: megaProduct MVP (${dogfood.projectId}), Todo App (${todo.projectId}), E-commerce (${ecom.projectId})`);
  console.log(`✓ Requirements: ${reqCount}`);
  console.log(`✓ v0 Foundation Fix locked with 7 accepted requirements`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

- [ ] **Step 2.7: Run seed against dev DB**

Run: `pnpm --filter @megaproduct/api db:seed`
Expected: output shows 3 projects and 30+ requirements.

- [ ] **Step 2.8: Run seed tests — verify pass**

Run: `pnpm --filter @megaproduct/api test seed.test.ts`
Expected: all 4 tests PASS.

- [ ] **Step 2.9: Commit**

```bash
git add apps/api/prisma/migrations/20260416120000_foundation_status_unification apps/api/prisma/seed.ts apps/api/test/fixtures.ts apps/api/test/seed.test.ts
git commit -m "feat(api): status migration + dogfood seed with 3 projects

- Migration normalizes legacy statuses, adds CHECK constraint and index
- Seed v2: megaProduct MVP (20+ reqs, v0 locked), Todo App, E-commerce
- Fixtures reused between seed.ts and integration tests

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 3: Individual requirement lock endpoints

**Files:**
- Create: `apps/api/src/lib/requirement.ts`
- Create: `apps/api/src/plugins/lock-guard.ts`
- Create: `apps/api/test/requirement-lock.test.ts`
- Modify: `apps/api/src/routes/requirements.ts`
- Modify: `apps/api/src/app.ts` (register lock-guard plugin if needed — likely just import helpers)

- [ ] **Step 3.1: Write failing requirement-lock tests**

Create `apps/api/test/requirement-lock.test.ts`:
```typescript
import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Requirement Lock API', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let projectId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    token = t.token;
    userId = t.user.id;
    const res = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(token), payload: { name: 'Lock Test' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createReq(status: string): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: `Test ${status}` },
    });
    const id = res.json().id;
    if (status !== 'draft') {
      await app.prisma.requirement.update({ where: { id }, data: { status } });
    }
    return id;
  }

  describe('POST /lock', () => {
    it('returns 409 not_lockable_status when status=draft', async () => {
      const id = await createReq('draft');
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('not_lockable_status');
      expect(res.json().details?.status).toBe('draft');
    });

    it.each(['active', 'in_progress'])('returns 409 on status=%s', async (status) => {
      const id = await createReq(status);
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
    });

    it('locks review req, transitions to accepted', async () => {
      const id = await createReq('review');
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('accepted');
      expect(req?.lockedAt).not.toBeNull();
    });

    it('locks accepted req without status change (idempotent)', async () => {
      const id = await createReq('accepted');
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('accepted');
      expect(req?.lockedAt).not.toBeNull();
    });

    it('creates RequirementVersion with changeReason', async () => {
      const id = await createReq('review');
      await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      const versions = await app.prisma.requirementVersion.findMany({
        where: { requirementId: id },
        orderBy: { versionNumber: 'desc' },
      });
      const latest = versions[0];
      expect(latest?.changedBy).toBe('system');
      expect(latest?.changeReason).toContain('lock');
    });

    it('returns 403 for non-owner', async () => {
      const id = await createReq('review');
      const other = await createTestUser(app);
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(other.token),
      });
      expect(res.statusCode).toBe(403);
      await app.prisma.user.delete({ where: { id: other.user.id } });
    });
  });

  describe('POST /unlock', () => {
    it('unlocks individually-locked req: accepted → review', async () => {
      const id = await createReq('review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/unlock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('review');
      expect(req?.lockedAt).toBeNull();
    });

    it('returns 409 if requirement is in locked milestone', async () => {
      const msRes = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones`,
        headers: authHeaders(token), payload: { name: 'M1', hardCap: 5 },
      });
      const msId = msRes.json().id;
      const id = await createReq('review');
      await app.prisma.requirement.update({
        where: { id }, data: { milestoneId: msId },
      });
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/unlock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().details?.reason).toBe('in_locked_milestone');
    });
  });
});
```

- [ ] **Step 3.2: Run — verify fail**

Run: `pnpm --filter @megaproduct/api test requirement-lock.test.ts`
Expected: FAIL — endpoints don't exist.

- [ ] **Step 3.3: Create requirement helpers**

Create `apps/api/src/lib/requirement.ts`:
```typescript
import type { Requirement, Milestone } from '@prisma/client';
import type { RequirementStatus } from '@megaproduct/shared';
import { isValidTransition as sharedIsValidTransition } from '@megaproduct/shared';

export type ReqWithMilestone = Requirement & { milestone?: Milestone | null };

export function computeIsLocked(req: ReqWithMilestone): boolean {
  return req.lockedAt != null || req.milestone?.locked === true;
}

export class RequirementLockedError extends Error {
  code = 'requirement_locked' as const;
  constructor(
    public reason: 'milestone' | 'individual',
    public milestoneId?: string,
    public milestoneName?: string,
  ) {
    super(`Requirement is locked (${reason})`);
    this.name = 'RequirementLockedError';
  }
}

export class NotLockableStatusError extends Error {
  code = 'not_lockable_status' as const;
  constructor(public status: string) {
    super(`Status ${status} is not lockable`);
    this.name = 'NotLockableStatusError';
  }
}

export class InvalidTransitionError extends Error {
  code = 'invalid_status_transition' as const;
  constructor(
    public from: RequirementStatus,
    public to: RequirementStatus,
    public allowed: RequirementStatus[],
  ) {
    super(`Cannot transition ${from} → ${to}`);
    this.name = 'InvalidTransitionError';
  }
}

export function assertValidTransition(
  from: RequirementStatus,
  to: RequirementStatus,
): void {
  if (!sharedIsValidTransition(from, to)) {
    throw new InvalidTransitionError(from, to, []);
  }
}

export function assertNotLocked(
  req: ReqWithMilestone,
  opts?: {
    allowArchiveOnly?: boolean;
    body?: Record<string, unknown>;
  },
): void {
  const locked = computeIsLocked(req);
  if (!locked) return;

  // Allow PATCH with body === {status: 'archived'} exactly (one field)
  if (
    opts?.allowArchiveOnly &&
    opts.body &&
    Object.keys(opts.body).length === 1 &&
    opts.body.status === 'archived'
  ) {
    return;
  }

  const reason = req.lockedAt ? 'individual' : 'milestone';
  throw new RequirementLockedError(reason, req.milestone?.id, req.milestone?.name);
}
```

- [ ] **Step 3.4: Create lock-guard plugin (error-to-response translator)**

Create `apps/api/src/plugins/lock-guard.ts`:
```typescript
import fp from 'fastify-plugin';
import type { FastifyReply } from 'fastify';
import {
  RequirementLockedError,
  NotLockableStatusError,
  InvalidTransitionError,
} from '../lib/requirement.js';

export function respondWithLockError(
  reply: FastifyReply,
  err: unknown,
): boolean {
  if (err instanceof RequirementLockedError) {
    reply.status(409).send({
      error: 'requirement_locked',
      message:
        err.reason === 'milestone'
          ? `Requirement is in locked milestone${err.milestoneName ? ` "${err.milestoneName}"` : ''}. Unlock milestone first or archive.`
          : 'Requirement is individually locked. Unlock first or archive.',
      details: {
        reason: err.reason,
        milestoneId: err.milestoneId,
        milestoneName: err.milestoneName,
        unlockHint:
          err.reason === 'milestone'
            ? `POST /api/projects/:pid/milestones/${err.milestoneId}/unlock`
            : 'POST /api/projects/:pid/requirements/:rid/unlock',
      },
    });
    return true;
  }
  if (err instanceof NotLockableStatusError) {
    reply.status(409).send({
      error: 'not_lockable_status',
      message: `Status "${err.status}" is not lockable. Must be review, accepted, or rejected.`,
      details: { status: err.status, allowed: ['review', 'accepted', 'rejected'] },
    });
    return true;
  }
  if (err instanceof InvalidTransitionError) {
    reply.status(400).send({
      error: 'invalid_status_transition',
      message: `Cannot transition ${err.from} → ${err.to}.`,
      details: { from: err.from, to: err.to, allowed: err.allowed },
    });
    return true;
  }
  return false;
}

export const lockGuardPlugin = fp(async () => {
  // No state, just re-export. Included as plugin for future extensibility.
});
```

- [ ] **Step 3.5: Add lock/unlock endpoints to requirements.ts**

Modify `apps/api/src/routes/requirements.ts` — append before the closing `}` of `requirementRoutes`:

First update the imports at top:
```typescript
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';
import {
  REQUIREMENT_STATUSES,
  RequirementStatusSchema,
  canLockRequirement,
  transitionOnLock,
  transitionOnUnlock,
} from '@megaproduct/shared';
import {
  computeIsLocked,
  assertNotLocked,
  assertValidTransition,
  NotLockableStatusError,
  RequirementLockedError,
} from '../lib/requirement.js';
import { respondWithLockError } from '../plugins/lock-guard.js';
```

Replace the `statusEnum` line:
```typescript
const statusEnum = RequirementStatusSchema;
```

Append new endpoints inside `requirementRoutes` (before closing brace):
```typescript
  // POST /projects/:projectId/requirements/:id/lock
  app.post('/projects/:projectId/requirements/:id/lock', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);
    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.requirement.findUnique({
      where: { id }, include: { milestone: true },
    });
    if (!existing || existing.projectId !== projectId)
      return reply.status(404).send({ error: 'Requirement not found' });

    try {
      if (!canLockRequirement({ status: existing.status as any })) {
        throw new NotLockableStatusError(existing.status);
      }

      const result = await app.prisma.$transaction(async (tx) => {
        const newStatus = transitionOnLock(existing.status as any);
        const updated = await tx.requirement.update({
          where: { id },
          data: { status: newStatus, lockedAt: new Date() },
          include: { milestone: true },
        });
        const count = await tx.requirementVersion.count({ where: { requirementId: id } });
        await tx.requirementVersion.create({
          data: {
            requirementId: id,
            versionNumber: count + 1,
            snapshot: JSON.parse(JSON.stringify(updated)),
            changedBy: 'system',
            changedById: req.userId!,
            changeReason: 'auto: requirement locked individually',
          },
        });
        return updated;
      });

      return { ...result, isLocked: computeIsLocked(result) };
    } catch (e) {
      if (respondWithLockError(reply, e)) return;
      throw e;
    }
  });

  // POST /projects/:projectId/requirements/:id/unlock
  app.post('/projects/:projectId/requirements/:id/unlock', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);
    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.requirement.findUnique({
      where: { id }, include: { milestone: true },
    });
    if (!existing || existing.projectId !== projectId)
      return reply.status(404).send({ error: 'Requirement not found' });

    if (existing.milestone?.locked) {
      return reply.status(409).send({
        error: 'requirement_locked',
        message: 'Cannot unlock requirement while milestone is locked. Unlock milestone first.',
        details: {
          reason: 'in_locked_milestone',
          milestoneId: existing.milestone.id,
          milestoneName: existing.milestone.name,
          unlockHint: `POST /api/projects/${projectId}/milestones/${existing.milestone.id}/unlock`,
        },
      });
    }

    const result = await app.prisma.$transaction(async (tx) => {
      const newStatus = transitionOnUnlock(existing.status as any);
      const updated = await tx.requirement.update({
        where: { id },
        data: { status: newStatus, lockedAt: null },
        include: { milestone: true },
      });
      const count = await tx.requirementVersion.count({ where: { requirementId: id } });
      await tx.requirementVersion.create({
        data: {
          requirementId: id,
          versionNumber: count + 1,
          snapshot: JSON.parse(JSON.stringify(updated)),
          changedBy: 'system',
          changedById: req.userId!,
          changeReason: 'auto: requirement unlocked individually',
        },
      });
      return updated;
    });

    return { ...result, isLocked: computeIsLocked(result) };
  });
```

- [ ] **Step 3.6: Run requirement-lock tests — verify pass**

Run: `pnpm --filter @megaproduct/api test requirement-lock.test.ts`
Expected: all tests PASS.

- [ ] **Step 3.7: Commit**

```bash
git add apps/api/src/lib/requirement.ts apps/api/src/plugins/lock-guard.ts apps/api/src/routes/requirements.ts apps/api/test/requirement-lock.test.ts
git commit -m "feat(api): individual requirement lock/unlock endpoints

- POST /requirements/:id/lock with pre-gate (review/accepted/rejected only)
- POST /requirements/:id/unlock blocked if in locked milestone
- RequirementVersion tracks auto-transitions with system changeReason
- Lock errors translated to API error responses with unlockHint

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 4: Edit guard on PATCH/DELETE + edges

**Files:**
- Create: `apps/api/test/lock-guard.test.ts`
- Modify: `apps/api/src/routes/requirements.ts` (PATCH, DELETE)
- Modify: `apps/api/src/routes/edges.ts` (POST, DELETE)

- [ ] **Step 4.1: Write failing lock-guard tests**

Create `apps/api/test/lock-guard.test.ts`:
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Lock Guard (edit protection)', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let projectId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    token = t.token;
    userId = t.user.id;
    const res = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(token), payload: { name: 'Guard Test' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createLockedReq(): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token), payload: { title: 'Guard test' },
    });
    const id = res.json().id;
    await app.prisma.requirement.update({ where: { id }, data: { status: 'review' } });
    await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/lock`,
      headers: authHeaders(token),
    });
    return id;
  }

  describe('PATCH on locked requirement', () => {
    it('returns 409 on title change', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { title: 'New title' },
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('requirement_locked');
      expect(res.json().details?.unlockHint).toContain('unlock');
    });

    it('returns 409 on title+status=archived combined', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { title: 'x', status: 'archived' },
      });
      expect(res.statusCode).toBe(409);
    });

    it('returns 200 on status=archived alone', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { status: 'archived' },
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('archived');
    });

    it('returns 409 on priority change', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { priority: 'could' },
      });
      expect(res.statusCode).toBe(409);
    });
  });

  describe('DELETE on locked requirement', () => {
    it('returns 409', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'DELETE',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
    });
  });

  describe('Invalid transitions via PATCH', () => {
    it('returns 400 when trying to PATCH status=accepted directly', async () => {
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'transition test' },
      });
      const id = res.json().id;
      await app.prisma.requirement.update({ where: { id }, data: { status: 'review' } });

      const patchRes = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { status: 'accepted' },
      });
      expect(patchRes.statusCode).toBe(400);
      expect(patchRes.json().error).toBe('invalid_status_transition');
    });

    it('returns 400 on draft → accepted', async () => {
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'draft to accepted' },
      });
      const id = res.json().id;
      const patchRes = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { status: 'accepted' },
      });
      expect(patchRes.statusCode).toBe(400);
    });
  });

  describe('Edges on locked requirement', () => {
    it('POST /edges returns 409 when from is locked', async () => {
      const from = await createLockedReq();
      const toRes = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'unlocked target' },
      });
      const to = toRes.json().id;
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/edges`,
        headers: authHeaders(token),
        payload: { fromReqId: from, toReqId: to, type: 'depends_on' },
      });
      expect(res.statusCode).toBe(409);
    });

    it('DELETE /edges/:id returns 409 when endpoints locked', async () => {
      const from = await createLockedReq();
      const to = await createLockedReq();
      const edge = await app.prisma.edge.create({
        data: { projectId, fromReqId: from, toReqId: to, type: 'depends_on', createdBy: 'user' },
      });
      const res = await app.inject({
        method: 'DELETE',
        url: `/api/projects/${projectId}/edges/${edge.id}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
    });
  });
});
```

- [ ] **Step 4.2: Run — verify fail**

Run: `pnpm --filter @megaproduct/api test lock-guard.test.ts`
Expected: multiple FAIL (guards not wired in PATCH/DELETE/edges).

- [ ] **Step 4.3: Inject guard into PATCH /requirements/:id**

Modify `apps/api/src/routes/requirements.ts` — replace the PATCH handler body. Find block starting `app.patch('/projects/:projectId/requirements/:id'` and replace the existing Prisma.update transaction with the guarded version:

Replace the body inside PATCH handler (keeping the ownership checks + existing lookup). After `if (!existing || existing.projectId !== projectId)` block and before `const body = updateRequirementBody.parse(req.body);`, load milestone:

```typescript
      // Reload with milestone for lock check
      const existingWithMs = await app.prisma.requirement.findUnique({
        where: { id }, include: { milestone: true },
      });
      if (!existingWithMs) return reply.status(404).send({ error: 'Requirement not found' });
```

Then after `const body = updateRequirementBody.parse(req.body);`, add guard + transition check:

```typescript
      try {
        assertNotLocked(existingWithMs, { allowArchiveOnly: true, body: body as Record<string, unknown> });
        if (body.status !== undefined && body.status !== existingWithMs.status) {
          assertValidTransition(existingWithMs.status as any, body.status);
        }
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }
```

Ensure the rest of the handler (build `data`, Prisma.update, version creation) stays unchanged.

Finally, in the GET handlers (`app.get('/projects/:projectId/requirements'` and `.../:id`), augment response with `isLocked`:

For list:
```typescript
      const requirements = await app.prisma.requirement.findMany({
        where,
        include: {
          edgesFrom: { include: { toReq: { select: { id: true, title: true } } } },
          edgesTo: { include: { fromReq: { select: { id: true, title: true } } } },
          milestone: { select: { id: true, name: true, locked: true } },
        },
        orderBy: { updatedAt: 'desc' },
      });

      return requirements.map((r) => ({ ...r, isLocked: computeIsLocked(r as any) }));
```

For single:
```typescript
      if (!requirement) return reply.status(404).send({ error: 'Requirement not found' });
      if (requirement.projectId !== projectId)
        return reply.status(404).send({ error: 'Requirement not found' });

      return { ...requirement, isLocked: computeIsLocked(requirement as any) };
```

- [ ] **Step 4.4: Inject guard into DELETE /requirements/:id**

Modify DELETE handler — between the existence check and `prisma.requirement.delete`:

```typescript
      // Reload with milestone
      const existingWithMs = await app.prisma.requirement.findUnique({
        where: { id }, include: { milestone: true },
      });
      try {
        assertNotLocked(existingWithMs!);
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }

      await app.prisma.requirement.delete({ where: { id } });
```

- [ ] **Step 4.5: Inject guard into edges routes**

Read `apps/api/src/routes/edges.ts` first to see exact structure, then:

At the top of the file, add imports:
```typescript
import { assertNotLocked } from '../lib/requirement.js';
import { respondWithLockError } from '../plugins/lock-guard.js';
```

In POST handler (edge create), after validating both from/to reqs exist, before `prisma.edge.create`:
```typescript
      const fromReq = await app.prisma.requirement.findUnique({
        where: { id: body.fromReqId }, include: { milestone: true },
      });
      const toReq = await app.prisma.requirement.findUnique({
        where: { id: body.toReqId }, include: { milestone: true },
      });
      try {
        if (fromReq) assertNotLocked(fromReq);
        if (toReq) assertNotLocked(toReq);
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }
```

In DELETE handler, after loading the edge and verifying ownership:
```typescript
      const fromReq = await app.prisma.requirement.findUnique({
        where: { id: edge.fromReqId }, include: { milestone: true },
      });
      const toReq = await app.prisma.requirement.findUnique({
        where: { id: edge.toReqId }, include: { milestone: true },
      });
      try {
        if (fromReq) assertNotLocked(fromReq);
        if (toReq) assertNotLocked(toReq);
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }
```

- [ ] **Step 4.6: Run tests — verify pass**

Run: `pnpm --filter @megaproduct/api test lock-guard.test.ts requirement-lock.test.ts requirements.test.ts`
Expected: all tests PASS.

- [ ] **Step 4.7: Commit**

```bash
git add apps/api/src/routes/requirements.ts apps/api/src/routes/edges.ts apps/api/test/lock-guard.test.ts
git commit -m "feat(api): edit guard on locked requirements and edges

- PATCH/DELETE blocked when req.lockedAt or milestone.locked
- Single exception: PATCH body === {status:'archived'} allowed
- Invalid status transitions (draft→accepted, review→accepted direct) → 400
- Edge create/delete blocked when either endpoint is locked
- GET responses include computed isLocked field

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 5: Milestone lock semantics

**Files:**
- Create: `apps/api/test/milestones.test.ts`
- Modify: `apps/api/src/routes/milestones.ts`

- [ ] **Step 5.1: Write failing milestones.test.ts**

Create `apps/api/test/milestones.test.ts`:
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Milestone Lock Semantics', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let projectId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    token = t.token;
    userId = t.user.id;
    const res = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(token), payload: { name: 'Milestone Test' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createMs(hardCap = 5): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/milestones`,
      headers: authHeaders(token), payload: { name: `MS-${Date.now()}`, hardCap },
    });
    return res.json().id;
  }

  async function addReqToMs(msId: string, status: string): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: `R-${status}-${Date.now()}-${Math.random()}`, milestoneId: msId },
    });
    const id = res.json().id;
    if (status !== 'draft') {
      await app.prisma.requirement.update({ where: { id }, data: { status } });
    }
    return id;
  }

  describe('POST /lock pre-gate', () => {
    it('returns 400 milestone_has_unready_requirements with draft req', async () => {
      const msId = await createMs();
      await addReqToMs(msId, 'draft');
      await addReqToMs(msId, 'review');
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(400);
      expect(res.json().error).toBe('milestone_has_unready_requirements');
      expect(res.json().details?.unreadyIds).toHaveLength(1);
    });

    it.each(['active', 'in_progress'])('returns 400 with %s req', async (status) => {
      const msId = await createMs();
      await addReqToMs(msId, status);
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(400);
    });

    it('returns 409 hard_cap_exceeded when review+accepted > cap', async () => {
      const msId = await createMs(2);
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('hard_cap_exceeded');
      expect(res.json().details?.cap).toBe(2);
      expect(res.json().details?.wouldBe).toBe(3);
    });

    it('succeeds with [review, accepted, rejected] — review→accepted, rest unchanged', async () => {
      const msId = await createMs(5);
      const rev = await addReqToMs(msId, 'review');
      const acc = await addReqToMs(msId, 'accepted');
      const rej = await addReqToMs(msId, 'rejected');

      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      expect(res.json().locked).toBe(true);

      const revDb = await app.prisma.requirement.findUnique({ where: { id: rev } });
      expect(revDb?.status).toBe('accepted');

      const accDb = await app.prisma.requirement.findUnique({ where: { id: acc } });
      expect(accDb?.status).toBe('accepted');

      const rejDb = await app.prisma.requirement.findUnique({ where: { id: rej } });
      expect(rejDb?.status).toBe('rejected'); // unchanged
    });

    it('creates RequirementVersion entries for transitioned reqs only', async () => {
      const msId = await createMs(5);
      const rev = await addReqToMs(msId, 'review');
      const rej = await addReqToMs(msId, 'rejected');

      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });

      const revVersions = await app.prisma.requirementVersion.count({
        where: { requirementId: rev, changeReason: { contains: 'milestone locked' } },
      });
      const rejVersions = await app.prisma.requirementVersion.count({
        where: { requirementId: rej, changeReason: { contains: 'milestone locked' } },
      });
      expect(revVersions).toBe(1);
      expect(rejVersions).toBe(0);
    });
  });

  describe('POST /unlock', () => {
    it('transitions accepted → review (not individually locked)', async () => {
      const msId = await createMs(5);
      const r = await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/unlock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id: r } });
      expect(req?.status).toBe('review');
    });

    it('keeps individually-locked req accepted', async () => {
      const msId = await createMs(5);
      const r = await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${r}/lock`,
        headers: authHeaders(token),
      });
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/unlock`,
        headers: authHeaders(token),
      });
      const req = await app.prisma.requirement.findUnique({ where: { id: r } });
      expect(req?.status).toBe('accepted');
      expect(req?.lockedAt).not.toBeNull();
    });
  });

  describe('PATCH hardCap guard', () => {
    it('returns 409 if new cap < current accepted', async () => {
      const msId = await createMs(5);
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'PATCH', url: `/api/projects/${projectId}/milestones/${msId}`,
        headers: authHeaders(token), payload: { hardCap: 2 },
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('cannot_lower_cap_below_accepted');
    });
  });

  describe('DELETE locked milestone', () => {
    it('returns 409', async () => {
      const msId = await createMs(5);
      await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'DELETE', url: `/api/projects/${projectId}/milestones/${msId}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('milestone_locked');
    });
  });
});
```

- [ ] **Step 5.2: Run — verify fail**

Run: `pnpm --filter @megaproduct/api test milestones.test.ts`
Expected: FAIL — gates/transitions not implemented.

- [ ] **Step 5.3: Rewrite POST /lock**

Modify `apps/api/src/routes/milestones.ts` — replace the existing `app.post('/projects/:projectId/milestones/:id/lock'` handler:

Add imports at top:
```typescript
import { LOCK_GATE_ALLOWED, transitionOnLock, API_ERROR_CODES } from '@megaproduct/shared';
```

Replace handler:
```typescript
  app.post('/projects/:projectId/milestones/:id/lock', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);
    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.milestone.findUnique({ where: { id } });
    if (!existing || existing.projectId !== projectId)
      return reply.status(404).send({ error: 'Milestone not found' });

    const reqs = await app.prisma.requirement.findMany({
      where: { milestoneId: id },
      select: { id: true, status: true, title: true },
    });

    const unready = reqs.filter((r) => !['review', 'accepted', 'rejected', 'archived'].includes(r.status));
    if (unready.length > 0) {
      return reply.status(400).send({
        error: 'milestone_has_unready_requirements',
        message: `${unready.length} requirement(s) must be moved to review, accepted, or rejected before lock.`,
        details: {
          unreadyIds: unready.map((r) => r.id),
          unreadyStatuses: [...new Set(unready.map((r) => r.status))],
        },
      });
    }

    const wouldBe = reqs.filter((r) => r.status === 'review' || r.status === 'accepted').length;
    if (wouldBe > existing.hardCap) {
      return reply.status(409).send({
        error: 'hard_cap_exceeded',
        message: `Locking would result in ${wouldBe} accepted requirements, exceeding hardCap ${existing.hardCap}.`,
        details: { cap: existing.hardCap, wouldBe },
      });
    }

    const updated = await app.prisma.$transaction(async (tx) => {
      const toTransition = reqs.filter((r) => r.status === 'review');
      for (const r of toTransition) {
        const updatedReq = await tx.requirement.update({
          where: { id: r.id }, data: { status: 'accepted' },
        });
        const count = await tx.requirementVersion.count({ where: { requirementId: r.id } });
        await tx.requirementVersion.create({
          data: {
            requirementId: r.id,
            versionNumber: count + 1,
            snapshot: JSON.parse(JSON.stringify(updatedReq)),
            changedBy: 'system',
            changedById: req.userId!,
            changeReason: 'auto: milestone locked',
          },
        });
      }
      return tx.milestone.update({
        where: { id },
        data: { locked: true, lockedAt: new Date() },
      });
    }, { isolationLevel: 'Serializable' });

    return updated;
  });
```

- [ ] **Step 5.4: Rewrite POST /unlock**

Replace the existing unlock handler:
```typescript
  app.post('/projects/:projectId/milestones/:id/unlock', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);
    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.milestone.findUnique({ where: { id } });
    if (!existing || existing.projectId !== projectId)
      return reply.status(404).send({ error: 'Milestone not found' });

    const updated = await app.prisma.$transaction(async (tx) => {
      const reqs = await tx.requirement.findMany({
        where: { milestoneId: id, status: 'accepted', lockedAt: null },
      });
      for (const r of reqs) {
        const updatedReq = await tx.requirement.update({
          where: { id: r.id }, data: { status: 'review' },
        });
        const count = await tx.requirementVersion.count({ where: { requirementId: r.id } });
        await tx.requirementVersion.create({
          data: {
            requirementId: r.id,
            versionNumber: count + 1,
            snapshot: JSON.parse(JSON.stringify(updatedReq)),
            changedBy: 'system',
            changedById: req.userId!,
            changeReason: 'auto: milestone unlocked',
          },
        });
      }
      return tx.milestone.update({
        where: { id }, data: { locked: false, lockedAt: null },
      });
    }, { isolationLevel: 'Serializable' });

    return updated;
  });
```

- [ ] **Step 5.5: Add hardCap guard in PATCH**

Modify PATCH /milestones/:id handler. After `const body = updateMilestoneBody.parse(req.body);`, before building `data`:

```typescript
      if (body.hardCap !== undefined && body.hardCap < existing.hardCap) {
        const acceptedCount = await app.prisma.requirement.count({
          where: { milestoneId: id, status: 'accepted' },
        });
        if (body.hardCap < acceptedCount) {
          return reply.status(409).send({
            error: 'cannot_lower_cap_below_accepted',
            message: `Cannot lower hardCap to ${body.hardCap}; currently ${acceptedCount} accepted requirements.`,
            details: { requested: body.hardCap, currentAccepted: acceptedCount },
          });
        }
      }
```

- [ ] **Step 5.6: Add DELETE locked guard**

Modify DELETE /milestones/:id handler. After the existence check, before `prisma.milestone.delete`:

```typescript
      if (existing.locked) {
        return reply.status(409).send({
          error: 'milestone_locked',
          message: 'Cannot delete locked milestone. Unlock first.',
          details: { milestoneId: id },
        });
      }
```

- [ ] **Step 5.7: Run tests — verify pass**

Run: `pnpm --filter @megaproduct/api test milestones.test.ts requirement-lock.test.ts lock-guard.test.ts`
Expected: all tests PASS.

- [ ] **Step 5.8: Commit**

```bash
git add apps/api/src/routes/milestones.ts apps/api/test/milestones.test.ts
git commit -m "feat(api): milestone lock semantics with pre-gate and cascade

- Pre-gate rejects lock if any req in draft/active/in_progress
- Hard cap: review+accepted count ≤ milestone.hardCap
- Cascade: review → accepted on lock, accepted → review on unlock
- Individually-locked reqs preserve accepted status on milestone unlock
- PATCH hardCap blocked if new cap < current accepted
- DELETE locked milestone blocked (unlock first)
- Serializable isolation for cascade transactions

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 6: Export route cleanup

**Files:**
- Modify: `apps/api/src/routes/export.ts`

- [ ] **Step 6.1: Update export filter**

Read `apps/api/src/routes/export.ts`. Near line 39-42 the filter uses `status: 'accepted'`. Keep the same behavior (locked_only includes only accepted + rejected). Update the import to shared constant.

Add at top:
```typescript
import { TERMINAL_STATUSES } from '@megaproduct/shared';
```

Replace the `where` clause in the export query to include both accepted and rejected from locked milestones (rejected carries context per spec):
```typescript
    where: {
      projectId,
      milestone: { locked: true },
      status: { in: ['accepted', 'rejected'] },
    },
```

- [ ] **Step 6.2: Verify existing tests still pass**

Run: `pnpm --filter @megaproduct/api test`
Expected: all API tests PASS.

- [ ] **Step 6.3: Commit**

```bash
git add apps/api/src/routes/export.ts
git commit -m "feat(api): export includes rejected reqs from locked milestones

Rejected reqs carry decision context per spec — include in exports
so AI sees what was decided NOT to do, not just what to do.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 7: Frontend status sync

**Files:**
- Create: `apps/web/vitest.config.ts`
- Create: `apps/web/test/setup.ts`
- Create: `apps/web/src/lib/status.test.ts`
- Modify: `apps/web/src/lib/status-colors.ts`
- Modify: `apps/web/package.json`

- [ ] **Step 7.1: Install test deps**

Modify `apps/web/package.json` — add to `devDependencies`:
```json
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.2",
    "@types/cytoscape": "^3.31.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "jsdom": "^25.0.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0",
    "vitest": "^2.1.0"
  }
```

Run: `pnpm install`

- [ ] **Step 7.2: Create vitest config**

Create `apps/web/vitest.config.ts`:
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    globals: true,
  },
});
```

- [ ] **Step 7.3: Create setup file**

Create `apps/web/test/setup.ts`:
```typescript
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 7.4: Write failing status.test.ts**

Create `apps/web/src/lib/status.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { STATUS_COLORS, STATUS_LABELS } from './status-colors.js';
import { REQUIREMENT_STATUSES } from '@megaproduct/shared';

describe('status-colors frontend sync', () => {
  it('has exactly canonical 7 status labels', () => {
    expect(Object.keys(STATUS_LABELS).sort()).toEqual([...REQUIREMENT_STATUSES].sort());
  });

  it('has exactly canonical 7 status colors', () => {
    expect(Object.keys(STATUS_COLORS).sort()).toEqual([...REQUIREMENT_STATUSES].sort());
  });

  it('has no legacy labels (pending, deferred, etc.)', () => {
    expect(STATUS_LABELS).not.toHaveProperty('pending');
    expect(STATUS_LABELS).not.toHaveProperty('deferred');
    expect(STATUS_LABELS).not.toHaveProperty('in_review');
    expect(STATUS_LABELS).not.toHaveProperty('done');
    expect(STATUS_LABELS).not.toHaveProperty('completed');
  });
});
```

- [ ] **Step 7.5: Run — verify fail**

Run: `pnpm --filter @megaproduct/web test`
Expected: FAIL — legacy labels still present, plus missing canon ones.

- [ ] **Step 7.6: Rewrite status-colors.ts**

Read current content of `apps/web/src/lib/status-colors.ts` to preserve color palette, then replace entire file:

```typescript
import type { RequirementStatus } from '@megaproduct/shared';
import { REQUIREMENT_STATUSES } from '@megaproduct/shared';

export { REQUIREMENT_STATUSES };
export type { RequirementStatus };

export const STATUS_LABELS: Record<RequirementStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  in_progress: 'In Progress',
  review: 'In Review',
  accepted: 'Accepted',
  rejected: 'Rejected',
  archived: 'Archived',
};

export const STATUS_COLORS: Record<RequirementStatus, { bg: string; text: string; border: string }> = {
  draft: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
  active: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
  in_progress: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300' },
  review: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
  accepted: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
  rejected: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
  archived: { bg: 'bg-gray-100', text: 'text-gray-500', border: 'border-gray-300' },
};

export function getStatusStyle(status: string): { bg: string; text: string; border: string } {
  return STATUS_COLORS[status as RequirementStatus] ?? STATUS_COLORS.draft;
}

export function getStatusLabel(status: string): string {
  return STATUS_LABELS[status as RequirementStatus] ?? status;
}
```

- [ ] **Step 7.7: Run — verify pass**

Run: `pnpm --filter @megaproduct/web test`
Expected: all tests PASS.

- [ ] **Step 7.8: Verify typecheck**

Run: `pnpm --filter @megaproduct/web lint`
Expected: PASS. If imports from status-colors exist elsewhere with legacy keys, fix them.

If errors, grep for broken imports and remove legacy status references:
```bash
grep -rn "'pending'\|'deferred'\|'in_review'\|'done'\|'completed'" apps/web/src/
```
For each finding, replace with canonical equivalents or remove.

- [ ] **Step 7.9: Commit**

```bash
git add apps/web/vitest.config.ts apps/web/test/setup.ts apps/web/src/lib/status.test.ts apps/web/src/lib/status-colors.ts apps/web/package.json pnpm-lock.yaml
git commit -m "feat(web): status labels synced to canonical shared enum

- 7 labels only, sourced from @megaproduct/shared
- Legacy labels removed (pending, deferred, in_review, done, completed)
- Vitest + @testing-library/react set up with jsdom environment

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 8: Frontend lock UI on RequirementDetail

**Files:**
- Create: `apps/web/src/components/RequirementDetail.test.tsx`
- Modify: `apps/web/src/components/RequirementDetail.tsx`
- Modify: `apps/web/src/components/MilestoneHeader.tsx`
- Modify: `apps/web/src/lib/api.ts` (add lock/unlock client calls)

- [ ] **Step 8.1: Add api client methods**

Read `apps/web/src/lib/api.ts`. Append the following methods to the exported object (or add as separate functions, matching file's style):

```typescript
export async function lockRequirement(projectId: string, reqId: string) {
  const res = await fetch(`/api/projects/${projectId}/requirements/${reqId}/lock`, {
    method: 'POST', credentials: 'include',
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function unlockRequirement(projectId: string, reqId: string) {
  const res = await fetch(`/api/projects/${projectId}/requirements/${reqId}/unlock`, {
    method: 'POST', credentials: 'include',
  });
  if (!res.ok) throw await res.json();
  return res.json();
}
```

(Adapt to match existing api.ts style — if it uses axios/ky/other, wrap accordingly. Check the existing `lockMilestone`/`unlockMilestone` pattern and mirror it.)

- [ ] **Step 8.2: Write failing RequirementDetail.test.tsx**

Create `apps/web/src/components/RequirementDetail.test.tsx`:
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RequirementDetail } from './RequirementDetail.js';

const mockReq = {
  id: 'r1', projectId: 'p1', title: 'Test', description: 'd',
  type: 'user_story', status: 'review', priority: 'must',
  ownerId: 'u1', confidence: null, milestoneId: null,
  positionX: null, positionY: null, tags: [],
  createdAt: '2026-04-16', updatedAt: '2026-04-16',
  lockedAt: null, isLocked: false,
};

function renderWithClient(ui: React.ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
}

describe('RequirementDetail lock UI', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('shows Lock button when status=review and not locked', () => {
    renderWithClient(
      <RequirementDetail requirement={mockReq} projectId="p1" onClose={() => {}} />,
    );
    expect(screen.getByRole('button', { name: /lock/i })).toBeInTheDocument();
  });

  it('disables Lock button when status=draft', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{ ...mockReq, status: 'draft' }}
        projectId="p1" onClose={() => {}}
      />,
    );
    const btn = screen.getByRole('button', { name: /lock/i });
    expect(btn).toBeDisabled();
  });

  it('disables title input when isLocked=true', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{ ...mockReq, status: 'accepted', lockedAt: '2026-04-16', isLocked: true }}
        projectId="p1" onClose={() => {}}
      />,
    );
    const title = screen.getByDisplayValue('Test');
    expect(title).toBeDisabled();
  });

  it('shows Archive button on locked requirement', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{ ...mockReq, status: 'accepted', lockedAt: '2026-04-16', isLocked: true }}
        projectId="p1" onClose={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: /archive/i })).toBeInTheDocument();
  });

  it('shows Unlock button on individually locked req (no milestone)', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{ ...mockReq, status: 'accepted', lockedAt: '2026-04-16', isLocked: true }}
        projectId="p1" onClose={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: /unlock/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 8.3: Run — verify fail**

Run: `pnpm --filter @megaproduct/web test`
Expected: FAIL — component doesn't yet render Lock/Unlock/Archive buttons or respect isLocked.

- [ ] **Step 8.4: Update RequirementDetail component**

Read current `apps/web/src/components/RequirementDetail.tsx` to understand structure.

Key changes (apply to existing JSX):

1. Import lock API:
```typescript
import { lockRequirement, unlockRequirement } from '../lib/api';
import { LOCK_GATE_ALLOWED } from '@megaproduct/shared';
```

2. Add mutation hooks near other mutations:
```typescript
const lockMutation = useMutation({
  mutationFn: () => lockRequirement(projectId, requirement.id),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['requirement', requirement.id] }),
  onError: (err: any) => setLockError(err?.message ?? 'Lock failed'),
});

const unlockMutation = useMutation({
  mutationFn: () => unlockRequirement(projectId, requirement.id),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['requirement', requirement.id] }),
  onError: (err: any) => setLockError(err?.message ?? 'Unlock failed'),
});

const [lockError, setLockError] = useState<string | null>(null);
```

3. Compute `canLock` and `isIndividuallyLocked`:
```typescript
const canLock = LOCK_GATE_ALLOWED.includes(requirement.status as any);
const isIndividuallyLocked = requirement.lockedAt != null && !requirement.milestone?.locked;
const locked = requirement.isLocked;
```

4. Make inputs honor `disabled={locked}` on title input, description textarea, priority select, status select, tags editor, dependencies section.

5. Status select: hide `accepted` option (only reachable via lock):
```tsx
{REQUIREMENT_STATUSES.filter((s) => s !== 'accepted').map((s) => (
  <option key={s} value={s}>{STATUS_LABELS[s]}</option>
))}
```

6. Add button group near header:
```tsx
<div className="flex gap-2">
  {!locked && (
    <button
      onClick={() => lockMutation.mutate()}
      disabled={!canLock || lockMutation.isPending}
      title={canLock ? 'Lock scope — prevents edits' : 'Move to review first'}
      className="px-3 py-1 bg-green-600 text-white rounded disabled:opacity-40"
    >
      🔒 Lock
    </button>
  )}
  {isIndividuallyLocked && (
    <button
      onClick={() => unlockMutation.mutate()}
      className="px-3 py-1 bg-amber-600 text-white rounded"
    >
      🔓 Unlock
    </button>
  )}
  {locked && (
    <button
      onClick={() => updateMutation.mutate({ status: 'archived' })}
      className="px-3 py-1 bg-red-600 text-white rounded"
    >
      Archive
    </button>
  )}
</div>
```

7. Error banner at top when `lockError`:
```tsx
{lockError && (
  <div className="bg-red-50 border border-red-200 text-red-800 p-2 rounded mb-2">
    {lockError}
  </div>
)}
```

- [ ] **Step 8.5: Update MilestoneHeader for error handling**

Modify `apps/web/src/components/MilestoneHeader.tsx` — in the existing lock button click handler, wrap with try/catch on the mutation and show inline error with the unready ids or hardcap info from the response.

Read current file first, then update the onError of the lock mutation:
```typescript
onError: (err: any) => {
  const msg = err?.message ?? 'Lock failed';
  const detail = err?.details;
  let full = msg;
  if (err?.error === 'milestone_has_unready_requirements') {
    full += `\nMove ${detail.unreadyIds.length} requirement(s) to review/accepted/rejected first.`;
  }
  if (err?.error === 'hard_cap_exceeded') {
    full += `\nWould be ${detail.wouldBe} accepted, cap is ${detail.cap}.`;
  }
  setErrorBanner(full);
},
```

Add a simple banner state and render inline.

- [ ] **Step 8.6: Run tests — verify pass**

Run: `pnpm --filter @megaproduct/web test`
Expected: all tests PASS.

Run: `pnpm --filter @megaproduct/web lint`
Expected: PASS.

- [ ] **Step 8.7: Commit**

```bash
git add apps/web/src/components/RequirementDetail.tsx apps/web/src/components/RequirementDetail.test.tsx apps/web/src/components/MilestoneHeader.tsx apps/web/src/lib/api.ts
git commit -m "feat(web): lock UI on RequirementDetail + MilestoneHeader error banner

- Lock/Unlock buttons respect LOCK_GATE_ALLOWED
- Locked requirements: all inputs disabled except Archive button
- Status dropdown hides 'accepted' (only via lock)
- Error banner shows unlockHint for 409 responses
- MilestoneHeader surfaces pre-gate and hard-cap details

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

## Task 9: Full test + manual smoke

**Files:** No new files. Verification only.

- [ ] **Step 9.1: Run full test suite**

Run: `pnpm test`
Expected: all packages green. API integration tests, shared enum tests, web component tests all pass.

If any failures, fix inline before proceeding.

- [ ] **Step 9.2: Run lint across monorepo**

Run: `pnpm lint`
Expected: no typecheck errors.

- [ ] **Step 9.3: Reset and reseed dev DB**

Run:
```bash
pnpm --filter @megaproduct/api prisma migrate reset --force --skip-seed
pnpm --filter @megaproduct/api prisma migrate deploy
pnpm --filter @megaproduct/api db:seed
```
Expected: seed output shows 3 projects, 30+ requirements, v0 Foundation Fix locked.

- [ ] **Step 9.4: Start local stack**

Run (in background or another terminal):
```bash
set -a && source .env && set +a
pnpm dev
```

Open http://localhost:5173. Should auto-login as `demo@megaproduct.app`.

- [ ] **Step 9.5: Manual smoke checklist**

Go through each in the browser:

1. **[ ]** Dashboard shows 3 projects: megaProduct MVP, Todo App, E-commerce.
2. **[ ]** Open «megaProduct MVP» → see v0 Foundation Fix milestone marked locked with 🔒.
3. **[ ]** Click on any req inside v0 → title/description inputs disabled, Archive button visible.
4. **[ ]** Attempt PATCH via browser devtools (or Edit button if any remained): response 409 with `requirement_locked`.
5. **[ ]** In v1 CRUD milestone, find req in «review» status → click Lock button on req → status flips to accepted, req becomes locked.
6. **[ ]** Click Unlock → status flips back to review, editable.
7. **[ ]** In v2 Discovery, find a req in `active` → Lock button disabled (hover shows «Move to review first»).
8. **[ ]** Navigate to milestone v1 → try «Lock Milestone» button with one draft req → error banner with unready count.
9. **[ ]** Move all v1 reqs to review → Lock Milestone → all become accepted, milestone locked.
10. **[ ]** Unlock v1 milestone → all reqs except individually-locked (if any) go back to review.
11. **[ ]** Export v0 (locked_only) → accepts + rejected requirements in the JSON/MD output.
12. **[ ]** Create guest link with `locked_only` scope → open in incognito → only shows v0 content including rejected ones.

If all 12 checks pass, mark task 9.5 done.

- [ ] **Step 9.6: Scan for legacy status strings**

Run:
```bash
grep -rn "'pending'\|'deferred'\|'in_review'\|'proposed_by_ai'\|'deprecated'\|'client_decision'\|'disputed'" apps/ packages/shared/ --include="*.ts" --include="*.tsx"
```
Expected: 0 matches (except inside the migration SQL UPDATE statements).

If matches found, either replace with canonical values or delete the dead code.

- [ ] **Step 9.7: Final commit if any smoke fixes**

```bash
git add -A
git commit -m "chore: foundation fix smoke fixes + legacy status cleanup

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

(Skip if nothing to commit.)

- [ ] **Step 9.8: Tag the checkpoint**

```bash
git tag -a "foundation-fix-complete" -m "Sub-project 1 of 4: Foundation Fix complete"
```

---

## Success Criteria (from spec)

- [x] Task 1–9 complete with green tests throughout.
- [ ] `pnpm test` all green across monorepo.
- [ ] Manual smoke 1–12 all pass.
- [ ] `pnpm db:push --force-reset && pnpm db:seed` → 3 projects, 30+ reqs, v0 locked with 7 accepted.
- [ ] Guest link `locked_only` shows correct data.
- [ ] Export `locked_only` contains accepted + rejected.
- [ ] 0 legacy status strings in `apps/` or `packages/shared/` (except migration UPDATE lines).
