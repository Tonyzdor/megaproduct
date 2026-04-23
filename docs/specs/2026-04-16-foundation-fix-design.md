# Foundation Fix — Design Spec

**Date:** 2026-04-16
**Author:** Anton (via brainstorming session with Claude)
**Status:** Draft — pending user approval before writing-plans
**Sub-project:** 1 of 4 (Foundation Fix → CRUD Completion → Discovery & Depth → Gap & Roadmap)

---

## TL;DR

Унификация status enum на 7 канонических значений (`draft / active / in_progress / review / accepted / rejected / archived`), реализация двухуровневого lock (requirement + milestone) со строгой pre-gate-политикой и автоматическим переходом `review → accepted` при lock. Устраняет критический семантический баг: механика «Lock the scope. Your AI honors it.», описанная в PRD как ядро value proposition, сейчас существует только в виде `locked: boolean` без последствий. Реализация test-first, vertical slicing, ~5.5 дней. Финальный артефакт — рабочий lock flow + расширенный dogfood seed как фикстура для integration tests.

## Context & Motivation

### Текущее состояние
1. **Status enum фрагментирован:** API Zod разрешает 4 значения (`draft/active/completed/archived`), seed создаёт req со статусами `accepted` и `in_progress` (оба вне API enum), frontend показывает лейблы для 16 статусов, export и guest-link фильтруют по `milestone.locked=true` + `status='accepted'`, лок-гейт считает `accepted`.
2. **Результат:** пользователь никогда не может установить `accepted` через UI. Milestone lock — no-op на статусы. Export с фильтром locked_only возвращает 0 записей. PRD-обещание не выполнено.
3. **Архитектурная подготовка уже есть:** `Requirement.lockedAt DateTime?` в схеме, но не используется в коде. `Milestone.locked Boolean` + endpoint `/lock` есть, но без семантики. `GuestLink.viewScope='locked_only'` уже полагается на корректный lock.

### Почему сейчас
Готовимся к запуску. Foundation Fix блокирует все остальные sub-projects: без корректного enum бессмысленно активировать UI-кнопки «Add AC» или «Edit status». Без lock-семантики теряется ядро value proposition.

## Goals

1. **Один канонический enum** из 7 значений, применённый во всех слоях (shared types, API validation, DB constraint, frontend labels, seed, export).
2. **Lock на двух уровнях:**
   - Individual requirement lock (через `Requirement.lockedAt`).
   - Milestone lock (через `Milestone.locked` + cascade на все req внутри).
3. **Строгая pre-gate политика:** нельзя лочить milestone, если есть `draft`/`active`/`in_progress`.
4. **Автопереход `review → accepted` при lock**, `accepted → review` при unlock.
5. **Edit-guard:** на locked req разрешено только `→ archived`. Любой другой mutation → 409.
6. **Hard cap enforcement:** при lock проверка `accepted ≤ hardCap`, иначе 409.
7. **Расширенный dogfood seed:** 3 проекта, включая «megaProduct MVP», с распределением по всем статусам. Используется как фикстура интеграционных тестов.
8. **Rejected как класс** — отвергнутые требования остаются в milestone как контекст решений, не теряются.

## Non-goals (вынесены в следующие sub-projects)

- UI для CRUD milestones / projects / edges (→ Sub-project 2 «CRUD Completion»).
- Search / filter / sort, acceptance criteria как сущность, version history timeline (→ Sub-project 3 «Discovery & Depth»).
- Type enum (user_story / epic / bug / task) — оставляем `Requirement.type` как свободную строку.
- Project-level lock.
- Audit log, undo lock, notifications.
- E2E тесты Playwright (только manual smoke + integration в vitest).

## Architecture & Data Model

### Canonical statuses

```typescript
// packages/shared/src/status.ts
export const REQUIREMENT_STATUSES = [
  'draft', 'active', 'in_progress', 'review',
  'accepted', 'rejected', 'archived'
] as const;

export type RequirementStatus = (typeof REQUIREMENT_STATUSES)[number];
export const RequirementStatusSchema = z.enum(REQUIREMENT_STATUSES);

export const LOCK_GATE_ALLOWED: RequirementStatus[] = ['review', 'accepted', 'rejected'];
export const TERMINAL_STATUSES: RequirementStatus[] = ['accepted', 'rejected', 'archived'];

export function canLockRequirement(req: { status: RequirementStatus }): boolean;
export function transitionOnLock(status: RequirementStatus): RequirementStatus;
export function transitionOnUnlock(status: RequirementStatus): RequirementStatus;
export function isValidTransition(from: RequirementStatus, to: RequirementStatus): boolean;
```

