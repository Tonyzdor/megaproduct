# UX Specification — Post-Interview Design Requirements

Based on 20 interviews (`interviews.md`). This spec is the INPUT for Pencil redesign.

---

## Screen Map (8 screens for redesign)

| # | Screen | Key decisions from interviews |
|---|--------|-------------------------------|
| 1 | **Three-panel main view** (list + detail + mini-graph) | D1, D2, D6 |
| 2 | **Kanban view** (status columns per milestone) | D3 |
| 3 | **Dashboard** (progress, health, alerts) | P3 Sofia, P5 Priya |
| 4 | **Requirement detail expanded** (full fields + AC + history + deps) | D2, D10, P4 Kim |
| 5 | **AI dual-mode** (inbox + context sidebar) | D4 |
| 6 | **Client view / Guest Link** (baseline diff, simplified) | D7, P2 Jordan |
| 7 | **Force trade-off modal** (refined from v1) | Already exists |
| 8 | **Landing** (refined hero + features) | Already exists |

---

## Screen 1: Three-Panel Main View

```
┌──────────────────────────────────────────────────────────────────┐
│ [logo] megaProduct    [search] [filter presets ▾] [+ new req]    │
│ Milestone: v1 MVP ▾   🔒 3 of 3 max (can change)    [List|Kanban|Graph] │
├───────────────────┬────────────────────────┬─────────────────────┤
│ LEFT PANEL (280px)│ CENTER PANEL (flex)    │ RIGHT PANEL (320px) │
│                   │                        │                     │
│ Epic: Auth ▾      │ Selected req full view │ Mini dependency     │
│  ├ REQ-001 🟢     │ ┌─────────────────┐   │ graph (for this req)│
│  ├ REQ-002 🟢     │ │ REQ-001         │   │                     │
│  └ REQ-003 🟢     │ │ User can add... │   │ [●]REQ-001          │
│                   │ │ Status: accepted│   │  ├──[●]REQ-002      │
│ Epic: Dashboard ▾ │ │ Priority: Must  │   │  └──[○]REQ-004      │
│  ├ REQ-004 🔵     │ │ Owner: @alex    │   │                     │
│  └ REQ-005 🔵     │ │                 │   │ RELATED SUGGESTIONS │
│                   │ │ AC: ☑☑☐ (2/3)  │   │ AI suggests:        │
│ ⚠ 2 orphans      │ │ Deps: REQ-002   │   │  "Add input valid." │
│ 🔴 1 blocked     │ │ History: ↻ 3    │   │  [Accept] [Skip]    │
│ ⏰ 1 stale       │ │ Change: "added  │   │                     │
│                   │ │  OAuth flow"    │   │ HEALTH CHECKS       │
│ [AI Inbox (3)]   │ │                 │   │ ⚠ Conflict: REQ-005 │
│                   │ └─────────────────┘   │ 🔴 Blocks: REQ-004  │
├───────────────────┴────────────────────────┴─────────────────────┤
│ [milestone progress ████████░░ 67%]  12 total · 8 done · 1 blocked │
└──────────────────────────────────────────────────────────────────┘
```

**Left panel**: tree-view (epics → reqs), collapsible. Health badges (orphans, blocked, stale) at bottom. AI inbox link с badge count.

**Center panel**: Selected requirement full-edit view. Progressive disclosure — compact by default, expand sections on click.

**Right panel**: Mini dependency graph (shows only 1-2 hops from selected req). Below: contextual AI suggestions. Below: health check alerts for this req.

**Bottom bar**: milestone progress bar + summary stats.

**Key interactions**:
- Click req in left → loads in center + updates right
- Drag req in left → reorder within group
- Double-click group header → rename epic
- Filter presets dropdown → saved named filters
- Search → full-text across all fields

---

## Screen 2: Kanban View

