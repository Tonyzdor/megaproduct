# ADR-006: Refactor Everything — Architectural Cleanup and UX Simplification

**Date**: 2026-04-17
**Phase**: Post Foundation Fix, pre-feature-build
**Status**: Accepted (self-approved; user explicitly authorised autonomous mode for this meta-task)

## Context

After Foundation Fix (commit `3eba674`, tag `foundation-fix-complete`) все критические semantic-баги закрыты: статус-enum унифицирован, двухуровневый lock работает, кэскад `review → accepted` на place. 88 тестов зелёные, tsc clean.

User перед сном попросил автономный мета-рефакторинг: «пересмотрел весь продукт… рефакторь абсолютно все части продукта… займись улучшением интерфейса… Сократить количество элементов управления».

Запущены 3 parallel audit-subagents. Найдено:

### Backend
1. `getOwnedProject` продублирован в 5 route-файлах (requirements, milestones, edges, export, guest-links) — одинаковая логика, одинаковый error shape, нет shared lib.
2. Паттерн `if (error === 'not_found') return 404; if (error === 'forbidden') return 403` — ~18 раз повторён вручную, по одному на каждый mutation-endpoint.
3. `req.params as { projectId: string }` — 25+ `as`-cast-ов вместо Zod-validated params.
4. `prisma.requirementVersion.create(...)` с ручным инкрементом `versionNumber` — скопирован 5 раз в requirements.ts, racy (read-then-write без Serializable-tx).
5. `cascadeReqStatus` в milestones.ts делает N+1 update при cascade — приемлемо для MVP, но заметим.
6. **Bug**: `RequirementType` в shared (`user_story|functional|acceptance_criterion|constraint|decision`) расходится с Zod enum в requirements.ts (`user_story|functional|non_functional|constraint`). Correctness problem — API отвергнет `acceptance_criterion` и `decision`, но примет `non_functional` (который не в shared).
7. В milestones.ts unlock-inside-locked-milestone 409 inline, не через `respondWithLockError`.
8. `confidence: z.string().optional()` в updateRequirementBody — слишком свободно.
9. `requireAuth` проглатывает JWT-errors без логирования.

### Frontend
1. `SharedProject.tsx` содержит локальный `STATUS_CONFIG` — дублирует `lib/status-colors.ts`. Пофикшен частично (Foundation Fix), но не импортирует из shared.
2. Локальный `Requirement` interface определён в 3 файлах (`ProjectDetail.tsx`, `SharedProject.tsx`, `RequirementList.tsx`) — каждый со своим набором полей. Расходится.
3. `RequirementList.tsx` не использует `isLocked` (нет lock-indicator в списке — только в детали).
4. `getStatusStyle` в status-colors.ts silently падает на fallback при неизвестном статусе — нет warn.
5. 3 разных error-banner стиля (в RequirementDetail, MilestoneHeader, ExportPanel). Нет общего `<ErrorBanner>` компонента.
6. `SharedProject.tsx` использует raw `fetch` — не через `apiFetch`/`useQuery`.
7. `ExportPanel.tsx` (432 LOC) — god-component. Использует `useState`/`useEffect` для data, обходит TanStack Query. Смешивает Download + Share.
8. `RequirementDetail.tsx` (582 LOC) — god-component: content edit, status switch, lock, milestone, delete, version history, guard banners — всё в одном.
9. Archive-button не подтверждает действие.
10. Disabled dropdowns без tooltip — пользователь не понимает, почему не кликается.
11. В `ExportPanel` drawer нет focus-trap / `aria-modal`.

### UI/UX
1. `Dashboard.tsx` — dead pass-through: ренедрит header + `<Navigate to="/projects" />`. Бесполезный hop.
2. `Landing.tsx` использует `useEffect(() => navigate(...))` вместо `<Navigate>` component — antipattern, вызывает лишний render.
3. `App.tsx` не имеет catch-all `*` route — битые URL показывают blank.
4. Top-bar в ProjectDetail имеет email, avatar, logout, export, view-toggle — 5 элементов управления. Можно свернуть identity в avatar-menu (2 controls → 1).
5. Милestone-chip имеет 2 кнопки "Lock/Unlock" — можно сложить в kebab-menu.
6. В deep-UI есть "0 AC" counter и AC placeholder — фича не реализована, placeholder вводит в заблуждение.
7. Status badges в 3 стилях: dot+label (SharedProject), background pill (RequirementList), border-ring (GraphView для review). Нужна одна функция.
8. Button palette ad-hoc — где-то `bg-violet-600`, где-то `border border-slate-700`, без design tokens.
9. h2 в UI кликабелен как filter — но не `<button>`, a `<h2 onClick={}>`, нарушает a11y.