### Prisma schema changes

**`Requirement.status`** остаётся `String @default("draft")` (без PG enum type — для переносимости). Enforcement через:
1. Zod в API layer.
2. DB CHECK constraint (добавляется миграцией).
3. Shared utilities в `@megaproduct/shared`.

**Index:** `@@index([status, milestoneId])` на `Requirement` — ускоряет hard cap check и будущие фильтры.

**`Requirement.lockedAt DateTime?`** — уже есть, начинает использоваться.

### API plugin: lock-guard

`apps/api/src/plugins/lock-guard.ts`:

```typescript
export class RequirementLockedError extends Error {
  constructor(
    public reason: 'milestone' | 'individual',
    public milestoneId?: string
  ) { super(...); }
}

export async function assertNotLocked(
  prisma: PrismaClient,
  reqId: string,
  opts?: { allowArchive?: boolean, pendingStatus?: RequirementStatus }
): Promise<void>;
```

Exception: если `allowArchive=true` и `pendingStatus='archived'` — guard пропускает.

Плагин регистрируется в PATCH/DELETE requirements, POST/DELETE edges.

### Frontend

`apps/web/src/lib/status-colors.ts` сокращается до 7 канонических. Импорт из `@megaproduct/shared`. Удаляются неиспользуемые лейблы (`pending`, `deferred`, `in_review`, ~9 других). Компоненты (`RequirementDetail`, `RequirementList`) подтягивают валидации из shared вместо хардкода.

## API Surface

### Новые endpoints

| Method | Path | Описание |
|---|---|---|
| `POST` | `/api/projects/:pid/requirements/:rid/lock` | Individual lock. Pre-gate: `status ∈ {review, accepted, rejected}`. `review → accepted`. |
| `POST` | `/api/projects/:pid/requirements/:rid/unlock` | Individual unlock. 409 если в locked milestone. `accepted → review`. |

### Изменения существующих

**`POST /api/projects/:pid/milestones/:id/lock`:**
1. Pre-gate: если `∃ req` с `status ∈ {draft, active, in_progress}` → `400 milestone_has_unready_requirements`.
2. Hard cap simulation: `review + accepted > hardCap` → `409 hard_cap_exceeded`.
3. Транзакция (`isolation=Serializable`): `Milestone.locked=true, lockedAt=now` + все `review` req → `accepted` + для каждого изменённого req создаётся `RequirementVersion` с `snapshot = JSON.parse(JSON.stringify(updatedReq))` (полный snapshot, существующий паттерн), `changedBy: 'system'`, `changeReason: 'auto: milestone locked'`, `versionNumber = maxVersionNumber + 1`.

**`POST /api/projects/:pid/milestones/:id/unlock`:**
- Транзакция (Serializable): `Milestone.locked=false, lockedAt=null` + все `accepted` req с `lockedAt=null` (т.е. не залоченные individually) → `review` + RequirementVersion записи (формат тот же: full snapshot, `changedBy: 'system'`, `changeReason: 'auto: milestone unlocked'`).

**`PATCH /api/projects/:pid/requirements/:rid`:**
- Вызов `assertNotLocked(req, { allowArchive: true, pendingStatus: body.status })` перед mutation.
- Exception для locked req: разрешён **только** body = `{ status: 'archived' }` (exactly one field). Body вида `{ status: 'archived', title: 'new' }` → 409. Body `{ title: 'new' }` → 409.
- Guard fired → `409 requirement_locked`.

**`DELETE /api/projects/:pid/requirements/:rid`:**
- `assertNotLocked` → 409. Locked req нельзя удалить, только archive.

**`POST|DELETE /api/projects/:pid/edges`:**
- Guard на оба конца edge.

**`PATCH /api/projects/:pid/milestones/:id`:**
- Если `hardCap` меняется и `new < current accepted count` → `409 cannot_lower_cap_below_accepted`.

### Response shape

