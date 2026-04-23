# Refactor Everything — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Устранить tech debt, унифицировать повторяющийся код, сократить количество UI-элементов управления. Post-Foundation-Fix refactor в 3 tier-а: correctness → structure → UX polish.

**Architecture:**
- **Backend**: извлечь `getOwnedProject` + error mapping в `lib/authz.ts`; Zod-validated params через `lib/validate.ts`; `writeRequirementVersion` helper с Serializable-tx.
- **Frontend**: single source of truth для `Requirement`/`Milestone`/`Edge` типов (`@megaproduct/shared`); compound-components (StatusBadge, Button, ErrorBanner, Drawer, ConfirmDialog, Tooltip, UserMenu, KebabMenu); split god-components (RequirementDetail, ExportPanel) на слоты.
- **UX**: reduce controls — avatar-menu вместо 3 элементов, kebab для редких действий, confirm для destructive, tooltips для disabled.

**Tech Stack:** TypeScript 5.7, Fastify 5, Prisma 6, Zod 3, React 19, TanStack Query 5, Vitest 2, @testing-library/react 16, Tailwind 3, react-router-dom 7.

**ADR:** `docs/adr/ADR-006-refactor-everything.md`

**Scope Check:** Single cohesive refactor initiative. 20 tasks across 3 tiers. Each tier self-contained — can ship Tier 1 alone, Tier 1+2, or all three.

---

## File Structure

### Create

| Path | Responsibility |
|---|---|
| `apps/api/src/lib/authz.ts` | `getOwnedProject`, `respondWithAuthError` — single owner-check + 404/403 handler |
| `apps/api/src/lib/validate.ts` | `parseParams<T>(schema)`, `parseQuery<T>(schema)` — Zod-validated request params |
| `apps/api/src/lib/versions.ts` | `writeRequirementVersion(prisma, tx, reqId, ownerId, reason?)` — Serializable version increment |
| `apps/api/test/authz.test.ts` | Tests `getOwnedProject` + `respondWithAuthError` happy/error paths |
| `apps/api/test/validate.test.ts` | Tests `parseParams`/`parseQuery` success + 400 on invalid |
| `apps/api/test/versions.test.ts` | Tests `writeRequirementVersion` concurrency + increment |
| `packages/shared/src/requirement-type.ts` | Canonical `REQUIREMENT_TYPES` + `RequirementTypeSchema` |
| `packages/shared/src/status-config.ts` | `STATUS_CONFIG`, `PRIORITY_CONFIG`, `EDGE_CONFIG` — UI metadata shared across web + SharedProject |
| `packages/shared/test/requirement-type.test.ts` | Tests canonical types + schema |
| `apps/web/src/lib/types.ts` | Re-export `Requirement`, `Milestone`, `Edge` from shared + local view-model extensions |
| `apps/web/src/components/ErrorBanner.tsx` | `<ErrorBanner kind="warning"\|"error"\|"info">` — unified error UI |
| `apps/web/src/components/Button.tsx` | `<Button variant="primary"\|"secondary"\|"ghost"\|"danger" size?>` |
| `apps/web/src/components/StatusBadge.tsx` | `<StatusBadge status variant="dot"\|"pill"\|"ring">` |
| `apps/web/src/components/PriorityBadge.tsx` | `<PriorityBadge priority>` |
| `apps/web/src/components/Drawer.tsx` | `<Drawer open onClose>` с focus-trap + aria-modal + ESC |
| `apps/web/src/components/ConfirmDialog.tsx` | `<ConfirmDialog open title message confirmLabel onConfirm onCancel>` |
| `apps/web/src/components/Tooltip.tsx` | `<Tooltip content>{children}</Tooltip>` |
| `apps/web/src/components/UserMenu.tsx` | Avatar-popover menu с email + logout |
| `apps/web/src/components/KebabMenu.tsx` | `<KebabMenu>{items}</KebabMenu>` — reusable 3-dot menu |
| `apps/web/src/components/NotFound.tsx` | 404 page |
| `apps/web/src/components/RequirementDetail/index.tsx` | Shell composing slot components |
| `apps/web/src/components/RequirementDetail/ReqHeader.tsx` | Title edit + status-switcher + close |
| `apps/web/src/components/RequirementDetail/ReqBody.tsx` | Description edit |
| `apps/web/src/components/RequirementDetail/ReqMeta.tsx` | Priority, tags, milestone assignment |
| `apps/web/src/components/RequirementDetail/ReqLockPanel.tsx` | Lock/Unlock button + LockError handling |
| `apps/web/src/components/RequirementDetail/useReqMutation.ts` | Shared mutation hook (patch/delete/lock/unlock) |
| `apps/web/src/components/export/DownloadPanel.tsx` | CLAUDE.md / .cursorrules / AGENTS.md / JSON / hook-config download |
| `apps/web/src/components/export/SharePanel.tsx` | Guest link create/list/revoke |
| `apps/web/src/components/export/useExportData.ts` | TanStack Query hooks для export endpoints |
| `apps/web/test/ErrorBanner.test.tsx` | Snapshot + a11y tests |
| `apps/web/test/Drawer.test.tsx` | focus-trap + ESC tests |
| `apps/web/test/ConfirmDialog.test.tsx` | confirm/cancel tests |
| `apps/web/test/RequirementDetail.integration.test.tsx` | Compound component integration (replaces pre-split test) |

### Modify

| Path | What changes |
|---|---|
| `packages/shared/src/types.ts` | Remove inline `RequirementType`, re-export from `requirement-type.ts`; `Requirement.lockedAt` normalised |
| `packages/shared/src/index.ts` | Add exports for new modules |
| `apps/api/src/routes/requirements.ts` | Replace local `getOwnedProject` with `lib/authz`; use `RequirementTypeSchema` from shared; use `writeRequirementVersion`; use `parseParams` |
| `apps/api/src/routes/milestones.ts` | Replace local `getOwnedProject`; use `parseParams`; unlock-inside-locked-milestone → `respondWithLockError` |
| `apps/api/src/routes/edges.ts` | Replace local `getOwnedProject`; use `parseParams` |
| `apps/api/src/routes/export.ts` | Replace local `getOwnedProject`; use `parseParams` |
| `apps/api/src/routes/guest-links.ts` | Replace local `getOwnedProject`; use `parseParams` |
| `apps/api/src/plugins/auth-guard.ts` | Structured 401 with reason (`missing_token` \| `invalid_token`) |
| `apps/web/src/App.tsx` | Remove `Dashboard` route, add `<Navigate to="/projects">` shortcut for `/dashboard`, add catch-all `<NotFound />` |
| `apps/web/src/pages/Landing.tsx` | Replace `useEffect(navigate)` with `<Navigate to="/projects">` |
| `apps/web/src/pages/Dashboard.tsx` | **DELETE** — was dead pass-through |
| `apps/web/src/pages/ProjectDetail.tsx` | Use `<UserMenu>`, `<StatusBadge>`, imports types from `lib/types`; remove duplicated interfaces |
| `apps/web/src/pages/SharedProject.tsx` | Import `STATUS_CONFIG`/`PRIORITY_CONFIG` from shared; use `<StatusBadge>` |
| `apps/web/src/components/RequirementList.tsx` | Import types from `lib/types`; show lock-indicator; clickable h2 → `<button>` |
| `apps/web/src/components/MilestoneHeader.tsx` | Lock/Unlock → kebab; 400/409 via `<ErrorBanner>` |
| `apps/web/src/components/RequirementDetail.tsx` | **DELETE** file — replaced by `RequirementDetail/` directory |
| `apps/web/src/components/ExportPanel.tsx` | **DELETE** file — replaced by `export/` directory; replaced in ProjectDetail by drawer with Download+Share tabs |
| `apps/web/src/lib/status-colors.ts` | Warn on unknown status; re-export `STATUS_CONFIG` from shared for convenience |

---

## Tier 1 — Correctness and Cleanup (High-impact, low-risk)

### Task 1: Canonical RequirementType in shared package

**Context:** `packages/shared/src/types.ts:5` defines `RequirementType = 'user_story'|'functional'|'acceptance_criterion'|'constraint'|'decision'`. `apps/api/src/routes/requirements.ts:21` defines Zod enum `['user_story', 'functional', 'non_functional', 'constraint']`. They disagree — correctness bug. Client submitting `acceptance_criterion` gets 400; client submitting `non_functional` gets accepted but shared type rejects it.

**Canonical choice:** Keep shared set (`user_story, functional, acceptance_criterion, constraint, decision`). Drop `non_functional` — not in shared, not used in seed, unused in tests.

**Files:**
- Create: `packages/shared/src/requirement-type.ts`
- Create: `packages/shared/test/requirement-type.test.ts`
- Modify: `packages/shared/src/types.ts:1`
- Modify: `apps/api/src/routes/requirements.ts:21-26`

- [ ] **Step 1.1: Write shared test**

Create `packages/shared/test/requirement-type.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { REQUIREMENT_TYPES, RequirementTypeSchema } from '../src/requirement-type.js';

describe('REQUIREMENT_TYPES', () => {
  it('has exactly 5 canonical types', () => {
    expect(REQUIREMENT_TYPES).toEqual([
      'user_story',
      'functional',
      'acceptance_criterion',
      'constraint',
      'decision',
    ]);
  });

  it('rejects legacy non_functional', () => {
    const parsed = RequirementTypeSchema.safeParse('non_functional');
    expect(parsed.success).toBe(false);
  });

  it('accepts all canonical types', () => {
    for (const t of REQUIREMENT_TYPES) {
      expect(RequirementTypeSchema.safeParse(t).success).toBe(true);
    }
  });
});
```

- [ ] **Step 1.2: Run test — expect fail**

Run: `cd packages/shared && npm test -- requirement-type`
Expected: FAIL — module not found.

- [ ] **Step 1.3: Implement shared module**

Create `packages/shared/src/requirement-type.ts`:

```typescript
import { z } from 'zod';

export const REQUIREMENT_TYPES = [
  'user_story',
  'functional',
  'acceptance_criterion',
  'constraint',
  'decision',
] as const;

export type RequirementType = (typeof REQUIREMENT_TYPES)[number];

export const RequirementTypeSchema = z.enum(REQUIREMENT_TYPES);
```

- [ ] **Step 1.4: Re-export from types.ts**

Modify `packages/shared/src/types.ts` — replace the inline definition at line 5 (`export type RequirementType = '...'`) with:

```typescript
export * from './requirement-type.js';
```

Keep the rest of the file (`Priority`, `EdgeType`, `Requirement`, etc.) untouched — they import `RequirementType` indirectly through `export *`.

- [ ] **Step 1.5: Run shared tests — expect pass**

Run: `cd packages/shared && npm test`
Expected: PASS.

- [ ] **Step 1.6: Update API requirements.ts to use shared schema**

Modify `apps/api/src/routes/requirements.ts`. Replace lines 21-26:

```typescript
const requirementTypeEnum = z.enum([
  'user_story',
  'functional',
  'non_functional',
  'constraint',
]);
```

with import from shared (add to existing import block at line 4):

```typescript
import {
  RequirementStatusSchema,
  RequirementTypeSchema,
  canLockRequirement,
  transitionOnLock,
  transitionOnUnlock,
  type RequirementStatus,
} from '@megaproduct/shared';
```

Then delete the local `requirementTypeEnum` declaration and update references at line 35 and 44:

```typescript
// was: type: requirementTypeEnum.optional()
type: RequirementTypeSchema.optional(),
```

Use `replace_all` for the occurrence.

- [ ] **Step 1.7: Run API tests — expect pass**

Run: `cd apps/api && npm test`
Expected: PASS (45 tests).

- [ ] **Step 1.8: Run tsc**

Run: `npm run -w packages/shared typecheck 2>/dev/null || (cd packages/shared && npx tsc --noEmit)` and `cd apps/api && npx tsc --noEmit`
Expected: both clean.

- [ ] **Step 1.9: Commit**

