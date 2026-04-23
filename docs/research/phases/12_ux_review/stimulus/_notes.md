# Stimulus Production Notes

## Screens captured (baseline, Phase 12.3)

1. `projects.png` — список проектов (3 seed-проекта)
2. `project_detail_list.png` — megaProduct MVP, list view
3. `requirement_detail.png` — раскрытое требование (Milestone lock with pre-gate and cascade)
4. `project_detail_graph.png` — force-directed graph view, detail pane пустой
5. `milestone_lock_kebab.png` — kebab-меню на locked milestone v0 Foundation Fix

## Observed UX issues (для interview notes)

### issue-001: Kebab-меню на milestone chip кликается в клиппер

Родительский контейнер milestone-bar имеет `overflow-x-auto`, что обрезает абсолютно позиционированное дроп-меню. Видно только узкий слайвер. Временно фикшено в скриншоте через inline-стиль (`overflow: visible`).

Фикс: portal через `react-dom/createPortal` или `position: fixed` + ручное позиционирование.

### issue-002: Селектор статуса в requirement_detail показывает "Draft" для accepted требования

`Milestone lock with pre-gate and cascade` в списке помечен как "Accepted", но в detail view селектор показывает "Draft". Расхождение между list и detail.

Может быть race между optimistic update и initial state, либо неправильный mapping при открытии. Требует проверки.

### issue-003: Нижний ряд orphan-нод в graph view

10+ изолированных нод визуально "прилипли" снизу viewport в одну линию. Это требования без edges. Визуально читается плохо — выглядит как footer-дерево или технический debug.

Альтернатива: группа "Unconnected" в отдельном swimlane или отфильтровать по умолчанию.

---

## Sprint A Day 1-3 delta (2026-04-23 — for sprint_a_reinterview_plan v2)

**State at re-interview time**: Sprint A Day 1-3 non-negotiable window closed. A.9 + T3 UI + T8 UI Phase 1 shipped (commits 304d6d7, 8c1eb90, c3edb57). A.1-A.5 polish tasks **NOT YET SHIPPED** (scheduled Day 4-10). Stimulus screenshots were NOT re-captured for this re-interview — subagents reason from the baseline screenshots above plus the textual deltas below.

### A.9 — Status enum cleanup (SHIPPED 304d6d7)

**What changed**: The 7-status enum `{draft, in_progress, active, review, accepted, rejected, archived}` collapsed to 6 by merging `active` → `in_progress`. Aria/Raj in Phase 12.3 couldn't distinguish "active" from "in_progress"; the split was semantic noise. Everywhere the UI showed "Active" (list status dots, graph node fills, detail status dropdown, StatusBadge), it now shows "In Progress" with the blue-500 fill.

**Behavioural signal for re-interview**: Any persona who in Phase 12 complained about "too many overlapping statuses" or specifically flagged Active/InProgress redundancy should register this as resolved.

**Unchanged**: status promotion flow (Draft → In Progress → Review → Accepted/Rejected/Archived) is still not surfaced in-product. A.4 explainer is NOT shipped yet.

### T3 / A.7 — Milestone-create UI (SHIPPED 8c1eb90, tag `sprint-a-day1-t3-ui`)

**What changed**: `MilestoneHeader.tsx` now renders "+ Add milestone" in two places:

- **Empty state** (when `milestones.length === 0`): primary violet button centered in the empty milestone bar, replacing the old "No milestones yet" dead-text.
- **Populated state** (when milestones exist): small ghost "+ Add" button pinned to the right of the chip row (aria-label="Add milestone"), same row as the milestone chips, `shrink-0` so the chips don't push it off.

Clicking either opens a **right-side Drawer** (`width="md"`, ~420px) titled "New milestone" with fields:

| Field | Type | Required | Default | Helper text |
|---|---|---|---|---|
| `name` | text | Yes | empty | "e.g. MVP, Beta, Q2 Release" |
| `description` | textarea (3 rows) | No | empty | "Optional context for this batch of work" |
| `hardCap` | number | No | 7 | "Max accepted requirements. Default 7 (Miller's law)." |
| `targetDate` | native date picker | No | empty | "Optional deadline" |