`Requirement` в GET ответах получает computed поле:
```typescript
isLocked: boolean; // req.lockedAt != null || req.milestone?.locked
```

Вычисляется на сервере в каждом GET handler'е (`requirements.ts`, `export.ts`, `guest-links.ts`) после `findMany/findUnique` перед отправкой. Helper `computeIsLocked(req)` в `apps/api/src/lib/requirement.ts`. Не кэшируется. Frontend никогда не вычисляет сам.

### Error codes

```typescript
// shared
export const ApiErrorSchema = z.object({
  error: z.string(),      // machine code (snake_case)
  message: z.string(),    // human text
  details: z.record(z.unknown()).optional(),
});
```

| Code | HTTP | Details |
|---|---|---|
| `requirement_locked` | 409 | `{ reason: 'milestone'\|'individual', milestoneId?, unlockHint }` |
| `milestone_has_unready_requirements` | 400 | `{ unreadyIds, unreadyStatuses }` |
| `hard_cap_exceeded` | 409 | `{ cap, wouldBe }` |
| `invalid_status_transition` | 400 | `{ from, to, allowed }` |
| `not_lockable_status` | 409 | `{ status, allowed }` |
| `cannot_lower_cap_below_accepted` | 409 | `{ requested, currentAccepted }` |

## State Machine

```
                    [draft]
                       │ user: start work
                       ▼
                   [active] ◄───────┐ unlock milestone
                    │   │           │
                    │   └─ pause    │
                    ▼               │
               [in_progress]        │
                    │               │
                    │ ready         │
                    ▼               │
                 [review] ──────────┼─ lock event (req OR milestone)
                    │    │          │             ↓
                    │    └─ reject  │        [accepted]
                    │               │             │
                    │               └─────────────┘
                    ▼
                [rejected]
                    │ reopen
                    ▼
               [archived] ← any status (soft delete)
```

**Legal manual transitions (PATCH status):**
- `draft → active | archived`
- `active → in_progress | review | rejected | archived`
- `in_progress → review | active | rejected | archived`
- `review → active | rejected | archived` (не `→ accepted` напрямую — только через lock)
- `rejected → review | archived`
- `archived → draft` (restore)

**Lock-triggered only:**
- `review → accepted` (при lock).
- `accepted → review` (при unlock).

**Forbidden:**
- `accepted → *` напрямую через PATCH (только через unlock).
- `draft | active | in_progress → accepted` напрямую.

`lockedAt` — ортогональный флаг, не статус.

## Migration Plan

### Prisma migration `20260416_foundation_status_unification`

```sql
-- 1. Нормализация унаследованных значений (defensive)
UPDATE "Requirement" SET status = 'active' WHERE status IN ('pending', 'todo');
UPDATE "Requirement" SET status = 'archived' WHERE status IN ('deferred', 'cancelled');
UPDATE "Requirement" SET status = 'review' WHERE status IN ('in_review', 'needs_review');
UPDATE "Requirement" SET status = 'draft' WHERE status NOT IN (
  'draft','active','in_progress','review','accepted','rejected','archived'
);

-- 2. Index для hard cap и фильтров
CREATE INDEX IF NOT EXISTS "Requirement_status_milestoneId_idx"
  ON "Requirement"(status, "milestoneId");

-- 3. CHECK constraint
ALTER TABLE "Requirement" ADD CONSTRAINT "Requirement_status_check"
  CHECK (status IN ('draft','active','in_progress','review','accepted','rejected','archived'));
```

### Seed replacement

`apps/api/prisma/seed.ts` переписывается (старая версия удаляется).
- Идемпотентен: `upsert` demo user, `deleteMany` projects owned by demo user, затем recreate.
- Экспортирует `seedDogfoodProject(prisma, ownerId)` для переиспользования в тестах.

### Rollback

MVP-подход: если что-то пошло не так — `pnpm db:push --force-reset && pnpm db:seed`. Миграция безопасна (не теряет данные), но не автоматически reversible.

## Dogfood Seed Design

### Три проекта в seed v2