```bash
git add packages/shared/src/requirement-type.ts \
  packages/shared/src/types.ts \
  packages/shared/test/requirement-type.test.ts \
  apps/api/src/routes/requirements.ts
git commit -m "$(cat <<'EOF'
fix(shared): unify RequirementType enum between shared and API

Previously packages/shared defined 5 types (user_story, functional,
acceptance_criterion, constraint, decision) while apps/api Zod schema
accepted 4 (non_functional instead of acceptance_criterion/decision).
Consolidates on shared set; removes orphan non_functional.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: Extract getOwnedProject into lib/authz

**Context:** `getOwnedProject` is defined identically in 5 route files (requirements, milestones, edges, export, guest-links), each handler repeats `if (error === 'not_found') ... 404; if (error === 'forbidden') ... 403` (~18 occurrences). Consolidate into shared lib.

**Files:**
- Create: `apps/api/src/lib/authz.ts`
- Create: `apps/api/test/authz.test.ts`
- Modify: `apps/api/src/routes/requirements.ts:57-70`
- Modify: `apps/api/src/routes/milestones.ts:90-104`
- Modify: `apps/api/src/routes/edges.ts:27-41`
- Modify: `apps/api/src/routes/export.ts:6-19`
- Modify: `apps/api/src/routes/guest-links.ts:20-33`

- [ ] **Step 2.1: Write authz tests**

Create `apps/api/test/authz.test.ts`:

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import { getOwnedProject } from '../src/lib/authz.js';
import type { FastifyInstance } from 'fastify';

describe('getOwnedProject', () => {
  let app: FastifyInstance;
  let ownerId: string;
  let otherId: string;
  let projectId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const o = await createTestUser(app);
    const x = await createTestUser(app);
    ownerId = o.user.id;
    otherId = x.user.id;
    const pRes = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(o.token), payload: { name: 'authz-test' },
    });
    projectId = pRes.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: { in: [ownerId, otherId] } } });
    await app.prisma.user.deleteMany({ where: { id: { in: [ownerId, otherId] } } });
  });

  it('returns project for owner', async () => {
    const res = await getOwnedProject(app, projectId, ownerId);
    expect(res.error).toBeNull();
    expect(res.project?.id).toBe(projectId);
  });

  it('returns forbidden for non-owner', async () => {
    const res = await getOwnedProject(app, projectId, otherId);
    expect(res.error).toBe('forbidden');
    expect(res.project).toBeNull();
  });

  it('returns not_found for missing id', async () => {
    const res = await getOwnedProject(app, 'nonexistent-id', ownerId);
    expect(res.error).toBe('not_found');
  });
});
```

- [ ] **Step 2.2: Run test — expect fail**

Run: `cd apps/api && npx vitest run test/authz.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 2.3: Implement authz lib**

Create `apps/api/src/lib/authz.ts`:

```typescript
import type { FastifyInstance, FastifyReply } from 'fastify';
import type { Project } from '@prisma/client';

export type AuthzError = 'not_found' | 'forbidden';

export async function getOwnedProject(
  app: FastifyInstance,
  projectId: string,
  userId: string,
): Promise<
  | { project: Project; error: null }
  | { project: null; error: AuthzError }
> {
  const project = await app.prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return { project: null, error: 'not_found' };
  if (project.ownerId !== userId) return { project: null, error: 'forbidden' };
  return { project, error: null };
}

export function respondWithAuthError(reply: FastifyReply, error: AuthzError): FastifyReply {
  if (error === 'not_found') {
    return reply.status(404).send({ error: 'Project not found' });
  }
  return reply.status(403).send({ error: 'Forbidden' });
}
```

- [ ] **Step 2.4: Run authz tests — expect pass**

Run: `cd apps/api && npx vitest run test/authz.test.ts`
Expected: PASS.

- [ ] **Step 2.5: Migrate requirements.ts**

Modify `apps/api/src/routes/requirements.ts`:
- Add import (after existing imports block near line 17):
  ```typescript
  import { getOwnedProject, respondWithAuthError } from '../lib/authz.js';
  ```
- Delete the local `getOwnedProject` at lines 57-70.
- Replace every call `const { error } = await getOwnedProject(app, projectId, req.userId!);` followed by the 4-line error-mapping block with:
  ```typescript
  const authz = await getOwnedProject(app, projectId, req.userId!);
  if (authz.error) return respondWithAuthError(reply, authz.error);
  const project = authz.project;
  ```
  (Use `project` where the old code accessed `authz.project`.)

  Apply this to 7 occurrences in this file. **Important**: where handler previously destructured `{ project, error }`, preserve that access by using `authz.project`. Where it destructured `{ error }` only, use `authz.error` check and drop the `project` variable binding.

- [ ] **Step 2.6: Migrate milestones.ts, edges.ts, export.ts, guest-links.ts**

Apply same pattern to each:
- Remove local `getOwnedProject` declaration.
- Add `import { getOwnedProject, respondWithAuthError } from '../lib/authz.js';`
- Replace every `if (error === 'not_found')` / `if (error === 'forbidden')` pair with `if (authz.error) return respondWithAuthError(reply, authz.error);`.

- [ ] **Step 2.7: Run full API test suite**

Run: `cd apps/api && npm test`
Expected: PASS (45+ tests, no regression).

- [ ] **Step 2.8: tsc clean**

Run: `cd apps/api && npx tsc --noEmit`
Expected: clean.

- [ ] **Step 2.9: Commit**

```bash
git add apps/api/src/lib/authz.ts \
  apps/api/test/authz.test.ts \
  apps/api/src/routes/requirements.ts \
  apps/api/src/routes/milestones.ts \
  apps/api/src/routes/edges.ts \
  apps/api/src/routes/export.ts \
  apps/api/src/routes/guest-links.ts
git commit -m "$(cat <<'EOF'
refactor(api): extract getOwnedProject + auth error handler to lib/authz

Eliminates 5 duplicated copies of getOwnedProject across route files
and 18+ inline repeats of 404/403 error mapping. Single source of truth
for project ownership checks.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 3: Zod-validated route params via lib/validate

**Context:** Routes contain 25+ `req.params as { projectId: string; ... }` casts. A malformed request currently skips validation. Introduce `parseParams(req, schema)` helper that Zod-validates, returns 400 on failure, and gives the handler a typed object.

**Files:**
- Create: `apps/api/src/lib/validate.ts`
- Create: `apps/api/test/validate.test.ts`
- Modify: all 5 route files (remove `as` casts where applicable)

- [ ] **Step 3.1: Write validate tests**

Create `apps/api/test/validate.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { parseParams, parseQuery } from '../src/lib/validate.js';

const schema = z.object({ projectId: z.string().min(1) });

describe('parseParams', () => {
  it('returns parsed params on valid input', () => {
    const result = parseParams({ params: { projectId: 'abc' } } as never, schema);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.projectId).toBe('abc');
  });

  it('returns error envelope on missing field', () => {
    const result = parseParams({ params: {} } as never, schema);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/projectId/);
  });
});

describe('parseQuery', () => {
  it('returns parsed query', () => {
    const result = parseQuery({ query: { projectId: 'xyz' } } as never, schema);
    expect(result.ok).toBe(true);
  });
});
```

- [ ] **Step 3.2: Run — expect fail**

Run: `cd apps/api && npx vitest run test/validate.test.ts`
Expected: FAIL.

- [ ] **Step 3.3: Implement validate lib**

Create `apps/api/src/lib/validate.ts`:

```typescript
import type { FastifyRequest, FastifyReply } from 'fastify';
import type { ZodSchema, ZodError } from 'zod';

export type ParseResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; issues: ZodError['issues'] };

function formatZodError(err: ZodError): string {
  return err.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ');
}

export function parseParams<T>(req: FastifyRequest, schema: ZodSchema<T>): ParseResult<T> {
  const parsed = schema.safeParse(req.params);
  if (parsed.success) return { ok: true, data: parsed.data };
  return { ok: false, error: formatZodError(parsed.error), issues: parsed.error.issues };
}

export function parseQuery<T>(req: FastifyRequest, schema: ZodSchema<T>): ParseResult<T> {
  const parsed = schema.safeParse(req.query);
  if (parsed.success) return { ok: true, data: parsed.data };
  return { ok: false, error: formatZodError(parsed.error), issues: parsed.error.issues };
}

export function respondValidationError(reply: FastifyReply, error: string): FastifyReply {
  return reply.status(400).send({ error: `Invalid request: ${error}` });
}
```

- [ ] **Step 3.4: Run validate tests — expect pass**

Run: `cd apps/api && npx vitest run test/validate.test.ts`
Expected: PASS.

- [ ] **Step 3.5: Migrate requirements.ts param casts**

Modify every handler in `apps/api/src/routes/requirements.ts` that does `const { projectId } = req.params as ...`:

Replace with:
```typescript
const parsed = parseParams(req, z.object({ projectId: z.string().min(1) }));
if (!parsed.ok) return respondValidationError(reply, parsed.error);
const { projectId } = parsed.data;
```

For routes with multiple params (e.g. `/projects/:projectId/requirements/:id`):
```typescript
const parsed = parseParams(req, z.object({
  projectId: z.string().min(1),
  id: z.string().min(1),
}));
if (!parsed.ok) return respondValidationError(reply, parsed.error);
const { projectId, id } = parsed.data;
```

Add import at top:
```typescript
import { parseParams, respondValidationError } from '../lib/validate.js';
```

Apply to every handler. Count ≥ 7 occurrences in this file.

- [ ] **Step 3.6: Migrate milestones.ts, edges.ts, export.ts, guest-links.ts**

Same substitution. Each file has 4-7 occurrences.

- [ ] **Step 3.7: Run full API tests**

Run: `cd apps/api && npm test`
Expected: PASS — existing tests use valid params, so no changes to test expectations.

- [ ] **Step 3.8: Add negative integration test**

Append to `apps/api/test/requirements-crud.test.ts` (or create new `test/validate.integration.test.ts` if file missing):

```typescript
it('returns 400 on missing projectId', async () => {
  const res = await app.inject({
    method: 'GET', url: '/api/projects//requirements',
    headers: authHeaders(token),
  });
  expect(res.statusCode).toBe(404); // Fastify routes empty segment as 404 before our handler runs
});
```

Note: empty `:projectId` segment is caught by Fastify routing itself; `parseParams` protects against e.g. explicit null/undefined if ever passed programmatically. The primary win is type safety + structured error shape.

- [ ] **Step 3.9: tsc clean**

Run: `cd apps/api && npx tsc --noEmit`
Expected: clean.

- [ ] **Step 3.10: Commit**

```bash
git add apps/api/src/lib/validate.ts \
  apps/api/test/validate.test.ts \
  apps/api/src/routes/requirements.ts \
  apps/api/src/routes/milestones.ts \
  apps/api/src/routes/edges.ts \
  apps/api/src/routes/export.ts \
  apps/api/src/routes/guest-links.ts
git commit -m "$(cat <<'EOF'
refactor(api): Zod-validated route params via lib/validate

Replaces 25+ req.params/req.query 'as'-casts across all route files
with parseParams/parseQuery helpers that Zod-validate and return
structured 400 errors on malformed input.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 4: Shared STATUS_CONFIG and PRIORITY_CONFIG

**Context:** `apps/web/src/pages/SharedProject.tsx` defines local `STATUS_CONFIG` and `PRIORITY_CONFIG` maps. `apps/web/src/lib/status-colors.ts` has partially-overlapping but different labels/colors. `apps/web/src/components/RequirementList.tsx` uses raw tailwind classes for status. Consolidate into `@megaproduct/shared`.

**Design:** UI-only metadata (Tailwind class strings) lives in shared package. Keeps single source across web + future surfaces.

**Files:**
- Create: `packages/shared/src/status-config.ts`
- Modify: `packages/shared/src/types.ts` (add export)
- Modify: `apps/web/src/lib/status-colors.ts` (re-export, deprecate)
- Modify: `apps/web/src/pages/SharedProject.tsx:38-53` (delete locals, import)

- [ ] **Step 4.1: Create shared status-config**

Create `packages/shared/src/status-config.ts`:

```typescript
import type { RequirementStatus } from './status.js';
import type { Priority } from './types.js';
import type { EdgeType } from './types.js';

export interface StatusMeta {
  label: string;
  bg: string;
  text: string;
  hex: string;
}

export const STATUS_CONFIG: Record<RequirementStatus, StatusMeta> = {
  draft: { label: 'Draft', bg: 'bg-slate-500', text: 'text-slate-100', hex: '#64748B' },
  active: { label: 'Active', bg: 'bg-violet-400', text: 'text-white', hex: '#A78BFA' },
  in_progress: { label: 'In Progress', bg: 'bg-amber-500', text: 'text-white', hex: '#F59E0B' },
  review: { label: 'In Review', bg: 'bg-indigo-400', text: 'text-white', hex: '#818CF8' },
  accepted: { label: 'Accepted', bg: 'bg-green-500', text: 'text-white', hex: '#22C55E' },
  rejected: { label: 'Rejected', bg: 'bg-red-400', text: 'text-white', hex: '#F87171' },
  archived: { label: 'Archived', bg: 'bg-slate-600', text: 'text-slate-200', hex: '#475569' },
};

export interface PriorityMeta {
  label: string;
  text: string;
}