```
┌──────────────────────────────────────────────────────────────────┐
│ Milestone: v1 MVP ▾   🔒 3 of 3 max    [List|Kanban|Graph]       │
├────────────┬────────────┬────────────┬────────────┬──────────────┤
│  BACKLOG   │  ACCEPTED  │ IN PROGRESS│   REVIEW   │    DONE      │
│  (draft)   │  (locked)  │            │            │              │
│ ┌────────┐ │ ┌────────┐ │ ┌────────┐ │            │ ┌────────┐   │
│ │REQ-004 │ │ │REQ-001 │ │ │REQ-003 │ │            │ │REQ-002 │   │
│ │Archive │ │ │Add todo│ │ │Delete  │ │            │ │Mark    │   │
│ │🔵draft │ │ │🟢 Must │ │ │🟢 Must │ │            │ │complete│   │
│ │        │ │ │AC: 2/3 │ │ │AC: 0/2 │ │            │ │✅ Done │   │
│ │@alex   │ │ │@alex   │ │ │@alex   │ │            │ │@alex   │   │
│ └────────┘ │ └────────┘ │ └────────┘ │            │ └────────┘   │
│ ┌────────┐ │            │            │            │              │
│ │REQ-005 │ │            │            │            │              │
│ │Edit txt│ │            │            │            │              │
│ └────────┘ │            │            │            │              │
├────────────┴────────────┴────────────┴────────────┴──────────────┤
│  5 items · Drag cards between columns to change status            │
└──────────────────────────────────────────────────────────────────┘
```

Cards show: title, status badge, priority, AC progress (X/Y), owner avatar. Drag between columns = status change.

---

## Screen 3: Dashboard

```
┌──────────────────────────────────────────────────────────────────┐
│ Dashboard — v1 MVP                                                │
├──────────────────────┬───────────────────────────────────────────┤
│  PROGRESS            │  HEALTH CHECKS                            │
│  ████████░░ 67%      │  ⚠ 1 conflict detected                   │
│  8 of 12 done        │  🔴 1 requirement blocked                 │
│                      │  ⏰ 2 stale (>5 days no update)           │
│  Must: 3/3 ✅        │  🔗 2 orphans (no parent epic)            │
│  Should: 3/5         │  📋 3 missing AC                          │
│  Could: 2/4          │                                           │
├──────────────────────┼───────────────────────────────────────────┤
│  RECENT CHANGES      │  AI ACTIVITY                              │
│  REQ-005 priority    │  3 suggestions pending                    │
│  changed P2→P0       │  12 suggestions accepted (all time)       │
│  by @priya, 2h ago   │  5 suggestions rejected                   │
│  "Client escalated"  │                                           │
│                      │  Hook enforcement:                        │
│  REQ-003 AC updated  │  7 commits blocked this week              │
│  by @alex, 5h ago    │  2 overrides (#scope-override)            │
├──────────────────────┴───────────────────────────────────────────┤
│  BASELINE DIFF (freelancer view)                                  │
│  🟢 Original scope: 8 reqs (signed by client Mar 15)             │
│  🟡 Added after baseline: 4 reqs (approved by client)            │
│  🔴 Removed: 0                                                    │
│  Net scope change: +50%  ⚠ Consider re-quoting                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 4: Requirement Detail Expanded

```
┌──────────────────────────────────────────────────────────────────┐
│ REQ-001                                             [Edit] [Lock]│
│ User can add a todo                                 🟢 accepted  │
├──────────────────────────────────────────────────────────────────┤
│ DESCRIPTION                                                       │
│ User types todo text in input field, presses Enter or clicks Add  │
│ button. Todo appears at top of list immediately. Persists through │
│ page refresh.                                                     │
│                                                      [Expand ▾]  │
├──────────────────────────────────────────────────────────────────┤
│ ACCEPTANCE CRITERIA                                    [+ Add]   │
│ ☑ Given empty input, form shows validation error                 │
│ ☑ Given valid text (1-500 chars), todo appears in list <100ms    │
│ ☐ Todo persists through page refresh (IndexedDB + API sync)      │
│                                                                   │
│ ► Switch to Given/When/Then format                                │
├──────────────────────────────────────────────────────────────────┤
│ DETAILS                                                           │
│ Priority: ●●●○ Must    Owner: @alex 👤    Estimate: M            │
│ Milestone: v1 MVP 🔒   Labels: [auth] [core]                     │
│ Design: 🔗 figma.com/file/abc...  [thumbnail preview]            │
│ Tech notes: Uses Supabase realtime for sync                       │
├──────────────────────────────────────────────────────────────────┤
│ DEPENDENCIES                                                      │
│ → depends-on: REQ-002 (Mark complete) — ✅ done                  │
│ → depends-on: REQ-003 (Delete) — 🔄 in progress                 │
│ ← blocks: REQ-004 (Archive) — ⏳ waiting                         │
│ ↔ relates-to: REQ-005 (Edit) — 🔵 draft                         │
│                                              [+ Add dependency]   │
├──────────────────────────────────────────────────────────────────┤
│ HISTORY                                              [Full log ▾]│
│ v3 · Today 14:22 · @alex · "Added OAuth flow to AC"             │
│ v2 · Yesterday · @ai · "AI suggested: add validation"            │
│ v1 · Apr 14 · @alex · "Initial creation"                         │
│                                                                   │
│ CHANGE REASON (latest): "Added OAuth flow to AC because client   │
│ requested social login support"                                   │
├──────────────────────────────────────────────────────────────────┤
│ AI CONTEXT                                                        │
│ "Based on REQ-001, I suggest adding:                              │
│  • Input length validation (max 500 chars)  [Accept] [Skip]      │
│  • Placeholder text guidance               [Accept] [Skip]       │
│ Confidence: high (similar patterns in 80% projects)"              │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 5: AI Dual-Mode