**1) «megaProduct MVP»** (owner: `demo@megaproduct.app`)
Источник данных: `docs/research/archive/consolidation/final_prd.md` + решения текущего брейнсторма.
- ~20 requirements покрывающих 4 sub-projects (Foundation / CRUD / Discovery / Roadmap).
- Milestones:
  - `v0 Foundation Fix` — **locked**, hardCap=7, 7 accepted req.
  - `v1 CRUD Completion` — unlocked, hardCap=10.
  - `v2 Discovery & Depth` — unlocked, hardCap=10.
  - Backlog (не-milestone reqs).
- Статусы: 3× draft, 4× active, 2× in_progress, 3× review, 7× accepted, 1× rejected («project-level lock — решили не делать сейчас»).
- Edges: `depends_on` вертикаль (enum → lock → edit-guard → seed). `refines` от high-level goals → sub-tasks.

**2) «Todo App MVP»** — классический пример (сохраняем существующий, но статусы приведены к канону).

**3) «E-commerce Checkout Redesign»** — пример early-stage проекта, все req в draft/active, нет locked milestones. Демо «чистого листа».

### Integration fixture

`apps/api/test/fixtures.ts`:
```typescript
export async function seedDogfoodProject(
  prisma: PrismaClient,
  ownerId: string
): Promise<{ projectId: string, milestones: {...}, reqs: {...} }>;
```

Используется и в `seed.ts`, и в integration tests. Тесты вызывают и проверяют поведение на реальной фикстуре. Защита от drift между seed и test data.

## TDD Test Plan (порядок работ)

Vertical slicing: каждый шаг проходит red → green → refactor до перехода к следующему.

### Шаг 1: Shared status module (~1 день)
- **Red:** `packages/shared/test/status.test.ts` — 10+ тестов: Zod parse accepts/rejects, `canLockRequirement`, `transitionOnLock/Unlock`, `isValidTransition`.
- **Green:** `packages/shared/src/status.ts`.

### Шаг 2: Prisma migration + seed v2 (~1 день)
- **Red:** `apps/api/test/seed.test.ts` — проверки: 3 проекта у demo user, 20+ req, 0 статусов вне канона, v0 залочен с 7 accepted, версии созданы.
- **Green:** migration SQL + seed rewrite + fixtures.

### Шаг 3: Individual requirement lock (~0.5 дня)
- **Red:** `apps/api/test/requirement-lock.test.ts`:
  - POST /lock на draft/active/in_progress → 409 `not_lockable_status`.
  - POST /lock на review → 200, status=accepted, lockedAt != null, RequirementVersion записана.
  - POST /unlock на locked individually → 200, status=review.
  - POST /unlock если req в locked milestone → 409.
  - Non-owner → 403.
- **Green:** routes в `requirements.ts`.

### Шаг 4: Edit guard (~0.5 дня)
- **Red:** `apps/api/test/lock-guard.test.ts`:
  - PATCH title на locked → 409 `requirement_locked`.
  - PATCH status=archived на locked → 200.
  - PATCH status=review на locked → 409 (accepted → review only через unlock).
  - DELETE на locked → 409.
  - POST /edges когда from или to в locked → 409.
- **Green:** `lock-guard.ts` + инъекция в routes.

### Шаг 5: Milestone lock semantics (~1 день)
- **Red:** `apps/api/test/milestones.test.ts` (новый файл):
  - lock с draft-req → 400 `milestone_has_unready_requirements`.
  - lock где review_count + accepted_count > hardCap → 409 `hard_cap_exceeded`.
  - lock с mixed [review, accepted, rejected] → 200, review → accepted, rejected остаётся.
  - unlock: accepted без individual lock → review; individually-locked остаётся accepted.
  - PATCH hardCap < current accepted → 409.
  - DELETE locked milestone → 409 «unlock first».
- **Green:** расширение `milestones.ts`.

### Шаг 6: Frontend integration (~1 день)
- **Setup:** добавить `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` в `apps/web/package.json`. Настроить `vitest.config.ts` с `jsdom` environment.
- **Red:**
  - `status-colors.test.ts` — ровно 7 статусов, старые отсутствуют.
  - `RequirementDetail.test.tsx` — на locked req все inputs disabled кроме Archive кнопки.
  - Status dropdown скрывает `accepted` как выбираемый (только через lock).
  - Lock кнопка disabled если status ∉ {review, accepted, rejected}.
  - Error banner появляется на 409 ответе с ссылкой «Unlock milestone».