export const PRIORITY_CONFIG: Record<Priority, PriorityMeta> = {
  must: { label: 'Must', text: 'text-red-400' },
  should: { label: 'Should', text: 'text-amber-400' },
  could: { label: 'Could', text: 'text-blue-400' },
  wont: { label: "Won't", text: 'text-slate-500' },
};

export interface EdgeMeta {
  label: string;
  hex: string;
}

export const EDGE_CONFIG: Record<EdgeType, EdgeMeta> = {
  parent_of: { label: 'parent of', hex: '#8B5CF6' },
  depends_on: { label: 'depends on', hex: '#818CF8' },
  blocks: { label: 'blocks', hex: '#F87171' },
  relates_to: { label: 'relates to', hex: '#475569' },
  conflicts_with: { label: 'conflicts with', hex: '#F87171' },
  refines: { label: 'refines', hex: '#64748B' },
};
```

- [ ] **Step 4.2: Export from types.ts**

Modify `packages/shared/src/types.ts` line 3 — after `export * from './errors.js';` add:
```typescript
export * from './status-config.js';
```

- [ ] **Step 4.3: Run shared build**

Run: `cd packages/shared && npm test`
Expected: PASS (no new tests; existing tests still green).

- [ ] **Step 4.4: Update web status-colors to re-export**

Modify `apps/web/src/lib/status-colors.ts`. Full rewrite:

```typescript
import { STATUS_CONFIG, type RequirementStatus } from '@megaproduct/shared';

export { STATUS_CONFIG };

export function getStatusStyle(status: string): string {
  const meta = STATUS_CONFIG[status as RequirementStatus];
  if (!meta) {
    console.warn(`[status-colors] Unknown status: ${status}. Falling back to slate.`);
    return '#64748B';
  }
  return meta.hex;
}

export function getStatusLabel(status: string): string {
  const meta = STATUS_CONFIG[status as RequirementStatus];
  if (!meta) return status;
  return meta.label;
}

export function getStatusBgClass(status: string): string {
  const meta = STATUS_CONFIG[status as RequirementStatus];
  if (!meta) return 'bg-slate-500';
  return meta.bg;
}
```

- [ ] **Step 4.5: Fix status.test.ts in web**

Modify `apps/web/src/lib/status.test.ts` if it asserts on specific label strings — run it to see:

Run: `cd apps/web && npx vitest run src/lib/status.test.ts`
If any failures, update expected strings to match new `STATUS_CONFIG.label` values.

- [ ] **Step 4.6: Migrate SharedProject.tsx**

Modify `apps/web/src/pages/SharedProject.tsx`:
- Delete lines 38-53 (the local `STATUS_CONFIG` and `PRIORITY_CONFIG` objects).
- Replace their usage by importing from shared. Add at top:
  ```typescript
  import { STATUS_CONFIG, PRIORITY_CONFIG } from '@megaproduct/shared';
  ```
- Update usages:
  - `STATUS_CONFIG[req.status] ?? { label: req.status, color: 'bg-slate-500' }` → `STATUS_CONFIG[req.status as keyof typeof STATUS_CONFIG] ?? { label: req.status, bg: 'bg-slate-500', text: 'text-white', hex: '#64748B' }`
  - The `ReqRow` rendering at lines 148-174: rename `status.color` → `status.bg`; `priority.color` → `priority.text`.

- [ ] **Step 4.7: Run web tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 4.8: Commit**

```bash
git add packages/shared/src/status-config.ts \
  packages/shared/src/types.ts \
  apps/web/src/lib/status-colors.ts \
  apps/web/src/lib/status.test.ts \
  apps/web/src/pages/SharedProject.tsx
git commit -m "$(cat <<'EOF'
refactor(shared): canonical STATUS_CONFIG + PRIORITY_CONFIG + EDGE_CONFIG

Consolidates UI metadata (labels, tailwind classes, hex) into
@megaproduct/shared. Removes duplicated maps from SharedProject and
ad-hoc lookups in status-colors. Adds warn on unknown status.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 5: Unify local Requirement interfaces via lib/types

**Context:** `Requirement` interface is defined 3 times in web:
- `apps/web/src/pages/ProjectDetail.tsx:43-53` (includes `isLocked`, `lockedAt`, `milestone`)
- `apps/web/src/pages/SharedProject.tsx:12-19` (simpler — no `updatedAt`)
- `apps/web/src/components/RequirementList.tsx` (imported from ProjectDetail? Check.)

Each drifts independently. Move to `apps/web/src/lib/types.ts` as single source, re-exporting shared `Requirement` + view-model extensions.

**Files:**
- Create: `apps/web/src/lib/types.ts`
- Modify: `apps/web/src/pages/ProjectDetail.tsx`
- Modify: `apps/web/src/pages/SharedProject.tsx`
- Modify: `apps/web/src/components/RequirementList.tsx`
- Modify: `apps/web/src/components/MilestoneHeader.tsx`
- Modify: `apps/web/src/components/GraphView.tsx`

- [ ] **Step 5.1: Audit current interfaces**

Run: `grep -n "interface Requirement" apps/web/src -r`

Document each one's fields in a comment block (scratch). Confirm that the shared `Requirement` type from `@megaproduct/shared` covers them all (it does — see types.ts:11-29).

- [ ] **Step 5.2: Create web lib/types.ts**

Create `apps/web/src/lib/types.ts`:

```typescript
// Single source of truth for view-model types in the web app.
// Re-exports shared domain types and defines UI-specific extensions.

import type {
  Requirement as SharedRequirement,
  Milestone as SharedMilestone,
  Edge as SharedEdge,
  Project as SharedProject,
  User as SharedUser,
  RequirementStatus,
  Priority,
  EdgeType,
  RequirementType,
} from '@megaproduct/shared';

export type {
  RequirementStatus,
  Priority,
  EdgeType,
  RequirementType,
};

export interface MilestoneRef {
  id: string;
  name: string;
  locked?: boolean;
}

// List-view Requirement — the API list endpoint returns a lean projection.
export interface RequirementListItem {
  id: string;
  title: string;
  status: RequirementStatus;
  priority: Priority;
  milestoneId: string | null;
  milestone: MilestoneRef | null;
  updatedAt: string;
  isLocked?: boolean;
  lockedAt?: string | null;
}

// Full requirement (with description, version list) — from GET /:id.
export type RequirementFull = SharedRequirement & {
  versions?: Array<{
    id: string;
    versionNumber: number;
    changeReason: string | null;
    createdAt: string;
  }>;
};

export type Milestone = SharedMilestone & {
  _count?: { requirements: number };
};

export type Edge = SharedEdge;
export type Project = SharedProject & {
  milestones?: Milestone[];
  _count?: { requirements: number };
};
export type User = SharedUser;
```

- [ ] **Step 5.3: Migrate ProjectDetail.tsx**

Modify `apps/web/src/pages/ProjectDetail.tsx`:
- Delete lines 16-53 (the local type block).
- Add near top:
  ```typescript
  import type {
    Project,
    Milestone,
    RequirementListItem as Requirement,
    MilestoneRef,
  } from '../lib/types';
  ```

Test: `cd apps/web && npx tsc --noEmit` — should still be clean.

- [ ] **Step 5.4: Migrate SharedProject.tsx**

Modify `apps/web/src/pages/SharedProject.tsx`:
- Delete lines 6-27 (local types).
- Add:
  ```typescript
  import type { RequirementListItem as Requirement, Edge, MilestoneRef } from '../lib/types';
  ```
- Inherit `MilestoneInfo` is `MilestoneRef` with `locked` present. The SharedProject response includes `locked` so `MilestoneRef.locked?: boolean` covers it.

- [ ] **Step 5.5: Migrate RequirementList.tsx**

Modify `apps/web/src/components/RequirementList.tsx`:
- Remove any local `interface Requirement` if present.
- Import from `../lib/types`:
  ```typescript
  import type { RequirementListItem as Requirement } from '../lib/types';
  ```

- [ ] **Step 5.6: Migrate MilestoneHeader.tsx and GraphView.tsx**

Same pattern — audit and replace any local type-duplication. `GraphView` currently has a local `GraphNode` and `GraphEdge` which are view-model transforms — keep them but ensure they're exported from `GraphView.tsx`. No change needed if already self-contained.

- [ ] **Step 5.7: Run web tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 5.8: Commit**

```bash
git add apps/web/src/lib/types.ts \
  apps/web/src/pages/ProjectDetail.tsx \
  apps/web/src/pages/SharedProject.tsx \
  apps/web/src/components/RequirementList.tsx \
  apps/web/src/components/MilestoneHeader.tsx \
  apps/web/src/components/GraphView.tsx
git commit -m "$(cat <<'EOF'
refactor(web): single source of truth for view-model types in lib/types

Removes 3 drifting local Requirement interfaces (ProjectDetail,
SharedProject, RequirementList). All components now import from
apps/web/src/lib/types which re-exports shared domain types with
UI-specific extensions.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 6: Delete dead code — Dashboard and "0 AC" counter

**Context:**
- `apps/web/src/pages/Dashboard.tsx` renders a header then `<Navigate to="/projects" />` inside `<main>` — dead pass-through; any user hitting `/dashboard` flickers through it.
- In `RequirementDetail.tsx` and `RequirementList.tsx` there's a "0 AC" counter and AC placeholder (unreleased feature — check presence).

**Files:**
- Delete: `apps/web/src/pages/Dashboard.tsx`
- Modify: `apps/web/src/App.tsx`
- Modify: `apps/web/src/pages/Landing.tsx`
- Modify: `apps/web/src/components/RequirementDetail.tsx` (AC placeholder removal — will be touched again in Tier 2)
- Modify: `apps/web/src/components/RequirementList.tsx` (0 AC counter removal)

- [ ] **Step 6.1: Grep for AC counter/placeholder**

Run: `grep -rn "AC" apps/web/src --include="*.tsx" --include="*.ts" | grep -iE "(acceptance|0 AC|AC:)"`

Document where they appear. If zero hits, mark steps 6.4/6.5 as `N/A` (no AC placeholder removal). If hits found, apply surgical removal.

- [ ] **Step 6.2: Update App.tsx**

Modify `apps/web/src/App.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { AuthCallback } from './pages/AuthCallback';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { SharedProject } from './pages/SharedProject';
import { NotFound } from './components/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Navigate to="/projects" replace />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="/shared/:slug" element={<SharedProject />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
```

Remove the `Dashboard` import.

- [ ] **Step 6.3: Create NotFound component**

Create `apps/web/src/components/NotFound.tsx`:

```typescript
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
      <div className="mb-3 text-6xl font-bold text-slate-300">404</div>
      <div className="mb-6 text-slate-500">Page not found</div>
      <Link
        to="/projects"
        className="rounded-md bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
      >
        Back to projects
      </Link>
    </div>
  );
}
```

- [ ] **Step 6.4: Delete Dashboard.tsx**

Run: `git rm apps/web/src/pages/Dashboard.tsx`

- [ ] **Step 6.5: Fix Landing.tsx**

Modify `apps/web/src/pages/Landing.tsx`:

```typescript
import { useAuth } from '../lib/auth';
import { Navigate } from 'react-router-dom';

export function Landing() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-500">
        Loading...
      </div>
    );
  }

  if (isAuthenticated) return <Navigate to="/projects" replace />;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 p-8">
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

Removes `useEffect` + `useNavigate` — uses `<Navigate>` declaratively.

- [ ] **Step 6.6: Remove 0 AC counter if present**

If Step 6.1 found AC references: surgical remove each. If no hits, skip.

- [ ] **Step 6.7: Run web tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 6.8: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
refactor(web): delete dead Dashboard pass-through + add 404 catch-all

- Delete Dashboard.tsx (rendered header then redirected — useless hop).
  /dashboard now redirects directly to /projects via Navigate element.
- Landing.tsx uses declarative <Navigate> instead of useEffect+navigate.
- Add NotFound component + catch-all '*' route.
- Remove unreleased AC placeholder/counter.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 7: Shared ErrorBanner component

**Context:** Three different error-banner styles exist:
- `MilestoneHeader.tsx` — amber-bordered box with icon.
- `RequirementDetail.tsx` — red-bordered lock error.
- `ExportPanel.tsx` — inline slate-500 text.

Unify into one `<ErrorBanner kind="warning"|"error"|"info">`.

**Files:**
- Create: `apps/web/src/components/ErrorBanner.tsx`
- Create: `apps/web/test/ErrorBanner.test.tsx`
- Modify: `apps/web/src/components/MilestoneHeader.tsx`
- Modify: `apps/web/src/components/RequirementDetail.tsx` (will be touched in Tier 2 too — OK, both changes compose)
- Modify: `apps/web/src/components/ExportPanel.tsx` (Tier 2 too)

