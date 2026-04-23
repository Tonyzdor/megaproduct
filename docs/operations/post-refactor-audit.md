# Post-Refactor Audit — 2026-04-17

> **Read-only assessment** of every UI surface and key API route after `refactor-complete`.
> No code changed. No commits. This document exists purely for morning triage.

**Source tag:** `refactor-complete` (commit `a054415`)
**Tests green:** 116 (38 shared / 22 web / 56 api) · `tsc --noEmit` clean
**Method:** Read each file, note what would improve with a further pass. Scaled by impact × effort.

---

## Executive view

The refactor achieved the bedtime directive's primary goal: **fewer controls, clearer surfaces, tested primitives**. Top-bar went from 5 controls to 3. `RequirementDetail` god-component is gone. UI primitives (Button, badges, Drawer, ConfirmDialog, Tooltip, KebabMenu, UserMenu) are now consistent building blocks.

**What the refactor did NOT touch:**
1. `GraphView` specialized Cytoscape integration (244 LOC, flagged deferred).
2. API route organization (`export.ts` 377 LOC, `requirements.ts` 361 LOC).
3. Version history UI (dropped from Tier 2 split, endpoint intact).
4. Landing page content (minimal since initial commit).
5. Archived-state surface, search, keyboard shortcuts — never had them.

Three themes for the next pass, in priority order:
1. **Safety holes** — milestone unlock has no confirmation, no "Delete project", no undo on delete requirement.
2. **Scale readiness** — no search or filter beyond milestone; `GraphView` rebuilds cytoscape on every data change, losing zoom/pan.
3. **Marketing surface** — Landing is a headline + CTA; shipping to users needs a screenshot, demo, and social proof.

---

## Per-surface notes

### 1. `Projects.tsx` (99 LOC) — project list

Good post-refactor: `UserMenu` added, `+ New project` uses `Button` primitive, inline create-form validates non-empty name.

Punch list:
- **No delete/archive button** on project cards. Users who test-drive will accumulate dead projects with no exit. S.
- **Inline create form overlays the list** at the top — disorienting when list is long. Drawer or modal would read better. XS.
- **No sort or search** — list is ordered by backend default (updatedAt desc, probably). XS control, S data hookup.
- **No empty card hover preview** — hovering a card gives border glow but no hint about what's inside (requirement count is shown, that's fine, but no last-touched-at). XS.

### 2. `ProjectDetail.tsx` (266 LOC) — main workspace

Post-refactor the top bar is clean (name + ViewToggle + KebabMenu + UserMenu). Left-right split works.

Punch list:
- **No requirement search/filter** inside the project. At 50+ reqs the list becomes a scroll-fest. M (input + fuzzy match on title+tags).
- **`EmptyDetail` is text-only** — when nothing selected, user sees "No requirement selected". A prominent `+ Create requirement` button would halve the steps for new users. XS.
- **Drawer tabs visually flat** — the tab header inside the Drawer uses pill buttons that look like regular buttons, not a tabbed toolbar. Cosmetic. XS.
- **Loading states silent** — `projectLoading` shows "Loading project..." but milestone/requirement fetches are silent. On slow networks the list appears empty then pops. Add skeletons. S.

### 3. `SharedProject.tsx` (205 LOC) — guest read-only view

Functional, grouped by milestone with a progress bar. Decent for stakeholder review.

Punch list:
- **No search/filter for guests** — same scale concern. S.
- **Fixed-bottom footer** ("Powered by megaProduct") covers the last row when list is short. Change to non-fixed after a min-height, or add bottom padding equal to footer height. XS.
- **Status shown twice per row** — dot (variant="dot") AND badge next to priority. Pick one. XS.
- **No link-to-requirement modal** — guest sees titles + status + link count, but can't click to see description. For "all_with_status" scope, revealing description should be an option. M.

### 4. `Landing.tsx` (35 LOC) — marketing

Intentionally minimal: one headline, one CTA. Copy is strong ("Lock the scope. Your AI honors it.").

Punch list (growth, not tech-debt):
- **No product screenshot** — the visual payload of graph view is the whole selling point for H1; show it. S (asset + img tag).
- **No second CTA / demo link** — "See a demo project" with a pre-seeded read-only share-link would convert curious visitors. M.
- **No social proof placeholders** — even "built in public, join the discussion" with a GitHub link would help. XS.
- **Cannot delete a landing bug** — not relevant: minor content decision.