### Inbox mode (tab/section)
```
┌──────────────────────────────────────────────────────────────────┐
│ AI Suggestions Inbox                    3 pending · 14-day auto-archive│
├──────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ 💡 Suggested: "Add input length validation"                  │ │
│ │ For: REQ-001 (User can add todo)                             │ │
│ │ Confidence: ●●●○ High                                       │ │
│ │ Rationale: "80% of similar projects have input validation"   │ │
│ │                                                              │ │
│ │ [✅ Accept]  [✏️ Edit & Accept]  [❌ Reject]  [⏭ Skip]      │ │
│ └──────────────────────────────────────────────────────────────┘ │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ 💡 Suggested: "Add error handling for API timeout"           │ │
│ │ For: REQ-003 (Delete todo)                                   │ │
│ │ Confidence: ●●○○ Medium                                     │ │
│ └──────────────────────────────────────────────────────────────┘ │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ 💡 Suggested: "Undo delete within 5 seconds"                 │ │
│ │ For: REQ-003 (Delete todo)                                   │ │
│ │ Confidence: ●●●● Very high                                  │ │
│ └──────────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────┤
│ Keyboard: K=Accept  E=Edit  R=Reject  S=Skip  ↑↓=Navigate       │
└──────────────────────────────────────────────────────────────────┘
```

---

## Screen 6: Client View (Guest Link) with Baseline Diff