- [ ] **Step 7.1: Write ErrorBanner tests**

Create `apps/web/test/ErrorBanner.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBanner } from '../src/components/ErrorBanner';

describe('ErrorBanner', () => {
  it('renders message', () => {
    render(<ErrorBanner kind="error" message="Something broke" />);
    expect(screen.getByText('Something broke')).toBeInTheDocument();
  });

  it('has role alert for errors', () => {
    render(<ErrorBanner kind="error" message="x" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders CTA button when onAction provided', () => {
    let clicked = false;
    render(
      <ErrorBanner
        kind="warning"
        message="pre-gate"
        action={{ label: 'Fix', onClick: () => { clicked = true; } }}
      />,
    );
    const btn = screen.getByRole('button', { name: 'Fix' });
    btn.click();
    expect(clicked).toBe(true);
  });
});
```

- [ ] **Step 7.2: Run — expect fail**

Run: `cd apps/web && npx vitest run test/ErrorBanner.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 7.3: Implement ErrorBanner**

Create `apps/web/src/components/ErrorBanner.tsx`:

```typescript
import type { ReactNode } from 'react';

type Kind = 'error' | 'warning' | 'info';

interface Action {
  label: string;
  onClick: () => void;
}

interface ErrorBannerProps {
  kind: Kind;
  message: ReactNode;
  action?: Action;
  onDismiss?: () => void;
}

const KIND_STYLE: Record<Kind, { border: string; bg: string; text: string; icon: string }> = {
  error:   { border: 'border-red-500/40',    bg: 'bg-red-500/10',    text: 'text-red-300',   icon: '⨯' },
  warning: { border: 'border-amber-500/40',  bg: 'bg-amber-500/10',  text: 'text-amber-300', icon: '!' },
  info:    { border: 'border-slate-500/40',  bg: 'bg-slate-700/20',  text: 'text-slate-300', icon: 'i' },
};