## Options Considered

### Option A: Big-bang rewrite
Переписать апп с нуля на новом frontend stack (Remix + tRPC), унифицировать backend.

- Pros: максимальная чистота; можно заложить дизайн-систему с нуля.
- Cons: высокий риск регрессов; foundation fix только что стабилизировал semantic; плохая ROI; user просит refactor не rewrite.

### Option B: Tiered incremental refactor (selected)
Три tier-а, каждый ships сам по себе, коммит за коммитом, tests green throughout:

**Tier 1 — High-impact, low-risk, clear wins**
1. Fix `RequirementType` drift (correctness bug).
2. Extract `getOwnedProject` → `apps/api/src/lib/authz.ts` + unified 404/403 handler.
3. Zod `params`/`querystring` schemas + `validateParams` helper → убрать 25+ `as`-cast-ов.
4. Unify 3 local `Requirement` interfaces → import from `@megaproduct/shared`.
5. Delete dead code: Dashboard pass-through, Landing useEffect-navigate, "0 AC" counter, AC placeholder.
6. Add catch-all `<NotFound>` route.
7. Shared `<ErrorBanner>` component — унифицирует 3 стиля.
8. `SharedProject.tsx` импортирует shared STATUS_CONFIG + status-colors.
9. `getStatusStyle` — warn на unknown status.
10. `requireAuth` — структурированный 401 с reason.
11. Milestone unlock-inside-locked-milestone → `respondWithLockError`.
12. `writeRequirementVersion` helper + Serializable-tx для version increment.

**Tier 2 — Structural, medium risk**
13. `RequirementDetail.tsx` (582 LOC) → slot components: `ReqHeader`, `ReqBody`, `ReqMeta`, `ReqLockPanel`, `ReqVersionHistory`. + `useRequirementMutation` hook.
14. `ExportPanel.tsx` (432 LOC) → split into `<DownloadPanel>` и `<SharePanel>` с kebab-trigger на top-bar. TanStack Query replaces useState/useEffect.
15. `RequirementList` показывает lock-indicator.
16. Status-badge unification: `<StatusBadge variant="dot"|"pill"|"ring">` в одном компоненте.
17. Unified button-palette: `<Button variant="primary"|"secondary"|"ghost"|"danger">` с токенами.
18. UI-action: h2-as-filter → правильный `<button>`.

**Tier 3 — UX polish (reduce controls)**
19. Top-bar: identity → `<UserMenu>` avatar-popup (5 controls → 2).
20. Milestone-chip: Lock/Unlock → kebab (2 buttons → 1 menu-item).
21. Archive-button → `<ConfirmDialog>`.
22. Disabled dropdowns → `<Tooltip>` explaining why.
23. ExportPanel drawer → `<Drawer>` with focus-trap + `aria-modal="true"` + ESC to close.

- Pros: low-risk incremental; tests catch regressions; user просил «все элементы»; each tier shippable independently; fits subagent-driven-development workflow.
- Cons: time investment; can stop at Tier 2 and still call it done.

### Option C: No refactor — ship features instead
Оставить tech debt как есть, idти на v2 features (AC entity, graph editing, etc).

- Pros: faster time to more features.
- Cons: compounding debt; user явно попросил refactor; foundation стабилен только для enum/lock, остальное — копипаст и god-components.

## Decision

**Option B — tiered incremental refactor.**

Scope: all three tiers, executed via `superpowers:subagent-driven-development`. Plan: `docs/plans/2026-04-17-refactor-everything.md`.

Success criteria:
- **Tier 1**: 0 duplicated `getOwnedProject`, 0 `as`-cast for route params, 0 drift between shared and Zod enums, 0 dead components.
- **Tier 2**: RequirementDetail ≤ 250 LOC, ExportPanel split ≤ 200 LOC each, single `<StatusBadge>` and `<Button>` component.
- **Tier 3**: top-bar has ≤ 3 visible controls (project-name, view-toggle, avatar-menu), all destructive actions are confirmed, all disabled controls have tooltips, drawer has focus-trap.