```
┌──────────────────────────────────────────────────────────────────┐
│ [freelancer logo]  Project: Bakery Website    📋 Scope Overview   │
│ Last updated: Apr 15, 2026                      Shared by @jordan│
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Progress: ████████░░░░ 67%    8 of 12 requirements done          │
│                                                                   │
│  SCOPE (color-coded baseline diff)                                │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │ 🟢 ORIGINAL SCOPE (signed Mar 15)                            ││
│  │   ✅ Landing page                                            ││
│  │   ✅ Contact form with email                                 ││
│  │   🔄 Gallery (in progress)                                   ││
│  │   ✅ Instagram feed widget                                   ││
│  │   ✅ About us page                                           ││
│  │   🔄 Mobile responsive (in progress)                         ││
│  │   ⏳ Order form (not started)                                ││
│  │   ⏳ Menu page (not started)                                 ││
│  ├──────────────────────────────────────────────────────────────┤│
│  │ 🟡 ADDED AFTER BASELINE (approved by you)                   ││
│  │   ✅ Blog section (+$500, approved Apr 1)                    ││
│  │   🔄 SEO optimization (+$300, approved Apr 5)                ││
│  │   ⏳ Online ordering system (+$800, approved Apr 10)         ││
│  │   ⏳ Newsletter signup (+$200, approved Apr 12)              ││
│  ├──────────────────────────────────────────────────────────────┤│
│  │ 📊 SCOPE SUMMARY                                            ││
│  │   Original: 8 items · Additions: 4 items                    ││
│  │   Net change: +50%  · Additional cost: +$1,800              ││
│  │   All additions approved by you ✅                           ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                   │
│  [Request scope change]  [Download PDF report]                    │
│                                                                   │
│  Need changes? Contact @jordan                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Extended status set (for design)

| Status | Badge | Color | Use case |
|--------|-------|-------|----------|
| draft | 🔵 | blue-100 | User workspace, not committed |
| pending | 🟡 | amber-100 | Submitted for review |
| accepted | 🟢 | green-100 | In scope, enforceable |
| in_progress | 🔄 | purple-100 | Currently being implemented |
| review | 👀 | indigo-100 | Implementation done, needs review |
| done | ✅ | green-200 | Completed + verified |
| blocked | 🔴 | red-100 | Dependency blocked |
| client_decision | 🤝 | orange-100 | Waiting for client/stakeholder |
| disputed | ⚔️ | red-50 | PM vs Engineering conflict |
| deferred | ⏳ | gray-100 | Moved to future milestone |
| deprecated | ~~text~~ | gray-50 + strikethrough | Archived |
| proposed_by_ai | 💡 | violet-50 | AI-generated, needs review |

---

## Requirement card variants (for Pencil)

### Compact (in list/tree)
```
[status-dot] REQ-001  User can add a todo   [Must] [AC 2/3] [@alex] [↻3]
```

### Medium (in kanban)
```
┌─────────────┐
│ REQ-001     │
│ Add a todo  │
│ 🟢 Must     │
│ AC: ☑☑☐    │
│ @alex       │
└─────────────┘
```

### Expanded (center panel)
Full detail as in Screen 4 above.

---

## Health check badges (automated)

| Check | Icon | Trigger | Where shown |
|-------|------|---------|-------------|
| Conflict detected | ⚠️ | Two accepted reqs have `conflicts-with` edge | Left panel badge + right panel alert |
| Circular dependency | 🔄❌ | Attempt to create cycle | Prevented on edge creation (error popup) |
| Orphan req | 🔗 | Req has no parent epic | Left panel "N orphans" badge |
| Stale item | ⏰ | No updates in >5 days on in_progress req | Left panel "N stale" badge |
| Missing AC | 📋 | Accepted req has 0 acceptance criteria | Dashboard alert |
| Impact cascade | 🔴→ | Blocked req has downstream deps also blocked | Right panel cascade warning |
| Unestimated | 📏 | Req in current milestone without estimate | Dashboard alert (team view) |

---

## Interaction patterns

### Quick-add requirement
Bottom of list panel: text input "Type requirement title, press Enter". Creates draft in current group.

### Inline AC editor
Click "+" next to AC → new checkbox line appears inline. Type → Enter → next line. Tab → indent (sub-criterion). No modal, no popup.

### Drag & drop
- In list: drag to reorder within group, drag to move between groups
- In kanban: drag between status columns = status change
- In right panel mini-graph: drag to rearrange node positions

### Change reason prompt
On any status/priority/AC change: bottom sheet slides up: "What changed? (1 line)" — pre-populated suggestions based on change type. Quick-select or type custom.

### Keyboard shortcuts
- `N`: new req (quick-add focused)
- `E`: edit selected req
- `L`: lock/unlock selected milestone
- `K/J`: navigate up/down in list
- `→`: expand selected in center panel
- `Cmd+F`: search
- `1/2/3`: switch view (list/kanban/graph)

---

## Design system tokens (additions for redesign)

New status colors:
- `in-progress`: #DDD6FE (purple-100)
- `review`: #C7D2FE (indigo-100)
- `blocked`: #FEE2E2 (red-100)
- `client-decision`: #FFEDD5 (orange-100)
- `disputed`: #FEF2F2 (red-50)
- `deferred`: #F3F4F6 (gray-100)
- `proposed-ai`: #EDE9FE (violet-50)

New spacing:
- Left panel width: 280px
- Right panel width: 320px
- Center: flex (remaining)
- Panel divider: 1px $border
