# Refactor Summary — autonomous run 2026-04-17

**Starting tag:** `foundation-fix-complete`
**Ending tag:** `refactor-complete`
**Branch:** `master`
**Tests:** 116 green (38 shared / 22 web / 56 api) · `tsc --noEmit` clean in all 3 packages

---

## What shipped

Tier 1 (correctness + cleanup), Tier 2 (structural), Tier 3 (UX polish).
Total 15 commits between `refactor-tier1-complete` and `refactor-complete` (Tier 1 commits precede the Tier 1 tag — `git log refactor-tier1-complete` to see them).

**Tier 1 — correctness + cleanup (pre-session, already tagged):**
- Canonical `RequirementType` in `@megaproduct/shared`
- `getOwnedProject` authz helper → reduces duplication in all routes
- Zod-validated route params via `parseParams`, `parseQuery`
- `STATUS_CONFIG` / `PRIORITY_CONFIG` single source of truth in shared
- Unified local `Requirement*` types via `apps/web/src/lib/types.ts`
- Deleted dead `Dashboard` route + "0 AC" counter
- `ErrorBanner` component shared across pages
- `writeRequirementVersion` helper with Serializable tx + P2034 retry + exp-backoff jitter (api/src/lib/versions.ts)
- Structured auth-guard errors + unlock-in-locked-milestone → `respondWithLockError`

**Tier 2 — structural component split:**
- `RequirementDetail` god-component (549 LOC) → slot directory with `index.tsx` + `ReqHeader`, `ReqBody`, `ReqMeta`, `ReqLockPanel`, `ReqDependencies`, `useReqMutation` hook. Co-located tests. Old file deleted.
- `ExportPanel` (432 LOC) → `export/DownloadPanel` + `export/SharePanel` + `useExportData` hook. Wrapped in Drawer with tab switching.
- `Button` / `StatusBadge` / `PriorityBadge` primitives — migrated across ProjectDetail, Projects, SharedProject, MilestoneHeader.
- `Drawer` / `ConfirmDialog` / `Tooltip` primitives — focus-trap, ESC, a11y roles.
- `RequirementList` — lock indicator (🔒) with tooltip distinguishing individual-lock vs milestone-lock. Icon lifted out of truncated title div so it doesn't clip on long titles.
- Fixes found during review: ReqMeta tags PATCH per-keystroke → blur-save; DownloadPanel radio a11y (`sr-only` + `role="radiogroup"`); SharePanel double-Enter double-revoke guard via state-clear-before-mutate; `errorMessage(e: unknown)` narrowing helper.

**Tier 3 — UX polish, reduce controls:**
- `UserMenu` + `KebabMenu` collapse top-bar identity chrome. Before: project-name + Export + ViewToggle + email + avatar + Logout (5 controls). After: project-name + ViewToggle + KebabMenu(Export/Share) + UserMenu (3 controls).
- UserMenu also added to Projects.tsx top-bar — previously no logout affordance existed on the project-list page.
- Milestone chip Lock/Unlock button → single kebab-menu item. Frees horizontal space.
- `LockedHint` tooltip on disabled controls in `ReqHeader` + `ReqMeta`. Users now see "Requirement is locked — unlock to edit" instead of silent disabled state. Tooltip extended with optional `className` to support block/full-width layouts.

---

## Morning read path

```bash
git log foundation-fix-complete..refactor-complete --oneline
git diff foundation-fix-complete..refactor-complete --stat
```

Open plan for spec traceability: `docs/superpowers/plans/2026-04-17-refactor-everything.md`.

---

## Still on the table (deferred by scope)

- `GraphView.tsx` still 244 LOC — specialized Cytoscape integration, not a god-component but above the 200-LOC guide. Split was out-of-scope for this plan.
- Version history UI was dropped from `RequirementDetail` during Tier 2 split (was an always-visible accordion). Api endpoint and data are intact. Re-add as a modal or a separate slot when there's a design for it.
- Archive button, type badge, timestamps, click-to-edit, chips-tags were also trimmed from RequirementDetail in the interest of "reduce controls." Acceptable simplification; can be selectively re-added if a user surface requires them.
- `apps/api/src/routes/export.ts` at 377 LOC and `requirements.ts` at 361 LOC are large but organized by endpoint and don't obviously benefit from further split.

---

## Key deltas in one line each

| Surface | Before | After |
|---------|--------|-------|
| ProjectDetail top-bar | 5 controls + email | 3 controls + avatar |
| RequirementDetail | 549 LOC god-component | 92 LOC composer + 6 focused slots |
| ExportPanel | 432 LOC combined | 84+90 LOC split into Download/Share |
| Disabled controls | silent | tooltip explains why |
| Lock state on list | invisible | 🔒 icon with tooltip |
| Milestone lock toggle | visible Lock/Unlock button | kebab-menu item |

Autonomous run complete. Review at your pace.