Tests must remain green throughout (currently 88 passing). Each task commits independently. Each tier gets its own end-of-tier integration smoke.

## Rationale

- **Incremental over big-bang**: foundation fix just shipped; risk appetite is low for structural rewrites; tiered approach keeps `master` always green.
- **Tier 1 first (correctness bugs before polish)**: `RequirementType` drift is a real correctness issue; param cast removal hardens API; dead code removal reduces surface area before structural refactor.
- **Tier 2 before Tier 3**: god-components need splitting before UX polish touches them (otherwise we polish code we're about to delete).
- **Tier 3 addresses user's explicit ask**: «Сократить количество элементов управления».
- **Subagent-driven-development**: user is asleep; each task is well-scoped; fresh subagent per task keeps context clean; two-stage review (spec + quality) catches regressions without human-in-the-loop.

## Consequences

1. **Plan file**: `docs/plans/2026-04-17-refactor-everything.md` — comprehensive task-by-task execution.
2. **Commit discipline**: one logical change per commit; tests green after each commit; no batch commits.
3. **`@megaproduct/shared` grows**: STATUS_CONFIG, PRIORITY_CONFIG, EDGE_CONFIG, RequirementType schemas move there.
4. **New files**:
   - `apps/api/src/lib/authz.ts` — `getOwnedProject`, `respondWithAuthError`.
   - `apps/api/src/lib/validate.ts` — Zod params/querystring helper.
   - `apps/api/src/lib/versions.ts` — `writeRequirementVersion` with Serializable-tx.
   - `packages/shared/src/requirement-type.ts` — canonical `RequirementType` Zod schema.
   - `packages/shared/src/status-config.ts` — `STATUS_CONFIG`, `PRIORITY_CONFIG`.
   - `apps/web/src/components/ErrorBanner.tsx`.
   - `apps/web/src/components/Button.tsx`.
   - `apps/web/src/components/StatusBadge.tsx`.
   - `apps/web/src/components/Drawer.tsx`.
   - `apps/web/src/components/ConfirmDialog.tsx`.
   - `apps/web/src/components/Tooltip.tsx`.
   - `apps/web/src/components/UserMenu.tsx`.
   - `apps/web/src/components/KebabMenu.tsx`.
   - `apps/web/src/components/NotFound.tsx`.
   - `apps/web/src/components/RequirementDetail/` — directory with split components.
   - `apps/web/src/components/export/` — `DownloadPanel.tsx`, `SharePanel.tsx`.
5. **Deletions**:
   - `apps/web/src/pages/Dashboard.tsx` (dead pass-through).
   - "0 AC" counter + AC placeholder — inline removal.
   - Legacy local `STATUS_CONFIG`/`PRIORITY_CONFIG` blocks.
6. **Breaking impact**: none. API contracts preserved. UI-visible behaviour: fewer controls, tooltips on disabled states, confirm-dialog on destructive — all strict improvements.
7. **Time budget**: ~23 tasks, autonomous execution, user reviews on awaken.
8. **Abort condition**: if any Tier 1 task creates regression that can't be fixed in one follow-up, halt and escalate via morning summary.

## Related

- Foundation Fix plan: `docs/plans/2026-04-16-foundation-fix.md` (complete).
- Spec: `docs/specs/2026-04-16-foundation-fix-design.md`.
- ADR-001 — hybrid strategy.
- User directive: "пересмотрел весь продукт... рефакторь абсолютно все части продукта... займись улучшением интерфейса... Сократить количество элементов управления".

## User Assurance

User явно дал autonomous mode на мета-задачу: "Я ложусь спать, поэтому я хочу, чтобы ты дальше продолжал работать полностью в автономном режиме".

ADR-006 documents:
- Options considered
- Rationale for tiered approach
- Concrete success criteria per tier
- Consequences including new files and deletions
- Abort condition

User reviews полный результат утром через `git log --oneline foundation-fix-complete..HEAD` + `docs/plans/2026-04-17-refactor-everything.md`.