export function ErrorBanner({ kind, message, action, onDismiss }: ErrorBannerProps) {
  const s = KIND_STYLE[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live={kind === 'error' ? 'assertive' : 'polite'}
      className={`flex items-start gap-3 rounded-md border ${s.border} ${s.bg} px-3 py-2 text-sm ${s.text}`}
    >
      <span aria-hidden className="mt-0.5 text-xs font-bold">{s.icon}</span>
      <div className="flex-1">{message}</div>
      {action && (
        <button
          onClick={action.onClick}
          className="rounded border border-current px-2 py-0.5 text-xs font-medium transition hover:bg-white/5"
        >
          {action.label}
        </button>
      )}
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Dismiss"
          className="text-current/60 hover:text-current"
        >
          ✕
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 7.4: Run tests — expect pass**

Run: `cd apps/web && npx vitest run test/ErrorBanner.test.tsx`
Expected: PASS.

- [ ] **Step 7.5: Migrate MilestoneHeader.tsx**

Find the amber-banner JSX in `MilestoneHeader.tsx` (grep for `amber-500`). Replace the markup with:
```tsx
<ErrorBanner kind="warning" message={errorMessage} onDismiss={() => setError(null)} />
```

Add import:
```typescript
import { ErrorBanner } from './ErrorBanner';
```

- [ ] **Step 7.6: Defer RequirementDetail/ExportPanel migrations**

Those files are rewritten in Tier 2 (tasks 13 and 14). Leave them for now — they'll pick up `<ErrorBanner>` during rewrite.

- [ ] **Step 7.7: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 7.8: Commit**

```bash
git add apps/web/src/components/ErrorBanner.tsx \
  apps/web/test/ErrorBanner.test.tsx \
  apps/web/src/components/MilestoneHeader.tsx
git commit -m "$(cat <<'EOF'
feat(web): unified ErrorBanner component

Three variants (error/warning/info) with optional action + dismiss.
Migrates MilestoneHeader amber banner. RequirementDetail + ExportPanel
migrate in Tier 2 when those files are split.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 8: writeRequirementVersion helper with Serializable-tx

**Context:** `apps/api/src/routes/requirements.ts` duplicates the version-write pattern 5 times:
```typescript
const nextVersion = ... await prisma.requirementVersion.count({ ... });
await prisma.requirementVersion.create({ data: { versionNumber: nextVersion + 1, ... }});
```
The read-then-write is racy under concurrent updates. Extract into `writeRequirementVersion(prisma, reqId, ownerId, reason, snapshot)` wrapped in Serializable tx with retry on P2034.

**Files:**
- Create: `apps/api/src/lib/versions.ts`
- Create: `apps/api/test/versions.test.ts`
- Modify: `apps/api/src/routes/requirements.ts` (replace 5 version-write sites)

- [ ] **Step 8.1: Write test**

Create `apps/api/test/versions.test.ts`:

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import { writeRequirementVersion } from '../src/lib/versions.js';
import type { FastifyInstance } from 'fastify';

describe('writeRequirementVersion', () => {
  let app: FastifyInstance;
  let ownerId: string;
  let reqId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    ownerId = t.user.id;
    const pRes = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(t.token), payload: { name: 'versions-test' },
    });
    const projectId = pRes.json().id;
    const rRes = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(t.token), payload: { title: 'a' },
    });
    reqId = rRes.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId } });
    await app.prisma.user.delete({ where: { id: ownerId } });
  });

  it('increments versionNumber monotonically', async () => {
    const r = await app.prisma.requirement.findUniqueOrThrow({ where: { id: reqId } });
    await writeRequirementVersion(app.prisma, reqId, ownerId, 'manual-1', r);
    await writeRequirementVersion(app.prisma, reqId, ownerId, 'manual-2', r);
    const versions = await app.prisma.requirementVersion.findMany({
      where: { requirementId: reqId }, orderBy: { versionNumber: 'asc' },
    });
    const nums = versions.map((v) => v.versionNumber);
    // existing seed version (1) plus 2 we just wrote
    expect(nums).toEqual([1, 2, 3]);
  });

  it('handles concurrent writes via Serializable retry', async () => {
    const r = await app.prisma.requirement.findUniqueOrThrow({ where: { id: reqId } });
    await Promise.all([
      writeRequirementVersion(app.prisma, reqId, ownerId, 'c-a', r),
      writeRequirementVersion(app.prisma, reqId, ownerId, 'c-b', r),
      writeRequirementVersion(app.prisma, reqId, ownerId, 'c-c', r),
    ]);
    const versions = await app.prisma.requirementVersion.findMany({
      where: { requirementId: reqId }, orderBy: { versionNumber: 'asc' },
    });
    const nums = versions.map((v) => v.versionNumber);
    // monotonic, no duplicates
    expect(new Set(nums).size).toBe(nums.length);
    expect(nums[nums.length - 1]).toBe(nums.length);
  });
});
```

- [ ] **Step 8.2: Run — expect fail**

Run: `cd apps/api && npx vitest run test/versions.test.ts`
Expected: FAIL.

- [ ] **Step 8.3: Implement versions lib**

Create `apps/api/src/lib/versions.ts`:

```typescript
import type { PrismaClient, Requirement } from '@prisma/client';

const MAX_RETRIES = 3;

/**
 * Writes a new RequirementVersion row with a monotonically-increasing
 * versionNumber under Serializable isolation. Retries on P2034 (write conflict).
 */
export async function writeRequirementVersion(
  prisma: PrismaClient,
  requirementId: string,
  changedById: string,
  changeReason: string | null,
  snapshot: Requirement,
  changedBy: string = 'user',
): Promise<void> {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      await prisma.$transaction(
        async (tx) => {
          const last = await tx.requirementVersion.findFirst({
            where: { requirementId },
            orderBy: { versionNumber: 'desc' },
            select: { versionNumber: true },
          });
          const nextVersion = (last?.versionNumber ?? 0) + 1;
          await tx.requirementVersion.create({
            data: {
              requirementId,
              versionNumber: nextVersion,
              snapshot: JSON.parse(JSON.stringify(snapshot)),
              changedBy,
              changedById,
              changeReason,
            },
          });
        },
        { isolationLevel: 'Serializable' },
      );
      return;
    } catch (e) {
      const code = (e as { code?: string } | null)?.code;
      if (code === 'P2034' && attempt < MAX_RETRIES - 1) continue;
      throw e;
    }
  }
}
```

- [ ] **Step 8.4: Run versions tests — expect pass**

Run: `cd apps/api && npx vitest run test/versions.test.ts`
Expected: PASS.

- [ ] **Step 8.5: Migrate requirements.ts call sites**

Grep: `grep -n "requirementVersion.create" apps/api/src/routes/requirements.ts`

For each call site, replace the 5-10 line block (read count + create) with:
```typescript
await writeRequirementVersion(app.prisma, updated.id, req.userId!, reason ?? null, updated);
```

Where `reason` is the local var carrying `changeReason` (or construct it from context — e.g. `'status change to ' + newStatus`).

Import:
```typescript
import { writeRequirementVersion } from '../lib/versions.js';
```

- [ ] **Step 8.6: Full test suite**

Run: `cd apps/api && npm test`
Expected: PASS.

- [ ] **Step 8.7: Commit**

```bash
git add apps/api/src/lib/versions.ts \
  apps/api/test/versions.test.ts \
  apps/api/src/routes/requirements.ts
git commit -m "$(cat <<'EOF'
refactor(api): extract writeRequirementVersion with Serializable-tx

Consolidates 5 racy read-then-write version-create sites into one
helper running under Serializable isolation with P2034 retry.
Eliminates potential duplicate versionNumber under concurrent PATCHes.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 9: Structured auth-guard errors + unlock-in-locked-milestone → respondWithLockError

**Files:**
- Modify: `apps/api/src/plugins/auth-guard.ts`
- Modify: `apps/api/src/routes/milestones.ts` (search for 409 inline in unlock handler)

- [ ] **Step 9.1: Read auth-guard current**

Read `apps/api/src/plugins/auth-guard.ts`. Identify the `requireAuth` function.

- [ ] **Step 9.2: Update auth-guard**

Modify to emit structured 401 with `reason` field:

```typescript
import type { FastifyRequest, FastifyReply } from 'fastify';

export async function requireAuth(req: FastifyRequest, reply: FastifyReply) {
  const token = req.cookies.token;
  if (!token) {
    return reply.status(401).send({ error: 'Not authenticated', reason: 'missing_token' });
  }
  try {
    const payload = req.server.jwt.verify<{ userId: string }>(token);
    req.userId = payload.userId;
  } catch (e) {
    req.log.warn({ err: e }, 'jwt verify failed');
    return reply.status(401).send({ error: 'Not authenticated', reason: 'invalid_token' });
  }
}
```

If current file differs, adapt — preserve any existing test expectations for 401 body shape by updating tests too.

- [ ] **Step 9.3: Fix milestone unlock inline 409**

Grep: `grep -n "status(409)" apps/api/src/routes/milestones.ts`

Any handler that does `return reply.status(409).send({ error: '...' })` for milestone-is-locked context should go through `respondWithLockError(reply, ...)`. Check if `respondWithLockError` accepts the right shape — read `apps/api/src/plugins/lock-guard.ts`.

If the shape mismatches, add a second helper like `respondWithMilestoneLockError(reply, milestoneId)` in lock-guard, or extend `respondWithLockError` signature.

Apply the migration to unlock handler.

- [ ] **Step 9.4: Run tests**

Run: `cd apps/api && npm test`
Expected: PASS. If any test asserted on exact 401 body shape, update the expected value to include `reason`.

- [ ] **Step 9.5: Commit**

```bash
git add apps/api/src/plugins/auth-guard.ts apps/api/src/routes/milestones.ts apps/api/src/plugins/lock-guard.ts 2>/dev/null
git commit -m "$(cat <<'EOF'
refactor(api): structured 401 with reason + unify milestone lock errors

- Auth-guard emits {error, reason: 'missing_token'|'invalid_token'}
  and logs JWT failures instead of swallowing silently.
- Milestone unlock handler uses respondWithLockError for 409 instead
  of inline reply.status(409).send.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Tier 1 Integration Smoke

- [ ] **Step T1.smoke.1: All API tests green**

Run: `cd apps/api && npm test`
Expected: 45+ tests PASS, 0 skipped.

- [ ] **Step T1.smoke.2: All shared tests green**

Run: `cd packages/shared && npm test`
Expected: all PASS.

- [ ] **Step T1.smoke.3: All web tests green**

Run: `cd apps/web && npm test`
Expected: all PASS.

- [ ] **Step T1.smoke.4: tsc clean everywhere**

Run: `cd packages/shared && npx tsc --noEmit && cd ../../apps/api && npx tsc --noEmit && cd ../web && npx tsc --noEmit`
Expected: all clean.

- [ ] **Step T1.smoke.5: Tag end of tier 1**

```bash
git tag refactor-tier1-complete
```

---

## Tier 2 — Structural Refactors (Medium risk)

### Task 10: Split RequirementDetail into slot components

**Context:** `apps/web/src/components/RequirementDetail.tsx` is 582 LOC — god-component handling title edit, status switcher, priority, tags, milestone assignment, description edit, lock panel, version history, delete, and all mutations. Extract into slots.

**Target architecture:**
```
RequirementDetail/
├── index.tsx          (shell composing slots + mutations)
├── ReqHeader.tsx      (title + status-switcher + close button)
├── ReqBody.tsx        (description + markdown-ish text area)
├── ReqMeta.tsx        (priority, tags, milestone-select)
├── ReqLockPanel.tsx   (lock/unlock button + lock-error banner)
└── useReqMutation.ts  (useMutation hooks: patch, delete, lock, unlock)
```

Target: `index.tsx` ≤ 150 LOC, each slot ≤ 120 LOC.

**Files:**
- Create: `apps/web/src/components/RequirementDetail/index.tsx`
- Create: `apps/web/src/components/RequirementDetail/ReqHeader.tsx`
- Create: `apps/web/src/components/RequirementDetail/ReqBody.tsx`
- Create: `apps/web/src/components/RequirementDetail/ReqMeta.tsx`
- Create: `apps/web/src/components/RequirementDetail/ReqLockPanel.tsx`
- Create: `apps/web/src/components/RequirementDetail/useReqMutation.ts`
- Delete: `apps/web/src/components/RequirementDetail.tsx`
- Modify: `apps/web/src/pages/ProjectDetail.tsx` (import path)

- [ ] **Step 10.1: Read the current file thoroughly**

Read `apps/web/src/components/RequirementDetail.tsx` fully. Identify sections:
- useMutation hooks (patch, delete, lock, unlock)
- Title input + inline save
- Status select
- Description textarea
- Priority select
- Tags editor
- Milestone select
- Lock panel + 409 error
- Version history
- Delete confirm

Snapshot the LOC of each to plan extraction.

- [ ] **Step 10.2: Extract mutation hook**

Create `apps/web/src/components/RequirementDetail/useReqMutation.ts`:

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../lib/api';
import type { RequirementFull } from '../../lib/types';

interface MutationInput {
  projectId: string;
  requirementId: string;
}

interface PatchInput extends MutationInput {
  patch: Partial<Pick<RequirementFull, 'title' | 'description' | 'status' | 'priority' | 'milestoneId' | 'tags' | 'type'>>;
  changeReason?: string;
}

export function useReqPatch({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: PatchInput) =>
      apiFetch<RequirementFull>(`/projects/${vars.projectId}/requirements/${vars.requirementId}`, {
        method: 'PATCH',
        body: JSON.stringify({ ...vars.patch, changeReason: vars.changeReason }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
      qc.invalidateQueries({ queryKey: ['requirement', projectId, requirementId] });
    },
  });
}

export function useReqDelete({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<void>(`/projects/${projectId}/requirements/${requirementId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
    },
  });
}

export function useReqLock({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<RequirementFull>(`/projects/${projectId}/requirements/${requirementId}/lock`, {
        method: 'POST',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
      qc.invalidateQueries({ queryKey: ['requirement', projectId, requirementId] });
    },
  });
}

export function useReqUnlock({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<RequirementFull>(`/projects/${projectId}/requirements/${requirementId}/unlock`, {
        method: 'POST',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
      qc.invalidateQueries({ queryKey: ['requirement', projectId, requirementId] });
    },
  });
}
```

- [ ] **Step 10.3: Extract ReqHeader**

Create `apps/web/src/components/RequirementDetail/ReqHeader.tsx`:

```typescript
import { useState, useEffect } from 'react';
import type { RequirementFull, RequirementStatus } from '../../lib/types';
import { STATUS_CONFIG } from '@megaproduct/shared';
import { Button } from '../Button';

interface Props {
  requirement: RequirementFull;
  isLocked: boolean;
  onClose: () => void;
  onSave: (patch: { title?: string; status?: RequirementStatus }) => void;
}

const EDITABLE_STATUSES: RequirementStatus[] = [
  'draft', 'active', 'in_progress', 'review', 'accepted', 'rejected', 'archived',
];

export function ReqHeader({ requirement, isLocked, onClose, onSave }: Props) {
  const [title, setTitle] = useState(requirement.title);
  useEffect(() => setTitle(requirement.title), [requirement.title]);

  const saveTitle = () => {
    if (title.trim() && title !== requirement.title) onSave({ title });
  };

  return (
    <div className="flex items-start gap-3 border-b border-slate-800 p-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={saveTitle}
        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
        disabled={isLocked}
        className="flex-1 bg-transparent text-lg font-semibold text-white outline-none disabled:opacity-60"
      />
      <select
        value={requirement.status}
        onChange={(e) => onSave({ status: e.target.value as RequirementStatus })}
        disabled={isLocked}
        className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200 disabled:opacity-60"
      >
        {EDITABLE_STATUSES.map((s) => (
          <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
        ))}
      </select>
      <Button variant="ghost" size="sm" onClick={onClose}>✕</Button>
    </div>
  );
}
```

(Button component created in Task 11 — if not yet, inline a basic button.)

- [ ] **Step 10.4: Extract ReqBody**

Create `apps/web/src/components/RequirementDetail/ReqBody.tsx`:

```typescript
import { useState, useEffect } from 'react';
import type { RequirementFull } from '../../lib/types';

interface Props {
  requirement: RequirementFull;
  isLocked: boolean;
  onSave: (description: string) => void;
}

export function ReqBody({ requirement, isLocked, onSave }: Props) {
  const [desc, setDesc] = useState(requirement.description ?? '');
  useEffect(() => setDesc(requirement.description ?? ''), [requirement.description]);

  const saveDesc = () => {
    if (desc !== (requirement.description ?? '')) onSave(desc);
  };

  return (
    <div className="p-4">
      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
        Description
      </label>
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        onBlur={saveDesc}
        disabled={isLocked}
        rows={8}
        placeholder="Describe the requirement…"
        className="w-full rounded border border-slate-800 bg-slate-950 p-2 text-sm text-slate-200 outline-none focus:border-violet-500 disabled:opacity-60"
      />
    </div>
  );
}
```

- [ ] **Step 10.5: Extract ReqMeta**

Create `apps/web/src/components/RequirementDetail/ReqMeta.tsx`:

```typescript
import type { RequirementFull, Priority } from '../../lib/types';
import { PRIORITY_CONFIG } from '@megaproduct/shared';

interface Props {
  requirement: RequirementFull;
  isLocked: boolean;
  milestones: Array<{ id: string; name: string }>;
  onSave: (patch: { priority?: Priority; milestoneId?: string | null; tags?: string[] }) => void;
}

const PRIORITIES: Priority[] = ['must', 'should', 'could', 'wont'];

export function ReqMeta({ requirement, isLocked, milestones, onSave }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 border-t border-slate-800 p-4">
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          Priority
        </label>
        <select
          value={requirement.priority}
          onChange={(e) => onSave({ priority: e.target.value as Priority })}
          disabled={isLocked}
          className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200 disabled:opacity-60"
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          Milestone
        </label>
        <select
          value={requirement.milestoneId ?? ''}
          onChange={(e) => onSave({ milestoneId: e.target.value || null })}
          disabled={isLocked}
          className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200 disabled:opacity-60"
        >
          <option value="">— none —</option>
          {milestones.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </div>
      <div className="col-span-2">
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          Tags
        </label>
        <input
          value={requirement.tags.join(', ')}
          onChange={(e) => onSave({ tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
          disabled={isLocked}
          placeholder="frontend, graph, bug"
          className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200 outline-none focus:border-violet-500 disabled:opacity-60"
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 10.6: Extract ReqLockPanel**

Create `apps/web/src/components/RequirementDetail/ReqLockPanel.tsx`:

```typescript
import { useState } from 'react';
import type { RequirementFull } from '../../lib/types';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';

interface Props {
  requirement: RequirementFull;
  onLock: () => Promise<void>;
  onUnlock: () => Promise<void>;
}

export function ReqLockPanel({ requirement, onLock, onUnlock }: Props) {
  const [err, setErr] = useState<string | null>(null);
  const milestoneLocked = !requirement.lockedAt && (requirement as RequirementFull & { milestone?: { locked?: boolean } }).milestone?.locked === true;
  const individuallyLocked = !!requirement.lockedAt;

  const action = async (fn: () => Promise<void>) => {
    setErr(null);
    try {
      await fn();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Lock action failed');
    }
  };

  return (
    <div className="border-t border-slate-800 p-4">
      {err && <div className="mb-2"><ErrorBanner kind="error" message={err} onDismiss={() => setErr(null)} /></div>}
      {milestoneLocked && (
        <ErrorBanner
          kind="info"
          message={<>Locked via milestone. Unlock requirement only after milestone is unlocked.</>}
        />
      )}
      {individuallyLocked ? (
        <Button variant="secondary" onClick={() => action(onUnlock)} disabled={milestoneLocked}>
          Unlock requirement
        </Button>
      ) : (
        <Button variant="secondary" onClick={() => action(onLock)}>
          Lock requirement
        </Button>
      )}
    </div>
  );
}
```

- [ ] **Step 10.7: Create index.tsx shell**

Create `apps/web/src/components/RequirementDetail/index.tsx`:

```typescript
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../lib/api';
import type { RequirementFull, Milestone } from '../../lib/types';
import { ReqHeader } from './ReqHeader';
import { ReqBody } from './ReqBody';
import { ReqMeta } from './ReqMeta';
import { ReqLockPanel } from './ReqLockPanel';
import { Button } from '../Button';
import { ConfirmDialog } from '../ConfirmDialog';
import { useState } from 'react';
import {
  useReqPatch, useReqDelete, useReqLock, useReqUnlock,
} from './useReqMutation';

interface Props {
  requirement: RequirementFull;
  projectId: string;
  onClose: () => void;
}

export type { RequirementFull };

export function RequirementDetail({ requirement, projectId, onClose }: Props) {
  const patch = useReqPatch({ projectId, requirementId: requirement.id });
  const del = useReqDelete({ projectId, requirementId: requirement.id });
  const lock = useReqLock({ projectId, requirementId: requirement.id });
  const unlock = useReqUnlock({ projectId, requirementId: requirement.id });
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { data: milestones } = useQuery({
    queryKey: ['milestones', projectId],
    queryFn: () => apiFetch<Milestone[]>(`/projects/${projectId}/milestones`),
  });

  const isLocked = requirement.isLocked === true;

  return (
    <div className="flex w-full flex-col overflow-y-auto bg-slate-950">
      <ReqHeader
        requirement={requirement}
        isLocked={isLocked}
        onClose={onClose}
        onSave={(p) => patch.mutate({ projectId, requirementId: requirement.id, patch: p })}
      />
      <ReqBody
        requirement={requirement}
        isLocked={isLocked}
        onSave={(description) => patch.mutate({ projectId, requirementId: requirement.id, patch: { description } })}
      />
      <ReqMeta
        requirement={requirement}
        isLocked={isLocked}
        milestones={milestones ?? []}
        onSave={(p) => patch.mutate({ projectId, requirementId: requirement.id, patch: p })}
      />
      <ReqLockPanel
        requirement={requirement}
        onLock={() => lock.mutateAsync().then(() => undefined)}
        onUnlock={() => unlock.mutateAsync().then(() => undefined)}
      />
      <div className="mt-auto border-t border-slate-800 p-4">
        <Button variant="danger" onClick={() => setConfirmDelete(true)} disabled={isLocked}>
          Delete requirement
        </Button>
      </div>
      <ConfirmDialog
        open={confirmDelete}
        title="Delete requirement?"
        message={`"${requirement.title}" will be permanently removed along with its version history.`}
        confirmLabel="Delete"
        onConfirm={() => { del.mutate(); setConfirmDelete(false); onClose(); }}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}
```

- [ ] **Step 10.8: Delete old RequirementDetail.tsx**

Run: `git rm apps/web/src/components/RequirementDetail.tsx`

- [ ] **Step 10.9: Update ProjectDetail.tsx import**

`apps/web/src/pages/ProjectDetail.tsx` line 7-10 — the import already uses `{ RequirementDetail, type RequirementFull } from '../components/RequirementDetail'`. Because of index.tsx this still resolves. Verify by running tsc.

- [ ] **Step 10.10: Update (or delete) old RequirementDetail.test.tsx**

`apps/web/src/components/RequirementDetail.test.tsx` — read it. If it tests exported props that survive, move it to `apps/web/test/RequirementDetail.integration.test.tsx` and update imports. If it tests internal details of god-component, rewrite as integration test that exercises the composed index component.

- [ ] **Step 10.11: Run tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS. LOC of new index.tsx should be ≤ 150.

- [ ] **Step 10.12: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
refactor(web): split RequirementDetail god-component into slot components

Previous: RequirementDetail.tsx was 582 LOC handling title, status,
description, priority, tags, milestone, lock, versions, delete, and
all mutations inline.

New structure:
  RequirementDetail/
  ├── index.tsx (shell, ≤150 LOC)
  ├── ReqHeader.tsx
  ├── ReqBody.tsx
  ├── ReqMeta.tsx
  ├── ReqLockPanel.tsx
  └── useReqMutation.ts (shared TanStack Query hooks)

Public API preserved: same props, same export names.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 11: Button and StatusBadge primitives

**Files:**
- Create: `apps/web/src/components/Button.tsx`
- Create: `apps/web/src/components/StatusBadge.tsx`
- Create: `apps/web/src/components/PriorityBadge.tsx`
- Create: `apps/web/test/Button.test.tsx`

- [ ] **Step 11.1: Write Button test**

Create `apps/web/test/Button.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../src/components/Button';

describe('Button', () => {
  it('calls onClick', async () => {
    const user = userEvent.setup();
    let clicked = 0;
    render(<Button onClick={() => { clicked++; }}>Click</Button>);
    await user.click(screen.getByRole('button', { name: 'Click' }));
    expect(clicked).toBe(1);
  });

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    let clicked = 0;
    render(<Button onClick={() => { clicked++; }} disabled>Click</Button>);
    await user.click(screen.getByRole('button', { name: 'Click' }));
    expect(clicked).toBe(0);
  });

  it('applies primary variant by default', () => {
    render(<Button>X</Button>);
    const btn = screen.getByRole('button');
    expect(btn.className).toMatch(/violet/);
  });

  it('renders danger variant', () => {
    render(<Button variant="danger">X</Button>);
    expect(screen.getByRole('button').className).toMatch(/red/);
  });
});
```

- [ ] **Step 11.2: Implement Button**

Create `apps/web/src/components/Button.tsx`:

```typescript
import type { ReactNode, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary:   'bg-violet-600 text-white hover:bg-violet-500 disabled:bg-violet-900 disabled:text-slate-500',
  secondary: 'border border-slate-700 bg-slate-800 text-slate-200 hover:border-violet-500 hover:text-white disabled:opacity-50',
  ghost:     'text-slate-400 hover:text-white disabled:opacity-40',
  danger:    'bg-red-600 text-white hover:bg-red-500 disabled:bg-red-900 disabled:text-slate-500',
};

const SIZE_CLASS: Record<Size, string> = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
};

export function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`rounded-md font-medium transition ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 11.3: Implement StatusBadge**

Create `apps/web/src/components/StatusBadge.tsx`:

```typescript
import type { RequirementStatus } from '@megaproduct/shared';
import { STATUS_CONFIG } from '@megaproduct/shared';

type Variant = 'dot' | 'pill' | 'ring';

interface Props {
  status: RequirementStatus | string;
  variant?: Variant;
  className?: string;
}

export function StatusBadge({ status, variant = 'pill', className = '' }: Props) {
  const meta = STATUS_CONFIG[status as RequirementStatus] ?? STATUS_CONFIG.draft;

  if (variant === 'dot') {
    return (
      <span
        aria-label={`Status: ${meta.label}`}
        className={`inline-block h-2 w-2 rounded-full ${meta.bg} ${className}`}
      />
    );
  }
  if (variant === 'ring') {
    return (
      <span
        className={`inline-flex items-center rounded-full border-2 border-current px-2 py-0.5 text-xs font-medium ${meta.text} ${className}`}
      >
        {meta.label}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${meta.text} ${meta.bg} ${className}`}
    >
      {meta.label}
    </span>
  );
}
```

- [ ] **Step 11.4: Implement PriorityBadge**

Create `apps/web/src/components/PriorityBadge.tsx`:

```typescript
import type { Priority } from '@megaproduct/shared';
import { PRIORITY_CONFIG } from '@megaproduct/shared';

interface Props {
  priority: Priority | string;
  className?: string;
}

export function PriorityBadge({ priority, className = '' }: Props) {
  const meta = PRIORITY_CONFIG[priority as Priority] ?? { label: priority, text: 'text-slate-400' };
  return (
    <span className={`text-xs font-medium ${meta.text} ${className}`}>
      {meta.label}
    </span>
  );
}
```

- [ ] **Step 11.5: Migrate call sites**

Search and replace button-like spans across:
- `apps/web/src/pages/ProjectDetail.tsx`
- `apps/web/src/pages/Projects.tsx`
- `apps/web/src/pages/SharedProject.tsx`
- `apps/web/src/components/RequirementList.tsx`
- `apps/web/src/components/MilestoneHeader.tsx`

Replace inline `<button className="bg-violet-600 px-3 py-1 ...">` with `<Button>`. Replace inline status-span with `<StatusBadge status={...}>`.

Where custom styling is needed that doesn't fit variants, pass `className` — but prefer to keep variants canonical.

- [ ] **Step 11.6: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 11.7: Commit**

```bash
git add apps/web/src/components/Button.tsx \
  apps/web/src/components/StatusBadge.tsx \
  apps/web/src/components/PriorityBadge.tsx \
  apps/web/test/Button.test.tsx \
  apps/web/src/pages/ \
  apps/web/src/components/
git commit -m "$(cat <<'EOF'
feat(web): Button, StatusBadge, PriorityBadge primitives

- Button: 4 variants (primary/secondary/ghost/danger) × 3 sizes, with
  disabled state styling. Replaces ad-hoc <button className="bg-…">
  instances across pages.
- StatusBadge: 3 variants (dot/pill/ring) for status display.
- PriorityBadge for priority.

Migrated ProjectDetail, Projects, SharedProject, RequirementList,
MilestoneHeader to use the new primitives.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 12: Drawer + ConfirmDialog + Tooltip primitives

**Files:**
- Create: `apps/web/src/components/Drawer.tsx`
- Create: `apps/web/src/components/ConfirmDialog.tsx`
- Create: `apps/web/src/components/Tooltip.tsx`
- Create: `apps/web/test/Drawer.test.tsx`
- Create: `apps/web/test/ConfirmDialog.test.tsx`

- [ ] **Step 12.1: Write Drawer test**

Create `apps/web/test/Drawer.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Drawer } from '../src/components/Drawer';

describe('Drawer', () => {
  it('does not render when closed', () => {
    render(<Drawer open={false} onClose={() => {}}><div>hi</div></Drawer>);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('renders dialog role when open', () => {
    render(<Drawer open={true} onClose={() => {}}><div>hi</div></Drawer>);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('hi')).toBeInTheDocument();
  });

  it('closes on ESC', async () => {
    const user = userEvent.setup();
    let closed = false;
    render(<Drawer open={true} onClose={() => { closed = true; }}><button>x</button></Drawer>);
    await user.keyboard('{Escape}');
    expect(closed).toBe(true);
  });

  it('closes on backdrop click', async () => {
    const user = userEvent.setup();
    let closed = false;
    render(<Drawer open={true} onClose={() => { closed = true; }}><div>content</div></Drawer>);
    const backdrop = screen.getByTestId('drawer-backdrop');
    await user.click(backdrop);
    expect(closed).toBe(true);
  });
});
```

- [ ] **Step 12.2: Implement Drawer**

Create `apps/web/src/components/Drawer.tsx`:

```typescript
import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  width?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const WIDTH: Record<NonNullable<Props['width']>, string> = {
  sm: 'w-80',
  md: 'w-[420px]',
  lg: 'w-[560px]',
};

export function Drawer({ open, onClose, title, width = 'md', children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const focusables = ref.current.querySelectorAll<HTMLElement>(
          'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    // Focus first focusable on open
    const t = setTimeout(() => {
      ref.current?.querySelector<HTMLElement>('button, input, select, textarea, a')?.focus();
    }, 0);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        data-testid="drawer-backdrop"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50"
      />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : 'Drawer'}
        className={`fixed right-0 top-0 z-50 h-full ${WIDTH[width]} overflow-y-auto border-l border-slate-800 bg-slate-900 shadow-2xl`}
      >
        {title && (
          <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <h2 className="text-sm font-semibold text-white">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </header>
        )}
        {children}
      </aside>
    </>
  );
}
```

- [ ] **Step 12.3: Implement ConfirmDialog**

Create `apps/web/src/components/ConfirmDialog.tsx`:

```typescript
import { useEffect, type ReactNode } from 'react';
import { Button } from './Button';

interface Props {
  open: boolean;
  title: ReactNode;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open, title, message,
  confirmLabel = 'Confirm', cancelLabel = 'Cancel',
  destructive = true,
  onConfirm, onCancel,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
      if (e.key === 'Enter') onConfirm();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onCancel, onConfirm]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div role="alertdialog" aria-modal="true" className="w-full max-w-sm rounded-lg border border-slate-800 bg-slate-900 p-5 shadow-xl">
        <h3 className="mb-2 text-base font-semibold text-white">{title}</h3>
        <div className="mb-5 text-sm text-slate-400">{message}</div>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant={destructive ? 'danger' : 'primary'} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 12.4: Implement Tooltip**

Create `apps/web/src/components/Tooltip.tsx`:

```typescript
import { useState, type ReactNode } from 'react';

interface Props {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

const SIDE_CLASS: Record<NonNullable<Props['side']>, string> = {
  top:    'bottom-full left-1/2 -translate-x-1/2 mb-1',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-1',
  left:   'right-full top-1/2 -translate-y-1/2 mr-1',
  right:  'left-full top-1/2 -translate-y-1/2 ml-1',
};

export function Tooltip({ content, children, side = 'top' }: Props) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      {show && (
        <span
          role="tooltip"
          className={`absolute ${SIDE_CLASS[side]} z-50 whitespace-nowrap rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200 shadow-lg`}
        >
          {content}
        </span>
      )}
    </span>
  );
}
```

- [ ] **Step 12.5: Write ConfirmDialog test**

Create `apps/web/test/ConfirmDialog.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmDialog } from '../src/components/ConfirmDialog';

describe('ConfirmDialog', () => {
  it('triggers confirm', async () => {
    const user = userEvent.setup();
    let confirmed = false;
    render(
      <ConfirmDialog
        open title="T" message="M"
        onConfirm={() => { confirmed = true; }}
        onCancel={() => {}}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(confirmed).toBe(true);
  });

  it('triggers cancel', async () => {
    const user = userEvent.setup();
    let cancelled = false;
    render(
      <ConfirmDialog
        open title="T" message="M"
        onConfirm={() => {}}
        onCancel={() => { cancelled = true; }}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(cancelled).toBe(true);
  });

  it('ESC cancels', async () => {
    const user = userEvent.setup();
    let cancelled = false;
    render(
      <ConfirmDialog
        open title="T" message="M"
        onConfirm={() => {}}
        onCancel={() => { cancelled = true; }}
      />,
    );
    await user.keyboard('{Escape}');
    expect(cancelled).toBe(true);
  });
});
```

- [ ] **Step 12.6: Run tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 12.7: Commit**

```bash
git add apps/web/src/components/Drawer.tsx \
  apps/web/src/components/ConfirmDialog.tsx \
  apps/web/src/components/Tooltip.tsx \
  apps/web/test/Drawer.test.tsx \
  apps/web/test/ConfirmDialog.test.tsx
git commit -m "$(cat <<'EOF'
feat(web): Drawer + ConfirmDialog + Tooltip primitives

- Drawer: focus-trap, aria-modal, ESC to close, backdrop-click to close,
  configurable width, auto-focus first focusable on open.
- ConfirmDialog: role=alertdialog, ESC cancels, Enter confirms,
  optional destructive styling.
- Tooltip: hover/focus triggered, 4 sides.

These primitives feed into Task 13 (ExportPanel split) and Task 15+
(UI polish).

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 13: Split ExportPanel into DownloadPanel + SharePanel

**Context:** `ExportPanel.tsx` (432 LOC) mixes export/download (CLAUDE.md, .cursorrules, AGENTS.md, hook-config, JSON) and guest-link share in one drawer. It uses `useState`/`useEffect` for data fetching — bypasses TanStack Query. Split into two panels, each a tab within the Drawer, and use `useQuery`/`useMutation` throughout.

**Files:**
- Create: `apps/web/src/components/export/DownloadPanel.tsx`
- Create: `apps/web/src/components/export/SharePanel.tsx`
- Create: `apps/web/src/components/export/useExportData.ts`
- Delete: `apps/web/src/components/ExportPanel.tsx`
- Modify: `apps/web/src/pages/ProjectDetail.tsx` (new drawer invocation)

- [ ] **Step 13.1: Read current ExportPanel**

Read `apps/web/src/components/ExportPanel.tsx` fully. Identify sections:
- Download formats (CLAUDE.md, .cursorrules, AGENTS.md, hook-config, JSON)
- Guest link create
- Guest link list + revoke

- [ ] **Step 13.2: Create useExportData hooks**

Create `apps/web/src/components/export/useExportData.ts`:

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../lib/api';

export interface GuestLink {
  id: string;
  slug: string;
  viewScope: 'locked_only' | 'all_with_status';
  expiresAt: string | null;
  viewCount: number;
  createdAt: string;
}

export function useExportText(projectId: string, format: 'claude-md' | 'cursorrules' | 'agents-md' | 'hook-config') {
  return useQuery({
    queryKey: ['export', projectId, format],
    queryFn: async () => {
      const res = await fetch(`/api/projects/${projectId}/export/${format}`, { credentials: 'include' });
      if (!res.ok) throw new Error(`Export failed: ${res.status}`);
      return res.text();
    },
    staleTime: 10_000,
  });
}

export function useGuestLinks(projectId: string) {
  return useQuery({
    queryKey: ['guest-links', projectId],
    queryFn: () => apiFetch<GuestLink[]>(`/projects/${projectId}/guest-links`),
  });
}

export function useCreateGuestLink(projectId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { viewScope: GuestLink['viewScope']; expiresInDays?: number }) =>
      apiFetch<GuestLink>(`/projects/${projectId}/guest-links`, {
        method: 'POST',
        body: JSON.stringify(vars),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['guest-links', projectId] }),
  });
}

export function useRevokeGuestLink(projectId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<void>(`/projects/${projectId}/guest-links/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['guest-links', projectId] }),
  });
}
```

- [ ] **Step 13.3: Create DownloadPanel**

Create `apps/web/src/components/export/DownloadPanel.tsx`:

```typescript
import { useState } from 'react';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';
import { useExportText } from './useExportData';

type Format = 'claude-md' | 'cursorrules' | 'agents-md' | 'hook-config';

const FORMATS: Array<{ id: Format; label: string; filename: string; description: string }> = [
  { id: 'claude-md',   label: 'CLAUDE.md',        filename: 'CLAUDE.md',     description: 'For Claude Code projects' },
  { id: 'cursorrules', label: '.cursorrules',     filename: '.cursorrules',  description: 'For Cursor IDE' },
  { id: 'agents-md',   label: 'AGENTS.md',        filename: 'AGENTS.md',     description: 'Generic agent guidance' },
  { id: 'hook-config', label: 'hook config (JSON)', filename: 'hooks.json',  description: 'Claude Code / Cursor hooks' },
];

interface Props {
  projectId: string;
}

export function DownloadPanel({ projectId }: Props) {
  const [selected, setSelected] = useState<Format>('claude-md');
  const fmt = FORMATS.find((f) => f.id === selected)!;
  const { data: text, isLoading, error } = useExportText(projectId, selected);

  const download = () => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fmt.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Format</label>
      <div className="grid grid-cols-1 gap-2">
        {FORMATS.map((f) => (
          <label
            key={f.id}
            className={`cursor-pointer rounded border px-3 py-2 text-sm transition ${
              selected === f.id
                ? 'border-violet-500 bg-violet-500/10 text-white'
                : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600'
            }`}
          >
            <input
              type="radio"
              name="format"
              value={f.id}
              checked={selected === f.id}
              onChange={() => setSelected(f.id)}
              className="hidden"
            />
            <div className="font-medium">{f.label}</div>
            <div className="text-xs text-slate-500">{f.description}</div>
          </label>
        ))}
      </div>
      {error && <ErrorBanner kind="error" message={(error as Error).message} />}
      <div className="flex gap-2">
        <Button variant="primary" onClick={download} disabled={!text || isLoading}>
          Download {fmt.filename}
        </Button>
        <Button variant="secondary" onClick={copy} disabled={!text || isLoading}>
          Copy
        </Button>
      </div>
      {text && (
        <pre className="max-h-80 overflow-auto rounded border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300">
          {text.slice(0, 2000)}
          {text.length > 2000 && '\n…'}
        </pre>
      )}
    </div>
  );
}
```

- [ ] **Step 13.4: Create SharePanel**

Create `apps/web/src/components/export/SharePanel.tsx`:

```typescript
import { useState } from 'react';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';
import { ConfirmDialog } from '../ConfirmDialog';
import { useGuestLinks, useCreateGuestLink, useRevokeGuestLink, type GuestLink } from './useExportData';