Submit: primary "Create milestone" button, disabled while `name.trim()` empty or mutation pending. Cancel: secondary button closes drawer, resets form. Errors surface in an ErrorBanner at the top of the form.

On 201 success: drawer closes, `['milestones', projectId]` query invalidates, new chip appears in the row.

**Feature flag**: `ff_milestone_create_ui` (default ON; can be disabled via `VITE_FF_MILESTONE_CREATE_UI=false`).

**Behavioural signal (Q28)**: Personas should complete milestone creation in <30s without prompting. A persona opening the list view cold should see the "+ Add" control within ~3s; a persona with no milestones should see the primary CTA immediately. Any failure to spot the button → acceptance criterion 1 miss.

### T8 / A.8 — Edge-create UI Phase 1 (SHIPPED c3edb57, tag `sprint-a-day3-t8-ui-phase1`)

**What changed**: `ReqDependencies.tsx` in the `RequirementDetail` pane rewrote from a return-null empty state + hidden section to:

- **Always-visible section** titled "Dependencies" with a right-aligned header button `+ Add dependency` (hidden when requirement is locked).
- **Empty state**: dashed-border card with CTA hint "No dependencies yet. Click + Add dependency above." (was: nothing rendered).
- **Populated state**: unchanged Outgoing/Incoming sections with typed edge pills.

Clicking "+ Add dependency" opens a **right-side Drawer** (`width="md"`) titled "New dependency" with:

- **Direction toggle** (ARIA radiogroup, two buttons: "This → Other" default, "Other → This"). Default is outgoing. Toggle flips which requirement is fromReqId vs toReqId.
- **Target picker**: type-ahead search input (case-insensitive filter on title, excludes current req, top-20 results shown as a scrollable list). Selecting a candidate shows it as a chip with StatusBadge + clear button.
- **Edge type dropdown** (native select): 6 types from `EDGE_CONFIG` — depends_on (default), blocks, relates_to, refines, duplicates, conflicts_with.
- **Description textarea** (2 rows, max 2000 chars): "Optional — why this dependency exists".

Error handling maps server errors to human copy:
- `Circular dependency detected` → "This would create a circular dependency. Pick a different requirement, or use 'relates to'."
- `requirement_locked` → "This requirement is locked. Unlock it to add dependencies."
- Other → server message as-is.

On 201 success: drawer closes, both `['requirements', projectId]` and `['edges', projectId]` queries invalidate, new row appears in Outgoing or Incoming.

Dependencies section in RequirementDetail now also accepts `onSelect` prop — clicking a linked requirement title in the list navigates to it in the same pane.

**Feature flag**: `ff_edge_create_ui` (default ON).

**Deferred to Sprint B (Phase 2)**: drag-to-create edge in the GraphView; no edge authoring entry point from the graph itself yet.

**Behavioural signal (Q29)**: Personas should complete dependency creation in <45s without prompting. Direction toggle should be clear; edge-type dropdown discoverable; cycle error legible. Any failure to locate "+ Add dependency" in a populated Dependencies section → discovery miss.

### What is NOT yet shipped (A.1-A.5 polish — scheduled Day 4-10)

Subagents must NOT assume the following are fixed:

- **A.1 color legend** — no persistent legend yet. Persona complaints about "can't decode status colors" remain valid.
- **A.2 "8 of 7 max" label rewrite** — still shows overflow text on locked v0 Foundation Fix. P16's contradiction flag still applies.
- **A.3 orphan-node cluster treatment** — bottom row of unconnected nodes still lines up as a visual debug footer. P16/P09/P13's orphan flags still apply.
- **A.4 status semantics explainer** — no onboarding tooltip or legend row explains Draft→InProgress→Review→Accepted lifecycle.
- **A.5 status-detail desync fix** — issue-002 not yet fixed.

### Honest framing for subagents

The re-interview measures **only the Day 1-3 non-negotiable window** (A.9 + T3 + T8). This is not a full "Sprint A done" signal. Treat the gate as a checkpoint on the Aria 60-day commitment (R-20) and on the T3/T8 acceptance criteria, plus directional signal for which Day-4+ polish items to prioritise. Personas should continue to feel legend/orphan/status-copy frictions; those are expected lingering negatives.