### 5. `RequirementDetail/index.tsx` (92 LOC) — composed detail view

Excellent after Tier 2 split. Composer is pure wiring; each slot is focused.

Punch list:
- **Version history UI dropped** — `RequirementDetail` used to show an always-visible accordion of versions. Now the endpoint is live but no UI surface. Re-add as a modal or a collapsible tab. M.
- **No breadcrumb or milestone link** inside detail — user sees title but not which milestone it belongs to unless they check `ReqMeta`. XS.
- **Delete button at bottom not sticky** — on tall descriptions the user scrolls past everything to find delete. Move to `ReqHeader` kebab or keep-sticky footer. XS.

### 6. `GraphView.tsx` (244 LOC) — Cytoscape canvas

Works, but has real tech debt behind the visual.

Punch list:
- **Full re-init on every data change** (lines 35–217). The `useEffect` depends on `[nodes, edges]`; every requirement edit rebuilds the graph, losing zoom/pan/layout. Switch to diffed `cy.add` / `cy.remove` updates with a separate "layout" trigger. **H impact for power users, M–L effort.**
- **No toolbar** — no reset-view, no fit-to-screen, no layout selector, no legend. Scroll-wheel is the only zoom. M.
- **Fixed font-size 11px** — large graphs become unreadable when zoomed out. Scale labels with zoom level via `cy.on('zoom', …)`. S.
- **No keyboard navigation** — tabindex, arrow keys to traverse, Enter to select. A11y + power-user gap. M.
- **Legend missing** — edge types have colors (violet parent_of, red blocks, etc.) but no key. Users must infer. XS visual + S content.

### 7. `RequirementList.tsx` (196 LOC) — left panel list

Good post-refactor: lock icon visible, grouped by milestone.

Punch list:
- **Inline `RequirementItem` component** — could be extracted for testability and to keep the main file under 150 LOC. XS.
- **Quick-add placeholder disappears on type** — standard textbox behavior, but first-time users won't know Enter creates; add a permanent `↵ to create` hint to the right of the input. XS.
- **Status dot uses `title` attr only** — HTML title shows on hover but not focus. Wrap in Tooltip for consistency with lock indicator. XS.
- **No drag-to-reorder** — requirements have implicit order (position field? needs check) but no affordance. Could add in Tier 3.5 if ordering matters. M.

### 8. `MilestoneHeader.tsx` (129 LOC) — milestone chip bar

Post-refactor the per-chip kebab works. Lock/unlock is one kebab item.

Punch list:
- **No confirmation on unlock** (line 115) — clicking "Unlock milestone" from the kebab fires the mutation immediately. Unlocking a locked milestone is a material action (re-opens editability, invalidates the "scope lock" promise). Wrap in `ConfirmDialog` with wording "Unlock milestone? This allows further edits to its requirements." **XS effort, H safety value.**
- **Chip overflow hidden scrollbar** — `overflow-x-auto` scrolls but no scrollbar-styling, users on narrow screens may not realize they can scroll. S (add thin scrollbar or fade gradient on edges).
- **No "Create milestone" button** — milestones must be created via API; UI has no affordance. M (modal + mutation).
- **Cap display "X of Y max"** — the pill always shows count/cap. When count is well below cap the pill is noise. Consider showing cap only when near it (≥75%). XS.

### 9. Export panels (`DownloadPanel` + `SharePanel`)

Not re-read in this audit; tests green, worked correctly after Tier 2 split. Deferred fixes captured in `REFACTOR_SUMMARY.md`.

### 10. API routes

Three files above the 200 LOC guide:
- `apps/api/src/routes/export.ts` (377) — organized by format. Could split per-format (`/export/claude-md`, `/export/cursorrules`, etc.) into `routes/export/` directory. Cosmetic, not urgent.
- `apps/api/src/routes/requirements.ts` (361) — organized by endpoint. Clear concern boundaries.
- `apps/api/src/routes/milestones.ts` (303) — contains lock/unlock logic. Could extract `lockMilestone` / `unlockMilestone` handlers into `api/src/services/milestone-lock.ts`. Test coverage already exists; refactor would be behavior-preserving. S.

Not blockers; refactor-complete tag stands.

---

## Thematic cross-cutting issues

### Safety holes