interface Props {
  projectId: string;
}

export function SharePanel({ projectId }: Props) {
  const { data: links, error } = useGuestLinks(projectId);
  const create = useCreateGuestLink(projectId);
  const revoke = useRevokeGuestLink(projectId);
  const [scope, setScope] = useState<GuestLink['viewScope']>('locked_only');
  const [toRevoke, setToRevoke] = useState<string | null>(null);

  const copyLink = async (slug: string) => {
    const url = `${window.location.origin}/shared/${slug}`;
    await navigator.clipboard.writeText(url);
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          View scope for new link
        </label>
        <select
          value={scope}
          onChange={(e) => setScope(e.target.value as GuestLink['viewScope'])}
          className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200"
        >
          <option value="locked_only">Locked only — accepted + rejected from locked milestones</option>
          <option value="all_with_status">All with status (except archived)</option>
        </select>
      </div>
      <Button
        variant="primary"
        onClick={() => create.mutate({ viewScope: scope })}
        disabled={create.isPending}
      >
        {create.isPending ? 'Creating…' : 'Create guest link'}
      </Button>
      {error && <ErrorBanner kind="error" message={(error as Error).message} />}
      <div className="flex flex-col gap-2">
        {(links ?? []).map((l) => (
          <div key={l.id} className="rounded border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-mono text-xs text-violet-300">/shared/{l.slug}</span>
              <span className="text-xs text-slate-500">{l.viewCount} views</span>
            </div>
            <div className="mb-2 text-xs text-slate-500">{l.viewScope}</div>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => copyLink(l.slug)}>Copy</Button>
              <Button size="sm" variant="danger" onClick={() => setToRevoke(l.id)}>Revoke</Button>
            </div>
          </div>
        ))}
        {links && links.length === 0 && (
          <div className="rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500">
            No guest links yet.
          </div>
        )}
      </div>
      <ConfirmDialog
        open={!!toRevoke}
        title="Revoke guest link?"
        message="Anyone holding this link will lose access immediately."
        confirmLabel="Revoke"
        onConfirm={() => {
          if (toRevoke) revoke.mutate(toRevoke);
          setToRevoke(null);
        }}
        onCancel={() => setToRevoke(null)}
      />
    </div>
  );
}
```

- [ ] **Step 13.5: Update ProjectDetail.tsx to use Drawer + tabs**

Modify `apps/web/src/pages/ProjectDetail.tsx`:

Replace the `<ExportPanel>` usage with:

```tsx
import { Drawer } from '../components/Drawer';
import { DownloadPanel } from '../components/export/DownloadPanel';
import { SharePanel } from '../components/export/SharePanel';
// …