- **Green:** обновление компонентов (`RequirementDetail`, `RequirementList`, `MilestoneHeader`).

### Шаг 7: Manual smoke (~0.5 дня)
Через браузер с запущенным локальным стеком:
1. Залогин → выбрать «megaProduct MVP» (dogfood).
2. Найти req в review → открыть → нажать Lock → убедиться status=accepted, lockedAt показан.
3. Попытаться edit title → видеть 409 error banner с CTA.
4. Unlock req → edit работает снова.
5. Milestone v1: перевести все req в review → Lock milestone → все в accepted.
6. Edit любого → 409 с «unlock milestone first».
7. Export locked_only → включает все accepted + rejected из v0 и v1.
8. Guest link → показывает только залоченный scope.

### Test infrastructure deltas

- `apps/web/test/setup.ts` — новый файл.
- `apps/web/vitest.config.ts` — новый, `environment: 'jsdom'`.
- `apps/web/package.json` — dev deps: `@testing-library/react@^16`, `@testing-library/jest-dom@^6`, `jsdom@^25`.
- `apps/api/test/fixtures.ts` — shared fixtures.

## Error Handling & Edge Cases

1. **Concurrent lock milestone + PATCH req:** `$transaction` с `Serializable`. Внутри транзакции повторная проверка guard. Prisma бросит retry error — клиент получит 409 conflict.

2. **Concurrent lock milestone + add edge:** тот же механизм. Edge insert внутри транзакции проверяет `req.milestone.locked`.

3. **DELETE milestone с locked=true:** 409 «unlock first». Без locked — отвязывает req (`milestoneId=null`), не удаляет их.

4. **DELETE project с locked milestones:** cascade delete работает (owner всё равно имеет право уничтожить свой проект). UI confirm modal — вне scope (Sub-project 2).

5. **Guest link на проект без locked milestones:** возвращает пустой список + hint «No locked scope yet». UI показывает graceful empty state.

6. **Rejected req в locked milestone:** `isLocked=false` (флаг не ставится при reject), но PATCH на нём запрещён пока milestone locked — guard по `milestone.locked`. Можно только archive.

7. **Unlock milestone, когда hardCap был уменьшен:** инвариант `accepted ≤ hardCap` поддерживается PATCH hardCap endpoint (409 если нарушится). К моменту unlock инвариант сохранён.

8. **Race: пользователь редактирует req в UI одновременно с lock milestone другим user'ом.** Optimistic UI: frontend держит локальную версию. При save → 409 → banner «Milestone was locked, your edits not saved. Unlock or archive». UX-задача, но API семантика корректна.

## Success Criteria

- [ ] Все 7 шагов TDD прошли red → green.
- [ ] `apps/api/test` — 100% проходят, coverage lock-логики ≥ 90%.
- [ ] Manual smoke по всем 8 пунктам без ошибок.
- [ ] После `pnpm db:push --force-reset && pnpm db:seed` → 3 проекта, 30+ req, v0 залочен с 7 accepted, все статусы валидны.
- [ ] Guest link `locked_only` показывает корректные данные.
- [ ] Export `.json/.md/.csv` с фильтром `locked_only` содержит accepted + rejected из locked milestones.
- [ ] 0 использований захардкоженных статусов-строк в codebase (grep на старые значения `pending`, `deferred`, `in_review` возвращает 0 результатов в `apps/`).

## Open Questions

Нет. Ключевые продуктовые решения зафиксированы, технические детали делегированы исполнению.

## References

- PRD: `docs/research/archive/consolidation/final_prd.md` — user stories и PRD-обещание «Lock the scope. Your AI honors it.»
- Existing schema: `apps/api/prisma/schema.prisma`
- Existing lock endpoint: `apps/api/src/routes/milestones.ts:186-232`
- Existing guest link filter: `apps/api/src/routes/guest-links.ts:154-180`
- Existing export filter: `apps/api/src/routes/export.ts:39-42`
- Status labels inventory: `apps/web/src/lib/status-colors.ts`
- Test infrastructure: `apps/api/test/setup.ts`, `apps/api/test/helpers.ts`
- Project memory:
  - `project_status_enum.md` — финальный enum + rationale
  - `project_dogfood_seed.md` — dogfood принцип
  - `feedback_decision_autonomy.md` — паттерн коллаборации