| # | Surface | Issue | Effort | Severity |
|---|---------|-------|--------|----------|
| S1 | MilestoneHeader | No confirm on unlock | XS | H |
| S2 | Projects | No delete project | S | M |
| S3 | RequirementDetail | No undo on delete requirement (only ConfirmDialog) | M | M |
| S4 | MilestoneHeader | No confirm on bulk status changes (if added later) | — | — |

### Scale readiness

| # | Surface | Issue | Effort | Severity |
|---|---------|-------|--------|----------|
| SC1 | RequirementList | No search/filter | M | H |
| SC2 | SharedProject | No search/filter | S | M |
| SC3 | GraphView | Full re-init on data change loses viewport | M–L | H (power users) |
| SC4 | RequirementList | No sort or group-by options beyond milestone | M | M |

### A11y

| # | Surface | Issue | Effort | Severity |
|---|---------|-------|--------|----------|
| A1 | GraphView | No keyboard nav | M | H (blind users locked out) |
| A2 | Status dot in RequirementList | `title` attr, not Tooltip | XS | M |
| A3 | Lock emoji | Emoji vs SVG with `aria-label` | XS | L |
| A4 | Drawer | Close affordance needs verification (not re-read) | XS audit | — |

### Growth / marketing

| # | Surface | Issue | Effort | Severity |
|---|---------|-------|--------|----------|
| G1 | Landing | No product screenshot | S | H (conversion) |
| G2 | Landing | No demo link / pre-seeded share | M | M |
| G3 | Landing | No social proof | XS | L |

### Missing features (schema supports, UI doesn't)

| # | Area | Issue | Effort |
|---|------|-------|--------|
| M1 | Version history | Endpoint live, no UI | M |
| M2 | Archived requirements | Schema supports, no filter/view | S |
| M3 | Milestone CRUD UI | Creation/edit only via API | M |
| M4 | Requirement type badge | Dropped in Tier 2 trim, schema has it | XS |
| M5 | Keyboard shortcuts (Cmd+K search, J/K nav) | Nothing global | M |

---

## Recommended next passes (pick 1–2, don't do all)

**Option A — Safety polish** (XS–S, ~1 hour)
- S1: unlock-milestone confirm dialog.
- SC2: guest-view search input (fuzzy-match by title).
- A2/A3: Tooltip on status dot, SVG instead of emoji lock.
- **Why:** low-risk, reversible, removes two sharp edges for early adopters.

**Option B — Scale readiness** (M, half-day)
- SC1: requirement search (title + tags) in left panel.
- SC4: sort/group-by controls.
- **Why:** the moment a user adds ≥30 reqs the UI degrades; blocks dogfood scaling.

**Option C — GraphView overhaul** (L, full day)
- SC3: diffed cytoscape updates.
- GraphView toolbar + legend + zoom-aware labels.
- A1: keyboard nav.
- **Why:** graph-first is H1, the central selling hypothesis; poor graph UX undermines the thesis.

**Option D — Launch prep** (M, ~4 hours)
- G1/G2: landing screenshot + demo-link.
- M1: version history as a modal on detail view.
- **Why:** converts "dogfood-ready" to "show-to-users-ready".

**Option E — Tier 4 polish grab-bag** (S each, ~30 min each)
- Pick any 3–5 XS/S items from the tables above that annoy you in real use.

---

## Known-good things worth preserving

Not every surface needs more work. These read well and should stay:
- Top-bar: 3 controls + avatar. Don't add back email/logout as separate items.
- `RequirementDetail` composer: stays 92 LOC, all logic lives in slots + `useReqMutation`.
- `ConfirmDialog` primitive: used in delete requirement, add to unlock-milestone, avoid bespoke modals.
- `LockedHint` pattern: conditional-wrap Tooltip. Reuse for other disabled-state explanations (e.g., "Can't create — milestone full").
- `Tooltip` with optional `className`: handles both inline and block layouts.
- Shared Button / StatusBadge / PriorityBadge: don't let per-page styling creep back in.

---

## What is explicitly NOT a problem

- `apps/api/src/routes/export.ts` at 377 LOC — organized by format, readable.
- `apps/api/src/routes/requirements.ts` at 361 LOC — one logical section per endpoint.
- Light dark-mode palette — consistent dark-theme, no dual-mode toggle needed for dogfood.
- 116 tests — adequate coverage for current surface; don't add mechanical tests without user-visible behavior to protect.
- Small Landing page — appropriate for closed-beta phase; upgrade when the funnel matters.

---

*This audit is read-only. No files touched. Next step is user's call.*