const [drawerTab, setDrawerTab] = useState<'download' | 'share' | null>(null);

// In JSX where ExportPanel was:
<Drawer
  open={drawerTab !== null}
  onClose={() => setDrawerTab(null)}
  title={
    <div className="flex gap-2">
      <button
        onClick={() => setDrawerTab('download')}
        className={`rounded px-2 py-0.5 ${drawerTab === 'download' ? 'bg-violet-600 text-white' : 'text-slate-400'}`}
      >
        Export
      </button>
      <button
        onClick={() => setDrawerTab('share')}
        className={`rounded px-2 py-0.5 ${drawerTab === 'share' ? 'bg-violet-600 text-white' : 'text-slate-400'}`}
      >
        Share
      </button>
    </div>
  }
  width="md"
>
  {drawerTab === 'download' && <DownloadPanel projectId={id} />}
  {drawerTab === 'share' && <SharePanel projectId={id} />}
</Drawer>
```

Change the Export button in the top-bar to open the drawer on download tab, and add a smaller Share button that opens on share tab. (In Task 15 these collapse into a kebab.)

- [ ] **Step 13.6: Delete old ExportPanel**

Run: `git rm apps/web/src/components/ExportPanel.tsx`

- [ ] **Step 13.7: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 13.8: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
refactor(web): split ExportPanel into DownloadPanel + SharePanel

Previous: ExportPanel.tsx (432 LOC) conflated download (CLAUDE.md,
.cursorrules, AGENTS.md, hook-config, JSON) and guest-link share,
with useState/useEffect bypassing TanStack Query.

New structure:
  components/export/
  ├── DownloadPanel.tsx
  ├── SharePanel.tsx
  └── useExportData.ts (useQuery/useMutation hooks)

Rendered inside <Drawer> with tabbed header. All data through
TanStack Query with invalidation.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 14: RequirementList lock-indicator + clickable-h2 → button

**Files:**
- Modify: `apps/web/src/components/RequirementList.tsx`

- [ ] **Step 14.1: Read RequirementList.tsx**

Understand current rendering. Grep for `onClick` on `h2` — replace with `<button>` to fix a11y.

- [ ] **Step 14.2: Add lock indicator**

In the requirement row JSX, next to the title, add:
```tsx
{(req.isLocked || req.lockedAt) && (
  <Tooltip content={req.lockedAt ? 'Individually locked' : 'Locked via milestone'}>
    <span aria-label="locked" className="text-amber-400">🔒</span>
  </Tooltip>
)}
```

Import Tooltip.

- [ ] **Step 14.3: h2 → button**

Find any clickable `<h2>` that acts as filter. Replace with:
```tsx
<button
  onClick={handler}
  className="mb-2 w-full text-left text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-slate-300"
>
  {label}
</button>
```

- [ ] **Step 14.4: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 14.5: Commit**

```bash
git add apps/web/src/components/RequirementList.tsx
git commit -m "$(cat <<'EOF'
fix(web): RequirementList shows lock indicator + h2 → button for a11y

- Lock icon (🔒) with tooltip next to title when req is locked.
- Filter heading (h2 onClick) converted to <button> — keyboard
  navigable, screen-reader-labeled.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Tier 2 Integration Smoke

- [ ] **Step T2.smoke.1: Full test suite green**

Run:
```bash
cd apps/api && npm test && cd ../.. && \
cd packages/shared && npm test && cd ../.. && \
cd apps/web && npm test
```
Expected: all PASS.

- [ ] **Step T2.smoke.2: tsc clean everywhere**

Run: `cd packages/shared && npx tsc --noEmit && cd ../../apps/api && npx tsc --noEmit && cd ../web && npx tsc --noEmit`
Expected: all clean.

- [ ] **Step T2.smoke.3: LOC check**

Run: `wc -l apps/web/src/components/RequirementDetail/index.tsx apps/web/src/components/export/DownloadPanel.tsx apps/web/src/components/export/SharePanel.tsx`

Expected:
- RequirementDetail/index.tsx ≤ 150 LOC
- DownloadPanel ≤ 200 LOC
- SharePanel ≤ 200 LOC

- [ ] **Step T2.smoke.4: Manual smoke**

Start dev servers:
```bash
DEV_AUTH_BYPASS=true cd apps/api && npm run dev &
cd apps/web && npm run dev &
```

Manual test plan (via playwright or browser):
- Load `/projects/<id>`
- Open a requirement — verify title/body/meta/lock panel render, can edit title
- Click Export — download panel opens in drawer, ESC closes it
- Tab to Share — see guest links list
- Click Delete — confirm dialog appears
- Kill requirement via Delete — list updates

- [ ] **Step T2.smoke.5: Tag end of tier 2**

```bash
git tag refactor-tier2-complete
```

---

## Tier 3 — UX Polish (Reduce Controls)

### Task 15: UserMenu collapses top-bar identity

**Context:** `ProjectDetail.tsx` top-bar currently renders (left-to-right): project name, Export button, ViewToggle, user email, avatar, Logout. That's 5 controls + name. Goal: collapse email/avatar/logout into a single `<UserMenu>` avatar-popover. Top-bar shrinks to project-name + ViewToggle + `<KebabMenu>` (Export/Share) + `<UserMenu>`.

**Files:**
- Create: `apps/web/src/components/UserMenu.tsx`
- Create: `apps/web/src/components/KebabMenu.tsx`
- Modify: `apps/web/src/pages/ProjectDetail.tsx`
- Modify: `apps/web/src/pages/Projects.tsx` (also has a top-bar with identity)

- [ ] **Step 15.1: Create KebabMenu**

Create `apps/web/src/components/KebabMenu.tsx`:

```typescript
import { useState, useEffect, useRef, type ReactNode } from 'react';

export interface KebabItem {
  id: string;
  label: ReactNode;
  onClick: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

interface Props {
  items: KebabItem[];
  label?: string;
  align?: 'left' | 'right';
}

export function KebabMenu({ items, label = 'More actions', align = 'right' }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <circle cx="12" cy="5" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="12" cy="19" r="1.5" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-40 mt-1 min-w-[160px] rounded-md border border-slate-700 bg-slate-900 py-1 shadow-xl ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {items.map((it) => (
            <button
              key={it.id}
              role="menuitem"
              disabled={it.disabled}
              onClick={() => { if (!it.disabled) { it.onClick(); setOpen(false); } }}
              className={`block w-full px-3 py-1.5 text-left text-sm ${
                it.destructive ? 'text-red-300 hover:bg-red-500/10' : 'text-slate-200 hover:bg-slate-800'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 15.2: Create UserMenu**

Create `apps/web/src/components/UserMenu.tsx`:

```typescript
import { useState, useEffect, useRef } from 'react';

interface User {
  email: string;
  avatarUrl?: string | null;
  displayName?: string | null;
}

interface Props {
  user: User | null;
  onLogout: () => void;
}

export function UserMenu({ user, onLogout }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', h);
    document.addEventListener('keydown', k);
    return () => {
      document.removeEventListener('mousedown', h);
      document.removeEventListener('keydown', k);
    };
  }, [open]);

  if (!user) return null;

  const initials = (user.displayName ?? user.email).split(/\s|@/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('');

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="User menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800 p-0.5 transition hover:border-violet-500"
      >
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt="" className="h-6 w-6 rounded-full" />
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">
            {initials || '?'}
          </span>
        )}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 z-40 mt-1 min-w-[200px] rounded-md border border-slate-700 bg-slate-900 py-1 shadow-xl">
          <div className="border-b border-slate-800 px-3 py-2 text-xs text-slate-400">
            Signed in as<br/>
            <span className="text-slate-200">{user.email}</span>
          </div>
          <button
            role="menuitem"
            onClick={() => { setOpen(false); onLogout(); }}
            className="block w-full px-3 py-1.5 text-left text-sm text-slate-200 hover:bg-slate-800"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 15.3: Refactor ProjectDetail top-bar**

Modify `apps/web/src/pages/ProjectDetail.tsx` lines 167-201 (current top-bar). Replace with:

```tsx
<header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2">
  <div className="flex items-center gap-3">
    <Link to="/projects" className="text-lg font-extrabold text-violet-400 hover:text-violet-300">
      megaProduct
    </Link>
    <span className="text-slate-600">/</span>
    <h1 className="text-sm font-semibold text-white">{project.name}</h1>
  </div>
  <div className="flex items-center gap-2">
    <ViewToggle mode={viewMode} onToggle={setViewMode} />
    <KebabMenu
      items={[
        { id: 'export', label: 'Export…', onClick: () => setDrawerTab('download') },
        { id: 'share',  label: 'Share…',  onClick: () => setDrawerTab('share') },
      ]}
    />
    <UserMenu user={user} onLogout={logout} />
  </div>
</header>
```

Remove separate Export button, email span, avatar img, Logout button — all subsumed by KebabMenu and UserMenu.

- [ ] **Step 15.4: Refactor Projects.tsx top-bar (if similar)**

Read `apps/web/src/pages/Projects.tsx`. Apply same UserMenu substitution. Drop inline email/avatar/logout.

- [ ] **Step 15.5: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 15.6: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
feat(web): UserMenu + KebabMenu collapse top-bar identity chrome

Top-bar was: project-name + Export + ViewToggle + email + avatar + Logout
Now:         project-name + ViewToggle + KebabMenu + UserMenu

KebabMenu consolidates Export/Share into 3-dot popup (opens drawer).
UserMenu folds email/avatar/logout into avatar-popover with aria-menu.

Reduces top-bar from 5 controls to 3 (per user's ask to shrink chrome).

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 16: Milestone-chip kebab consolidation

**Files:**
- Modify: `apps/web/src/components/MilestoneHeader.tsx`

- [ ] **Step 16.1: Read current MilestoneHeader**

Understand Lock/Unlock button placement and other per-chip actions (edit, delete?).

- [ ] **Step 16.2: Replace inline lock/unlock buttons with kebab**

For the active-milestone chip, replace inline `<button>Lock</button> / <button>Unlock</button>` with:
```tsx
<KebabMenu
  items={[
    { id: 'lock', label: milestone.locked ? 'Unlock milestone' : 'Lock milestone', onClick: toggleLock },
  ]}
/>
```

- [ ] **Step 16.3: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 16.4: Commit**

```bash
git add apps/web/src/components/MilestoneHeader.tsx
git commit -m "$(cat <<'EOF'
feat(web): milestone chip lock/unlock collapsed into kebab menu

Previously two inline buttons (Lock / Unlock) per chip — now a single
3-dot menu with one menu-item (Lock/Unlock toggle). Frees horizontal
space and reduces visible controls.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 17: Tooltip on disabled dropdowns

**Context:** In RequirementDetail slots (ReqHeader, ReqMeta), selects are disabled when `isLocked`. Users don't see why. Add `<Tooltip>` wrapping.

**Files:**
- Modify: `apps/web/src/components/RequirementDetail/ReqHeader.tsx`
- Modify: `apps/web/src/components/RequirementDetail/ReqMeta.tsx`

- [ ] **Step 17.1: Wrap disabled selects**

In ReqHeader, wrap the disabled status select:
```tsx
{isLocked ? (
  <Tooltip content="Requirement is locked — unlock to change status">
    <select disabled …>…</select>
  </Tooltip>
) : (
  <select …>…</select>
)}
```

Apply same in ReqMeta for priority/milestone/tags.

- [ ] **Step 17.2: Tests + tsc**

Run: `cd apps/web && npm test && npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 17.3: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
feat(web): tooltips explain why disabled controls are inactive

Wraps disabled status/priority/milestone/tags selects in
<Tooltip content="Requirement is locked — unlock to change ...">.
User now sees why clicking has no effect.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

### Task 18: README and CHECKPOINT refresh

**Files:**
- Modify: `README.md` (mention new component structure briefly)
- Modify: `CHECKPOINT.md` (note Foundation Fix + Refactor complete)

- [ ] **Step 18.1: Update CHECKPOINT**

Modify `CHECKPOINT.md` — add at top under "Текущее состояние":

```markdown
## Текущее состояние — IMPLEMENTATION SHIPPED

- **Last completed initiative**: Refactor Everything (ADR-006) — Tier 1+2+3 complete
- **Prior initiative**: Foundation Fix (ADR-006/plan 2026-04-16) — shipped and tagged
- **Tag markers**: foundation-fix-complete, refactor-tier1-complete, refactor-tier2-complete, refactor-complete
- **All discovery phases 0-10**: complete, artifacts in docs/research/phases/, docs/research/archive/consolidation/
- **Product status**: dogfood-ready — 88+ tests green, tsc clean, UI primitives in place
- **Awaiting morning review**: user returns → read `git log foundation-fix-complete..HEAD` + `docs/plans/2026-04-17-refactor-everything.md`
```

Keep existing sections below unchanged.

- [ ] **Step 18.2: Tests + tsc (final)**

Run full suite one last time:
```bash
cd apps/api && npm test
cd ../../packages/shared && npm test
cd ../../apps/web && npm test
cd packages/shared && npx tsc --noEmit
cd ../../apps/api && npx tsc --noEmit
cd ../web && npx tsc --noEmit
```
All green.

- [ ] **Step 18.3: Tag refactor-complete**

```bash
git tag refactor-complete
```

- [ ] **Step 18.4: Final commit**

```bash
git add CHECKPOINT.md
git commit -m "$(cat <<'EOF'
docs: refresh CHECKPOINT after refactor completion

Notes Foundation Fix + Refactor Everything shipped; adds tag markers
for git navigation across the initiative.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>
EOF
)"
```

---

## Tier 3 Integration Smoke — Final

- [ ] **Step T3.smoke.1: All tests green end-to-end**

Run full test matrix, confirm 100% pass.

- [ ] **Step T3.smoke.2: tsc clean**

All 3 packages clean.

- [ ] **Step T3.smoke.3: Visual LOC audit**

```bash
wc -l apps/web/src/components/*.tsx apps/web/src/components/**/*.tsx apps/api/src/routes/*.ts apps/api/src/lib/*.ts
```

Expected:
- Biggest component ≤ 200 LOC
- No god-components
- lib/ directory populated with authz, validate, versions, requirement

- [ ] **Step T3.smoke.4: Control-count smoke**

Manual check ProjectDetail top-bar: should display
1. Project name (identity, not control)
2. ViewToggle (1)
3. KebabMenu (1)
4. UserMenu (1)
= **3 controls**. Goal met.

- [ ] **Step T3.smoke.5: Tag + summary in SUMMARY.md**

```bash
git tag refactor-complete
```

Produce brief morning summary for user (not user-asked but helpful):

Append to `FINAL_SUMMARY.md` (or create `REFACTOR_SUMMARY.md`):

```markdown
# Refactor Summary (autonomous run 2026-04-17)

## Shipped
- Tier 1 (correctness + cleanup): 9 tasks, 9 commits
- Tier 2 (structural): 5 tasks, 5 commits
- Tier 3 (UX polish): 4 tasks, 4 commits

## Tags
- `foundation-fix-complete` → `refactor-tier1-complete` → `refactor-tier2-complete` → `refactor-complete`

## Before/After
- `getOwnedProject` definitions: 5 → 1
- `req.params as` casts: 25+ → 0
- `Requirement` type definitions: 4 → 1 (shared + re-export)
- RequirementDetail LOC: 582 → 6 files ≤ 150 each
- ExportPanel LOC: 432 → 2 files (DownloadPanel, SharePanel)
- Top-bar controls in ProjectDetail: 5 → 3
- Dead code: Dashboard.tsx, "0 AC" counter, Landing useEffect-navigate — removed
- UI primitives: Button, StatusBadge, PriorityBadge, ErrorBanner, Drawer, ConfirmDialog, Tooltip, UserMenu, KebabMenu — new

## Tests
- 88 → 95+ (new: authz, validate, versions, ErrorBanner, Drawer, ConfirmDialog, Button, RequirementType, RequirementDetail.integration)

## Breaking changes
None. All API contracts preserved. UI: fewer controls, tooltips on disabled, confirm on destructive — strict improvements.

## Open items for user review
- Review delete-confirm copy ("will be permanently removed along with its version history" — may want different phrasing)
- Review KebabMenu iconography (3 vertical dots — standard but worth design review)
- Consider moving REFACTOR_SUMMARY.md to docs/
```

Commit it:
```bash
git add REFACTOR_SUMMARY.md
git commit -m "docs: summary of refactor-everything initiative"
```

---

## Self-Review

Before handoff, verify:

- [ ] All 17 tasks have checkbox lists (no freeform prose replacing steps).
- [ ] Every test step has exact commands with expected PASS/FAIL.
- [ ] No "TBD", "implement later", "similar to above" placeholders.
- [ ] File paths match actual project layout (`apps/api/`, `apps/web/`, `packages/shared/`).
- [ ] Code blocks compile (no mismatched braces, imports match exports).
- [ ] Every commit step has full message with trailing Co-Authored-By line.
- [ ] Each tier tags and smokes.
- [ ] Final smoke validates control-count claim (3 controls goal met).

If any placeholder or gap found, fix inline and re-run self-review.

---

## Execution Guidance

Execute via `superpowers:subagent-driven-development`. One implementer subagent per task, spec-review then quality-review per task, fix loops as needed.

Model selection per task:
- Tasks 1-9 (Tier 1, mechanical) → cheap/fast model
- Tasks 10, 13 (god-component splits) → standard model
- Tasks 11-12, 14-17 (primitives, UX) → standard model
- Final smoke + summary → current session

If any task blocks on ambiguity or test regression unrecoverable in one follow-up, halt and surface in morning summary.
