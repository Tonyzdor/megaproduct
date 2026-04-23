# Phase 12.6 — Iteration Plan v2 (2026-04-18; amended v2.1 after Phase 12.7 task-study 2026-04-18)

> **Context**: Phase 12 (UX+PMF synthetic research) complete. Verdict: DO-NOT-LAUNCH (1/20 Sean Ellis Very). This plan is the exit path.
> **Decision records**: `docs/adr/ADR-009-iteration-plan-post-pmf.md`, `docs/adr/ADR-010-phase-12.7-task-study.md`
> **Phase 12.7 adjustment (2026-04-18)**: Sprint A scope expanded with T3 Milestone UI + T8 Edge UI Phase 1 + Active/InProgress enum cleanup. Sprint A duration 2w → 3w. Launch-gate date shifts +1 week. Sprint B.2 adds activity-feed-as-enforcement-telemetry. See ADR-010 for full rationale. See `task_based_study/synthesis.md` for evidentiary base.
> **Companion docs** (this directory, required reading before Sprint A kickoff):
> - `risk_register.md` — 21 risks (R-19/R-20/R-21 added per Phase 12.7) with probability/impact/mitigation/early-warning
> - `sprint_c_recruit_playbook.md` — end-to-end beta recruit operation
> - `observability_plan.md` — PostHog event taxonomy, activation/retention definitions
> - `competitive_playbook.md` — reactive responses to 6 competitive scenarios
> - `synthesis/pmf_verdict.md` — segment breakdown + qualitative themes
> - `synthesis/market_deep_dive.md` — H-NEW-1/4/10 validation
> - `task_based_study/synthesis.md` — Phase 12.7 task-based findings, 2 new convergent blockers (T3, T8), Aria conditional-anchor commitment

---

## 0. TL;DR executive

megaProduct does not have PMF. Synthetic interviews (n=20) returned 1 Very disappointed, and that one signal was from a narrow but real segment we hadn't centered: **ex-engineer non-tech founders**. Three sprints over 8 weeks get us to a launch gate:

| Sprint | Dates (assumed start 2026-04-21) | Theme | Exit gate |
|---|---|---|---|
| **A (P0 Polish)** | Apr 21 — May 11 (3w per Phase 12.7) | Fix the 4 frictions every persona hit in <60s + ship T3 Milestone UI + T8 Edge UI Phase 1 (new P0 per Phase 12.7) | Sean Ellis Very ≥ 1/5 (20%) on re-interviewed synthetic personas; T3 + T8 UI flows verified completion ≥ 3/5 personas |
| **B (P1 Platform)** | May 12 — Jun 8 | CLI+MCP+git, team primitives (incl. activity-feed-as-enforcement), graph layouts, repositioning | Sean Ellis Very ≥ 2/10 (20%) on re-interviewed synthetic personas; 20+ waitlist signups |
| **C (Narrow-Target Beta)** | Jun 9 — Jun 22 | 20 real ex-eng founders recruited and instrumented | Real Sean Ellis Very ≥ 30%, NPS ≥ 0 (≥ 2 promoters), D7 retention ≥ 50%, ≥ 1 paying at $20/mo |

**If Sprint C gate passes**: public launch via Phase 13 (growth sprint).
**If it fails**: another iteration, not launch.

Strategic narrowing (from H-NEW-1 + market deep-dive):
- **Primary persona**: ex-FAANG engineer now non-coding founder of 2-10 person startup (~5-15k reachable US TAM)
- **Secondary persona**: solo tool-building dev who wants MCP/CLI surface (P12 Yuki archetype)
- **Deprioritized**: safety-critical (Jama territory), ML research (OSS-only), scale-up enterprise (v3+)

---

## 1. Strategic context (why this plan, not another)

### 1.1 The PMF gap is not pure UX — it's segment-market fit
If it were pure UX, most personas would be "Very with polish". They're not; 14 are "Somewhat", and the distribution is not random. The [a] signal (P16 Aria) is in a segment where graph-first resonates because the persona already *draws graphs manually*. Every other persona either:
- Wants CLI/git-native surface we don't have (solo-vibe segment)
- Wants team primitives we don't have (founders/PMs/EMs)
- Wants compliance substrate we'll never build (safety-critical)
- Wants AI drafting we've explicitly deprioritized as commodity (ChatPRD segment)

Therefore the plan is **parallel fixes to segment fit (narrow targeting + trust building) AND feature-market fit (fill 4 gaps)** — not just UX polish.

### 1.2 Why graph-first survives but is repositioned
H1 ("graph-first > list-first") is REJECTED as default but VALIDATED as differentiator for eng-background users. 4/17 effective personas picked "Both equally"; 0 picked "Graph only"; 13 picked "List only". The move is:
- Ship **list as default view** (per user first-load)
- Keep graph as secondary view with improved layouts (swimlane default, force-directed opt-in)
- Market the graph as "power tool for reasoning about dependencies", not as the primary interaction paradigm

### 1.3 Why narrow targeting beats broad in this phase
At current signal strength, broad marketing is noise. Narrow targeting to ex-eng founders via YC alumni + LinkedIn Sales Nav + Indie Hackers:
- Reachable pool is small (5-15k) — every touchpoint matters
- Segment self-selects on product-need fit (they already manually graph)
- Conversion metric is meaningful even at n=20 (real Sean Ellis ≥ 30%)

### 1.4 Explicit strategic non-goals
Per ADR-009 and H-NEW-5:
- ❌ Jama-style compliance substrate (reqIF, 21 CFR Part 11, baselines, e-sig) — 6-18 months, $500K+, wrong segment
- ❌ AI drafting as standalone feature — commodity, Claude direct beats ChatPRD (H-NEW-4). Bolt on contextual drafting in Sprint B.5 as P2 polish if time allows, not P0 feature.
- ❌ SOC2 audit — ~$50k and 3-6 months; defer until Team-tier has 10+ paying orgs
- ❌ Mobile app — web-only, desktop-first
- ❌ Multi-language — English only through Phase 14
- ❌ Enterprise outbound sales motion — product-led + founder-led only

---

## 2. Success framework

### 2.1 Leading indicators (tracked weekly)
- **Friction resolution rate**: of 10 convergent themes, how many have shipped fixes
- **Stimulus re-capture freshness**: every friction fix produces a new screenshot committed to `stimulus/` with dated filename
- **Waitlist growth rate**: weekly net-new signups (goal: >5/week by end of Sprint B)
- **Content velocity**: 1 landing rewrite + 1 Loom + 3 outbound-ready LinkedIn posts by end of Sprint B

### 2.2 Lagging indicators (sprint-exit)
- **Sean Ellis Very %** on re-interview batch (synthetic in A/B, real in C)
- **NPS score** on re-interview batch
- **View-preference distribution** shift (graph pref ≥ 25% indicates Sprint B layout fix landed)
- **Forced-pick win rate** (megaProduct picked as #1 of 4 tools) — target ≥ 25% in Sprint B re-test

### 2.3 Launch gate (Sprint C exit, hard criteria)
All four must be green for public launch:
1. **Sean Ellis Very ≥ 30%** on n=20 real users (survey on day 14 of beta)
2. **NPS ≥ 0** with ≥ 2 promoters
3. **D7 retention ≥ 50%** (user returned 7 days after first session for ≥ 5 min)
4. **≥ 1 user paying at $20/mo Pro** (real Stripe charge, not signup)

Any red → no public launch, next ADR.

### 2.4 Kill criteria (early exit, trigger ADR)
These are the "stop, do not advance to next sprint" signals:
- **Sprint A exit**: Sean Ellis Very = 0/5 on re-interview → re-diagnose P0. Do NOT ship Sprint B until solved.
- **Sprint B exit**: Sean Ellis Very < 2/10 (20%) on re-interview → segment targeting may be wrong, not features. Consider pivoting H-NEW-1 before committing to Sprint C recruitment. Warning zone 1/10-1/10 (10-15%) triggers deep-dive but not abort.
- **Sprint C mid-point (day 7 of beta)**: if < 10 of 20 recruited users are active (opened app ≥ twice), outreach loop is broken — pause, diagnose, restart C with new channel mix.
- **Sprint C exit**: real Sean Ellis < 15% → strong signal the whole thesis is wrong. Consider full pivot in next ADR.

### 2.5 Pivot triggers (run alongside execution)
- **Pathmode publishes pricing ≤ $15/seat** → see `competitive_playbook.md` §1 (any published price from Pathmode triggers a 72-hr response per playbook; $15 is the pricing-war threshold where we reconsider our $20 anchor)
- **OpenSpec adds hosted SaaS tier** → see `competitive_playbook.md` §2
- **ChatPRD ships graph view** → see `competitive_playbook.md` §3

---

## 3. Sprint A — P0 Polish (2 weeks, Apr 21 — May 4)

### 3.1 Goal
Eliminate the 4 first-60-second frictions that 60%+ of synthetic personas cited. All interventions are low-cost, high-visibility. Stop doing *anything else* until these ship.

### 3.2 Task register

#### A.1 — Persistent color legend component
- **Problem**: 12/20 personas couldn't decode status colors unprompted. Zero personas defended the current no-legend state.
- **Solution**: `<StatusLegend>` React component, fixed bottom-right corner, renders 7 status × color pairs + short description. Collapsible (click to hide). Persists state in localStorage. Visible on all app views except public guest links.
- **Design spec**:
  - Width 220px, padding 12px, backdrop-blur-sm, bg-slate-900/80
  - 7 rows: color dot (12px) + status name + one-word description ("Accepted — shipped", "In Review — awaiting decision", etc.)
  - Caret toggle in top-right of component
  - Never overlaps primary content (adjust main padding-right when expanded)
- **Acceptance criteria (quantitative)**:
  1. Component renders on all 3 primary views (list, graph, req-detail) within 200ms of route mount
  2. In re-interview of 5 personas, **≥ 4 of 5** must correctly identify ≥ 6 of 7 status meanings without prompting
  3. No persona reports "I don't know what X means" unprompted in Q7 or Q10
- **Effort**: 4 engineering hours (component + tests + integration in 3 views) + 1 design hour
- **Dependencies**: none
- **Instrumentation**: PostHog event `legend_toggled { expanded: true/false }`
- **Rollback**: feature flag `ff_status_legend` — off disables component; no DB migration required

#### A.2 — Milestone soft-cap label rewrite
- **Problem**: 8/20 personas saw "8 of 7 max" and stopped reading. Half interpreted as a bug.
- **Solution**: 
  - New label format: `"8 reqs · cap 7 (+1 override)"`  
  - Hover tooltip: "Soft cap prevents milestone bloat. One override per milestone allowed for retrospective scope adds like Foundation Fix."
- **Design spec**:
  - Use existing `<Tooltip>` primitive from `apps/web/src/components/Tooltip.tsx` (verified present in codebase)
  - Format label in `apps/web/src/components/MilestoneHeader.tsx` via helper: `formatMilestoneCap(count, cap) → string` (MilestoneHeader is the actual filename, not MilestoneCard)
  - Edge cases: count === cap → `"7 / 7 cap"`; count < cap → `"5 / 7 cap"`; count > cap → `"8 · cap 7 (+1 override)"`
- **Acceptance criteria**:
  1. In re-interview, **0/5 personas ask "is that a bug"** unprompted
  2. **≥ 3/5** personas express positive or neutral sentiment about the cap concept unprompted
  3. Tooltip fires within 300ms of hover in Playwright screenshot test
- **Effort**: 2 engineering hours + inline unit tests (cap formatting helper)
- **Dependencies**: none
- **Instrumentation**: PostHog event `milestone_cap_tooltip_hovered { milestone_id }`
- **Rollback**: one-line revert of `formatMilestoneCap`

#### A.3 — Orphan-node cluster treatment
- **Problem**: 11/20 personas interpreted the bottom orphan cluster as bug/graveyard. P16 Aria (the only [a] persona!) also flagged it. Most-damaging single defect against H1.
- **Solution**: two-part fix
  1. **Layout**: separate cytoscape layer for disconnected nodes; render in horizontal row below main canvas with border and title "Unlinked / Rejected"
  2. **Filter toggle**: pill `[x] Hide rejected` (default ON); pill `[x] Hide unlinked` (default OFF — surface them)
- **Design spec**:
  - Section has explicit background (bg-slate-900/50), border-top, 48px height
  - Each orphan = same dot treatment as main graph but with 0.7 opacity to deemphasize
  - Title in top-left of section: 11px uppercase tracking-wide
- **Technical spec**:
  - New component `<OrphanTray>` consuming `cy.nodes().filter(n => n.degree() === 0)`
  - Remove orphans from cola/fcose layout by filtering node set before `cy.layout({ ... }).run()`
  - Integration test with 21-req graph (current seed) verifies no orphans in main canvas
- **Acceptance criteria**:
  1. Re-captured `project_detail_graph.png` shows no orphan row on main canvas
  2. In re-interview of 5 personas, **0/5** describes the orphan area as "bug" or "broken"
  3. At least 2 personas mention the graph as "cleaner" or "more usable" unprompted
- **Effort**: 6 engineering hours (layout split + tray component + filter toggle + tests)
- **Dependencies**: existing cytoscape/cola setup
- **Instrumentation**: `graph_filter_toggled { filter_name, new_state }`
- **Rollback**: feature flag `ff_orphan_tray` — off reverts to current behavior

#### A.4 — Status semantics explainer
- **Problem**: 6/20 personas couldn't guess the Draft→Discovery→Discussion→InReview→Accepted/Rejected promotion workflow.
- **Solution**: three coordinated touchpoints
  1. **Onboarding tooltip**: first-time-user overlay on first `RequirementDetail` view, showing the state machine diagram
  2. **Persistent "?" icon** on status chip that opens a side-panel with the state machine + role permissions
  3. **Optional**: consider merging Discovery + Discussion into "In Triage" in v2 (track as P1 follow-up, do NOT change enum in Sprint A to avoid migration risk)
- **Design spec**:
  - State machine diagram: horizontal flow with arrow labels for promotion triggers
  - Side-panel reuses existing `apps/web/src/components/Drawer.tsx` (already in codebase). If current Drawer only supports bottom/left position, add right-side variant as part of this task (+1 engineering hour).
- **Acceptance criteria**:
  1. In re-interview, **≥ 3/5** personas can verbalize the full promotion chain correctly after 30 seconds of product exposure
  2. **≤ 1/5** personas report status ambiguity as top friction
- **Effort**: 7 engineering hours + 2 design hours for diagram (+1h vs v2 for possible Drawer right-side variant)
- **Dependencies**: Drawer.tsx + Tooltip.tsx exist; verify right-side Drawer variant (or build it)
- **Instrumentation**: `onboarding_tooltip_dismissed { step_name }`, `status_info_opened`
- **Rollback**: feature flag `ff_status_onboarding`

#### A.5 — Status-detail desync fix (issue-002)
- **Problem**: real UI bug observed during stimulus capture. Status chip in header shows "Accepted" but body metadata shows "Draft".
- **Root cause**: `RequirementDetail` reads from two different state paths (route loader vs mutation cache) that can diverge after optimistic updates.
- **Solution**: unify to single source — React Query `useRequirement(id)` hook returns full object; both header and body render from same reference. Invalidate on mutation.
- **Acceptance criteria**:
  1. Playwright test: mutate status → both header and body show new status within 1 rerender cycle
  2. Unit test: `useRequirement` returns identical reference across consumers in same render pass
  3. 0/5 personas see mismatched status in re-interview
- **Effort**: 3 engineering hours + 1 test hour
- **Dependencies**: none
- **Instrumentation**: not user-facing; Sentry breadcrumb on mismatch in dev
- **Rollback**: isolated change, straightforward revert

#### A.6 — Kebab-clip fix (issue-001) [opportunistic, low prio]
- **Problem**: kebab menu on locked milestone clipped by parent `overflow-x-auto`
- **Solution**: use `<Portal>` for the menu popover so it escapes overflow container; or move `overflow-x-auto` down one level
- **Acceptance**: kebab menu fully visible on all viewport sizes ≥ 768px
- **Effort**: 1 engineering hour
- **Defer-OK**: low user-facing priority; ship if under budget

#### A.7 — Milestone create UI (T3) [NEW P0 per Phase 12.7]
- **Problem**: 6/6 Phase 12.7 personas failed to create a milestone — "Add Milestone" button absent from UI; primitive is API-only. Completion clean pass = 0/6. Severity: BLOCKER. Invisible in Phase 12.3 (screenshots showed existing milestones).
- **Solution**: inline "+ Add milestone" button in `MilestoneHeader`. Click opens inline form with: name (required), goal (optional 1-line), target date (optional). On submit, POST /api/projects/:id/milestones (endpoint already exists). Validate hardCap; surface "cannot add, cap reached" inline if over.
- **Design spec**:
  - Button: 28px high, secondary variant, placed in MilestoneHeader right-aligned
  - Inline form: collapsible row just below button; escape-to-cancel, enter-to-submit
  - Error states: validation errors inline below field; 4xx API errors show toast
- **Acceptance criteria**:
  1. In re-interview of 5 personas, **≥ 3/5** successfully create a milestone in <30 seconds without prompting
  2. Form state persists across accidental nav within same tab (localStorage)
  3. Playwright E2E: create milestone → appears in list + graph within 500ms of submit
- **Effort**: 8 engineering hours (1 day) — POST + component + tests
- **Dependencies**: existing `/api/projects/:id/milestones` POST handler (already in codebase); `MilestoneHeader.tsx`
- **Instrumentation**: `milestone_created_ui { project_id, has_goal, has_target_date }`
- **Rollback**: feature flag `ff_milestone_create_ui` — off hides button; API unaffected
- **Launch-gate dependency**: Aria conditional-anchor (ADR-010 §E) requires this ship by Day 3 of Sprint A

#### A.8 — Edge create UI Phase 1 (T8) [NEW P0 per Phase 12.7]
- **Problem**: 6/6 Phase 12.7 personas failed to create a dependency — edge primitive is API-only. Completion clean pass = 0/6. Severity: BLOCKER. P16 Aria attempted drag-to-connect in graph (load-bearing gesture for graph-first personas) and failed — single cleanest mental-model-mismatch signal.
- **Solution (Phase 1 — inline modal)**: "+ Add dependency" button in requirement detail pane's Dependencies section. Opens modal with:
  - Direction toggle: "This blocks" vs "Blocked by"
  - Target requirement: type-ahead search over project requirements
  - Edge type dropdown: depends_on / blocks / relates_to / refines / conflicts_with (match data model)
  - Submit: POST /api/requirements/:id/edges (endpoint already exists)
  - Updates Dependencies section + graph layer without full reload
- **Design spec**:
  - Modal reuses existing `<Dialog>` primitive from `apps/web/src/components/Dialog.tsx`
  - Type-ahead: cap at 10 results, show req ID + title + milestone badge
  - Edge-type dropdown: default `depends_on` (most common)
- **Acceptance criteria**:
  1. In re-interview of 5 personas, **≥ 3/5** successfully create a dependency in <45 seconds
  2. 0/5 personas attempt drag-to-connect and fail without fallback (inline modal must be discoverable)
  3. Playwright E2E: create edge → appears in graph + detail pane within 500ms
  4. Edge cycle detection: attempting self-link shows inline error
- **Effort**: 16 engineering hours (2 days) — modal + type-ahead + validation + tests
- **Dependencies**: existing `/api/requirements/:id/edges` POST handler; Dialog.tsx
- **Defers to Sprint B.4**: drag-to-connect in graph view (requires cytoscape edge-handle plugin — matches swimlane layout work)
- **Instrumentation**: `edge_created_ui { direction, edge_type, from_req_id, to_req_id }`
- **Rollback**: feature flag `ff_edge_create_ui` — off hides button; API unaffected
- **Launch-gate dependency**: Aria conditional-anchor (ADR-010 §E) requires this ship by Day 3 of Sprint A

#### A.9 — Active vs In Progress enum cleanup [NEW, added to status bundle per Phase 12.7]
- **Problem**: Raj + Aria observation — 7-status enum has overlapping `Active` and `In Progress` states with unclear boundary. Kills status-semantics clarity gains from A.4.
- **Solution**: merge into single `InProgress` state. Prisma migration renames existing `Active` to `InProgress`, updates enum constraint, backfills in data layer. Frontend reference replace.
- **Acceptance criteria**:
  1. Prisma migration applied cleanly on staging with 0 data loss (additive-only rollback path)
  2. Status legend (A.1) reflects 6 states not 7
  3. 0/5 re-interview personas flag enum redundancy
- **Effort**: 2 engineering hours (0.25 day) — migration + reference update + tests
- **Dependencies**: Prisma migration infra; A.1 legend component (updates enum source of truth)
- **Instrumentation**: migration logged in Sentry breadcrumbs
- **Rollback**: Prisma `migration down` restores prior enum; low risk because additive

### 3.3 Sprint A exit gate (Day 15-21 — post-Phase-12.7 3w extension)

**Re-interview 5 synthetic personas** (roster updated per Phase 12.7 — ADR-010 §H):
- P01 Alex (solo vibe, baseline), P09 Priya/Raj (founder, team-primitive-wanter), P13 Finn (DevTools PM — replaces dropped P05 Diego), P16 Aria (H1 niche — MUST verify T3/T8 resonance), P19 Rafael (PM segment).
- **Dropped**: P05 Diego. Rationale: Swift/Xcode stack mismatch confirmed by Phase 12.7 walkthrough means no Sprint A P0 fix addresses his primary frictions; re-interview would introduce noise.

**Same interview guide** (`interview_guide.md`), SAME randomization seeds, updated stimulus screenshots after A.1-A.9 ship.

**Exit criteria**:
- Sean Ellis Very ≥ 1/5 (20%) OR 3/5 shift from Somewhat → closer-to-Very (measured by rationale sentiment delta)
- Friction list for these personas shrinks by ≥ 50% (vs baseline interviews + Phase 12.7 walkthroughs)
- **T3 UI verified**: ≥ 3/5 personas successfully create a milestone in <30s without prompting
- **T8 UI verified**: ≥ 3/5 personas successfully create a dependency in <45s
- **Aria special check**: P16 re-interview confirms held [a] Very OR trajectory still credible (if regressed to [b], R-20 triggered)
- No persona reports a NEW high-severity friction introduced by A.1-A.9 changes

**If exit fails**: write ADR-011 re-diagnosing P0. Do NOT advance to Sprint B.

### 3.4 Sprint A budget (v2.1 post-Phase-12.7)

| Line item | Hours | Cost (@$80/h blended) |
|---|---|---|
| Feature flag module (Day 1 bootstrap per `docs/rfcs/feature-flags.md`) | 5.5 | $440 |
| Engineering (A.1 4h + A.2 2h + A.3 6h + A.4 7h + A.5 3h + A.6 1h) | 23 | $1,840 |
| **Engineering P12.7 additions** (A.7 T3 UI 8h + A.8 T8 UI Phase 1 16h + A.9 enum cleanup 2h) | 26 | $2,080 |
| Design (A.1, A.4, A.7 + A.8 modal polish) | 5 | $400 |
| Re-interview orchestration (per `sprint_a_reinterview_plan.md`, 5-persona updated roster) | 5 | $400 |
| Stimulus re-capture + commit (+ T3 + T8 flow captures) | 3 | $240 |
| **Total** | **67.5 h** | **$5,400** |

Delta from v2: +29 hours / +$2,320 engineering. Calendar: +1 week (Sprint A 2w → 3w).

---

## 4. Sprint B — P1 Platform (4 weeks, May 5 — Jun 1)

### 4.1 Goal
Ship the segment-unlocking features. Solo-vibe segment needs CLI+MCP+git; founder segment needs team primitives. Also ship graph layouts and landing rewrite because they compound conversion.

### 4.2 Task register

#### B.1 — CLI + MCP + git-native file format
- **Problem**: 9/20 personas cited absence as dealbreaker. OpenSpec wins forced-pick 6/20 largely on this. Segment-defining.
- **Solution components**:
  1. **File format** (`.megaproduct/` directory)
     - `project.yaml` (name, description, milestones)
     - `requirements/<id>.yaml` (title, description, priority, status, milestone, tags, dependencies)
     - `edges.yaml` (source, target, type)
     - `.lock` file with hash + timestamp for merge conflict detection
  2. **CLI** (`megaproduct-cli` via brew + npm)
     - `mp init [--empty]` — scaffold directory
     - `mp req add <title> --priority MUST --milestone v1 [--description …]`
     - `mp req list [--status InReview] [--milestone v1] [--format json|table]`
     - `mp req show <id>`
     - `mp lock milestone <name>`
     - `mp graph [--format dot|mermaid|png]` — local render
     - `mp push [--remote <url>]` — sync to web backend (optional)
     - `mp pull` — pull latest from web backend
     - `mp mcp serve [--port 8787]` — run local MCP server
  3. **MCP server** exposes tools:
     - `req_add`, `req_update_status`, `req_list`, `milestone_lock`, `graph_get`
     - Compatible with Claude Code hooks (pre-commit, pre-push) to block merges if reqs unlock-required
  4. **Git integration**:
     - `.gitignore` template: exclude `.megaproduct/.lock` and `.megaproduct/.cache/`
     - Diff-friendly YAML (stable key ordering, one req per file)
     - Merge conflict helper: `mp merge` resolves by preferring latest-timestamp field-by-field
- **Architecture decisions**:
  - File format is canonical source; web backend is cache + collaboration layer
  - Web syncs to file on `mp pull`, file syncs to web on `mp push`
  - Team tier requires `mp push` (web backend coordinates); Pro tier can run fully local
  - Auth: OAuth device flow (`mp login` opens browser once, stores token in `~/.config/megaproduct/`)
- **Acceptance criteria**:
  1. `brew install megaproduct` works on clean macOS via tap; `npm i -g @megaproduct/cli` works on clean Node 20
  2. `mp init && mp req add 'Test' --priority MUST --milestone v1` produces valid YAML diffable with git
  3. MCP server exposes 5 tools to Claude Code, verified by test harness running hello-world Claude agent
  4. Re-interview of P04 Kim + P12 Yuki + P17 Kai report CLI as "meets expectations" or better
  5. E2E test: create 10 reqs via CLI, push, pull on second machine, diff = zero
- **Effort**: 13.5 engineering-days per `docs/rfcs/cli-architecture.md` post-RFC re-estimate (v2 initial was 10 days; RFC surfaced under-scoping of CLI commands by 0.5d, merge-conflict strategy by 1d, auth device flow by 0.5d, e2e Docker tests by 0.5d, docs by 0.5d — matching R-02 risk range 12-18d)
  - 2 days: file format + YAML schema + parser
  - 3.5 days: CLI commands (20 commands) + auth + error handling
  - 3 days: MCP server + tool definitions + Claude Code integration test
  - 1.5 days: auth device flow (including token revocation web UI)
  - 1 day: merge conflict LWW + conflict reporting
  - 1 day: brew tap + npm publish + CI pipeline
  - 0.5 day: docs (`cli-quickstart.md`, `mcp-setup.md`)
  - 1 day: E2E tests + fresh-machine Docker CI
- **Dependencies**: requires existing auth + API; new endpoint `/api/sync/push` + `/api/sync/pull` 
- **Instrumentation**: `cli_command_run { command, success }`, `mcp_tool_invoked { tool_name, project_id }`
- **Docs deliverable**: `docs/cli-quickstart.md`, `docs/mcp-setup.md`
- **Rollback**: CLI is opt-in; web backend remains authoritative for web users. Feature flag `ff_file_sync` can disable push/pull endpoint if bugs emerge.

#### B.2 — Team collaboration primitives (assignees, comments, activity)
- **Problem**: 7/20 personas (founders + PMs + EMs) said absence is dealbreaker for team adoption. Gates Team-tier revenue entirely.
- **Data model additions** (Prisma schema):
  ```
  model Requirement {
    // existing fields
    assigneeId  String?       @db.Uuid
    assignee    User?         @relation("Assignee", fields: [assigneeId], references: [id])
    comments    Comment[]
    activity    Activity[]
  }
  model Comment {
    id            String @id @default(uuid())
    requirementId String
    authorId      String
    body          String @db.Text
    createdAt     DateTime @default(now())
    updatedAt     DateTime @updatedAt
    deletedAt     DateTime?
  }
  model Activity {
    id            String @id @default(uuid())
    requirementId String
    actorId       String
    action        String   // "status_changed", "assignee_set", "priority_changed", ...
    payload       Json     // { from: "Draft", to: "InReview" }
    createdAt     DateTime @default(now())
  }
  ```
- **UI additions** (`RequirementDetail` right pane):
  - Tab 1: Comments — thread with markdown body, `@mention` picker, reply-threading
  - Tab 2: Activity — reverse-chronological audit log, grouped by day. **Phase 12.7 addition**: feed ingests AI-write events from CLI/MCP layer (instrumented in B.1). Actions include: `ai_write_attempted`, `ai_write_blocked_by_lock`, `ai_write_accepted`.
  - Assignee: chip in header with picker; user avatar inline in list rows
- **Activity-feed-as-enforcement-telemetry** [NEW Phase 12.7 — Aria verbatim]:
  - Project-detail dashboard tile: "Last 7d: N edits attempted, M blocked by scope lock"
  - Turns landing claim "Lock the scope. Your AI honors it." into in-product verification surface
  - Visible to all project members; aggregated counts only (individual events in activity feed)
- **Permissions model**:
  - Any project member can comment
  - Activity is read-only for all; system-generated
  - Assignee field: project owner + current assignee can change
- **Acceptance criteria**:
  1. Prisma migration applied cleanly on staging DB with 0 data loss
  2. 10,000-comment load test: comment list renders in <400ms
  3. Activity feed populated for status, assignee, priority, milestone changes — verified with E2E test
  4. Re-interview of P08 Linnea + P09 Priya + P13 Finn + P20 Helena report team primitives as "adequate" or better
- **Effort**: 8 engineering-days (v2.1 post-Phase-12.7, was 7 days)
  - 1 day: schema migration + Prisma types + seed fixtures
  - 2 days: Comments API + tRPC endpoints + tests
  - 2 days: Comments UI + markdown + @mention
  - 1 day: Activity feed system + UI
  - 1 day: Assignee UI + picker
  - 1 day: AI-write event ingestion + enforcement-telemetry tile (Phase 12.7 addition)
- **Dependencies**: existing user/auth/project system; `@tiptap/react` for markdown editor (or re-use existing)
- **Instrumentation**: `comment_created`, `comment_mentioned`, `activity_viewed`, `assignee_set`
- **Rollback**: behind `ff_team_primitives` — disable disables write paths, read paths remain (comments empty, feed empty)
- **Migration risk**: MEDIUM — adding nullable columns safe; data-loss risk zero if migration is additive only

#### B.3 — Linear webhook integration (one-way)
- **Problem**: 7/20 personas want Linear bridge. Rafael P19 and Finn P13 called this decisive.
- **Scope**: one-way push only (megaProduct → Linear). Sync trigger: requirement status moves to Accepted.
- **Configuration**: 
  - Per-project integration setting in `ProjectSettings` page
  - Required fields: Linear API token (user-provided), Linear team ID, optional project ID, issue title template (default: `[Req] {{title}}`)
- **Payload transform**: requirement → Linear issue with description including link back to requirement URL, priority mapped 1:1, milestone → Linear project
- **Acceptance criteria**:
  1. Settings form validates token via Linear `/viewer` probe before saving
  2. Status change to Accepted creates Linear issue within 15 seconds; failure logged to activity feed with retry button
  3. Integration test against Linear sandbox team
  4. Re-interview of P13 Finn reports Linear bridge as "working as expected"
- **Effort**: 3 engineering-days
- **Dependencies**: outbound webhook infra (new); Linear client (new, use `@linear/sdk`)
- **Instrumentation**: `linear_integration_enabled`, `linear_issue_created { req_id }`, `linear_issue_create_failed { error }`
- **Rollback**: disable integration in Project Settings; issues created before remain in Linear
- **Security**: Linear token stored encrypted at rest (KMS or column-level encryption); never exposed to client after save

#### B.4 — Swimlane + hierarchical graph layouts
- **Problem**: 4/20 chose "Both equally" and preferred swimlane/tree over current force-directed. Zero chose current force-directed when given alternatives.
- **Solution**: layout dropdown in Graph toolbar. Three options:
  1. **Swimlane (default)**: horizontal bands per milestone, time-axis footer, edges across lanes. Matches the `alt_graphview_B_swimlane.html` stimulus.
  2. **Hierarchical tree**: top-down, Project → Milestones → Requirements → Dependent. Matches `alt_graphview_A_hierarchical.html`.
  3. **Force-directed**: current layout, kept as opt-in for legacy users.
- **Technical spec**: 
  - Swimlane: cytoscape with explicit Y-coordinates computed per milestone (grouped lanes)
  - Hierarchical: cytoscape `dagre` or `elk.js` plugin (vendor check; prefer elk for richer layout)
  - Force-directed: existing cola.js
  - User preference stored in localStorage per-project: `graph_layout_<projectId>`
- **Acceptance criteria**:
  1. All 3 layouts render 21-req seed graph without layout errors or overlapping nodes
  2. Switch between layouts in <500ms
  3. In re-interview of P13 Finn + P16 Aria + P19 Rafael, swimlane-default is preferred over force-directed by ≥ 2/3
- **Effort**: 5 engineering-days
  - 0.5 day: add npm deps `cytoscape-elk` + `elkjs` (not currently in `apps/web/package.json` — verified 2026-04-18); add `cytoscape-cola` if not already (cytoscape core installed, cola layout needs separate plugin)
  - 1.5 days: swimlane layout algorithm (custom, no plugin)
  - 1 day: elk.js hierarchical integration
  - 1 day: layout switcher UI + persistence
  - 1 day: visual regression tests
- **Dependencies**: cytoscape 3.33.2 present; plugins `cytoscape-elk`, `elkjs`, `cytoscape-cola` to be added
- **Instrumentation**: `graph_layout_changed { from, to }`
- **Rollback**: feature flag `ff_graph_layouts` — off reverts to force-directed only

#### B.5 — (Optional P2 polish) Contextual AI-drafting bolt-on
- **Problem**: 3 PM-segment personas want this. Commodity risk (H-NEW-4), so do NOT build standalone.
- **Scope** (if Sprint B budget allows):
  - "Suggest requirements" button on Milestone card
  - Calls Claude API (user's key OR pooled with metered usage)
  - Prompt: "Given this milestone goal and existing requirements in this project, suggest 3 new requirements with title, description, priority, acceptance criteria"
  - User reviews, edits, accepts individually
- **Defer-OK**: Sprint B has 4 must-ship tasks (B.1-B.4); B.5 is cut first if time pressure
- **Effort**: 2 engineering-days if done

#### B.6 — Landing page rewrite + trust signals
- **Problem**: 5/20 personas reported "feels like a side-project". Kills top-of-funnel. 
- **Scope**:
  - Headline rewrite: from "Visual requirement graph" → **"The requirements OS for ex-engineer founders who outgrew Notion"**
  - Sub-head: "Version, visualize, and lock your product requirements. CLI and MCP included. Built for founders who still think in code."
  - Social proof: 3 beta user quotes (can be pre-launch hand-collected)
  - "How it works" 30-second Loom embedded (below fold)
  - Team page with founder bio + open commitments (no SOC2 yet, state honestly)
  - Security page: list actual practices (encryption at rest via provider, TLS in transit, no third-party data sharing, data export available)
  - Change pricing page to reflect new tiers (Free / Pro $20 / Team $40 / Business $80-future)
- **Acceptance criteria**:
  1. Lighthouse score ≥ 90 across perf/a11y/SEO/best-practices
  2. LinkedIn ad A/B (new copy vs old) shows ≥ 1.5× CTR on new within 5 days of 500-impression test
  3. 0/5 personas report "side-project" feel in re-interview
- **Effort**: 3 days (copy + design + Loom recording)
- **Dependencies**: none

#### B.7 — Repositioning copy across app
- **Scope**: every in-app surface referencing "vibe-coders" or "solo developer" updated to "ex-engineer founders" or "founding engineers". Onboarding, empty states, help tooltips, email subject lines.
- **Effort**: 1 day

### 4.3 Sprint B exit gate (Day 26-28)

**Re-interview 10 synthetic personas**: all 5 from Sprint A exit + P04 Kim, P08 Linnea, P12 Yuki, P13 Finn, P17 Kai.

**Updated stimulus**: capture post-B.1 CLI demo video, updated landing, new graph layouts.

**Exit criteria** (all three):
1. Sean Ellis Very ≥ 2/10 (20%) — actual numeric target
2. Graph view preference ≥ 25% "Both equally"
3. ≥ 3 personas mention CLI/MCP as positively impacting their willingness to adopt

**In parallel during Sprint B**: open public waitlist page. Goal: ≥ 20 email signups by end of Sprint B via outbound (LinkedIn + YC alumni warm intros + Indie Hackers post). These become the pool for Sprint C recruitment.

### 4.4 Sprint B budget

| Line item | Hours | Cost (@$80/h) |
|---|---|---|
| Engineering B.1 CLI+MCP (post-RFC) | 108 | $8,640 |
| Engineering B.2 team primitives (v2.1 post-P12.7 incl. enforcement-telemetry) | 64 | $5,120 |
| Engineering B.3 Linear webhook | 24 | $1,920 |
| Engineering B.4 graph layouts (incl. drag-to-connect Phase 2 from T8) | 40 | $3,200 |
| Engineering B.5 AI drafting (optional) | 0-16 | $0-1,280 |
| Engineering B.6 landing | 8 | $640 |
| Engineering B.7 copy | 8 | $640 |
| Design (B.6) | 16 | $1,280 |
| Copy (B.6, B.7) | 12 | $960 |
| Loom + video editing | 6 | $480 |
| Re-interview orchestration | 5 | $400 |
| Outbound signup campaign | 20 | $1,600 |
| **Total (B.5 excluded)** | **255 h** | **$20,400** + external |
| **Total (B.5 included)** | **271 h** | **$21,680** + external |

External: Sales Navigator subscription prorated = $250 for Sprint B window; Linear webhook test plan (Linear sandbox is free); PostHog seat = $0 on free tier.

---

## 5. Sprint C — Narrow-Target Beta (2 weeks, Jun 2 — Jun 15)

### 5.1 Goal
Put 20 real ex-eng founders in the product and measure real Sean Ellis, NPS, D7 retention, and WTP. This is the launch gate.

### 5.2 Operational plan
See `sprint_c_recruit_playbook.md` for the full playbook (channel mix, DM templates, CRM structure, cadence, conversion tracking). Summary:
- Target list size: 100 qualified leads
- Channels: YC alumni directory (30), LinkedIn Sales Navigator (50), Indie Hackers + Hacker News (20)
- Conversion target: 20% first-touch → 20 active beta users
- Outreach owner: founder-led; budget for founder ~10 hrs/week over 2 weeks

### 5.3 Instrumentation
See `observability_plan.md`. Core events:
- `signup_completed`, `project_created_first`, `req_created_first`, `graph_viewed_first`, `cli_installed`, `mcp_connected`
- **Activation definition**: user created ≥ 5 reqs AND opened graph view at least once, within 72 hrs of signup (matches `observability_plan.md` §1.1 "activation mark")
- **Aha moment candidate**: first time a user clicks on a dependency edge after creating it ≥ 1 day prior (indicates graph-usage habit forming; fires `dependency_edge_clicked` event)

### 5.4 PMF re-measurement protocol
- **Day 1 of beta window** (for each user individually): signup + onboarding + welcome email
- **Day 7**: gentle usage nudge (email with 1 tip + direct link to open product)
- **Day 14**: Sean Ellis survey sent via email
  - Subject: "Quick 90-second survey about megaProduct"
  - Body: "How would you feel if you could no longer use megaProduct? [Very / Somewhat / Not / Wouldn't use anyway]" + 1-sentence rationale textbox + 0-10 NPS + optional WTP freeform
  - Tool: Tally or Typeform (free tier)
  - Incentive: offer to book 30-min call to discuss their answers (low-lift, high-signal)
- **Day 14-15**: retention analysis via PostHog; compute D7 (returned after 7 days with ≥ 5 min session)

### 5.5 Launch gate decision tree

```
All 4 criteria green?
├─ YES → Phase 13 public launch (growth sprint)
└─ NO → Which failed?
    ├─ Sean Ellis <30% → new ADR, consider segment pivot or feature deepening
    ├─ NPS <0 → diagnose qualitative; may be comfort with product ≠ advocacy (acceptable short-term)
    ├─ D7 <50% → onboarding/activation broken; fix and re-run Sprint C (not another full cycle)
    └─ No paying user → pricing friction or perceived value gap; A/B the $20 down to $15 and re-test
```

### 5.6 Sprint C budget

| Line item | Hours | Cost |
|---|---|---|
| Founder outbound (DMs, calls) | 20 | $0 direct; opportunity cost |
| Sales Navigator (1 month) | — | $99 |
| Tally Pro (1 month) | — | $30 |
| PostHog cloud (1 month) | — | $0 (free tier @ 1M events) |
| Engineering (beta onboarding polish) | 16 | $1,280 |
| Community content (IH post, HN launch) | 6 | $480 |
| **Total** | **42 h** | **$1,889** |

---

## 6. Total program summary

| Sprint | Calendar | Engineering hours | Cost | Key risk |
|---|---|---|---|---|
| A (v2.1 post-P12.7) | 3 weeks | 54.5 eng-h (incl 5.5h ff-module + 26h T3/T8/enum) | $5,400 | T3/T8 UI slips past Day 3 (R-19); Aria drops [a] at 60d (R-20) |
| B (v2.1 post-P12.7) | 4 weeks (Scenario Y 2-eng) OR 6.75 weeks (Scenario X 1-eng) | 196 eng-h (incl +1d enforcement-telemetry + T8 Phase 2 drag) | $20,400 | CLI/MCP under-scoped per R-02; 2-eng parallel required |
| C | 2 weeks | 16 eng-h | $1,889 | Can't recruit 20 real users in 2 weeks (R-03) |
| **Total (Scenario Y)** | **9 weeks** | **~266 eng-h** | **~$27,690** + external tools | — |
| **Total (Scenario X)** | **11.75 weeks** | **~266 eng-h** | **~$27,690** + external | launch-gate slips ~3 weeks vs Scenario Y |

Assumption: single senior engineer + 0.25 FTE design + 0.25 FTE copy. If 2 engineers in parallel on Sprint B, calendar compresses to ~6 weeks total.

---

## 7. Dependencies & critical path

Post-RFC + post-Phase-12.7 total engineering-days Sprint B: B.1 (13.5) + B.2 (8, incl enforcement-telemetry) + B.3 (3) + B.4 (5) + B.6 (3) + B.7 (1) = **33.5 eng-days**. Against 20 working days in 4 weeks, single-engineer throughput **does not fit**. Two scenarios:

### Scenario X — single engineer (6.75 weeks Sprint B; 3-week Sprint A post-P12.7)
```
Sprint A (parallel, 3 weeks post-Phase-12.7):
Day 1-3 (non-negotiable per ADR-010 Aria commitment):
A.7 T3 milestone UI (1d) ──┐
A.8 T8 edge UI Phase 1 (2d)┘──> unblock personas' core flows
Day 4-15:
A.1 legend ──────┐
A.2 cap label ───┼──> A exit re-interview (day 15-21)
A.3 orphan tray ─┤
A.4 status onb ──┘
A.5 desync fix ──(independent, day 1)
A.6 kebab clip ──(optional)
A.9 enum cleanup ─(bundle w/ A.4)

Sprint B (serial, 6.75 weeks):
B.1 CLI+MCP (13.5d) ─> B.3 Linear (3d) ─> B.2 team (8d) ─> B.4 graph (5d) ─> B.6/B.7 (4d) ─> B exit

Program: 9 weeks → 11.75 weeks
Launch-gate date: 2026-07-13 (slip +~3 weeks vs Y)
```

### Scenario Y — two engineers parallel (4 weeks Sprint B; 3-week Sprint A post-P12.7)
```
Sprint A (parallel, 3 weeks post-Phase-12.7):    same structure as Scenario X; still benefits from parallel A.1-A.5 after T3/T8 ship Day 3

Sprint B (2 parallel tracks, 4 weeks):
Track 1 (senior eng): B.1 CLI+MCP (13.5d) ───────────────> B.3 Linear (3d) ──> B exit (16.5d used of 20)
Track 2 (mid eng):   B.2 team (8d) ─> B.4 graph (5d) ─> B.6 landing (3d) ─> B.7 copy (1d) ─> B exit (17d used of 20)

Brand track (0.25 FTE designer + copy): runs alongside Track 2
Program: 9 weeks (Phase 12.7 +1w vs v2)
Launch-gate date: 2026-06-22 (was 2026-06-15; Phase 12.7 +7d)
```

Sprint C (mostly serial):
```
C recruit begin ──> C onboard ──> day 7 nudge ──> day 14 survey ──> launch gate
```

**Recommended**: Scenario Y (2-eng parallel). Scenario X is the fallback if 2nd engineer unavailable.
**Critical path (Y post-P12.7)**: A (3w) → B.1 (CLI, 13.5d) → B.3 Linear (3d) → B exit → C recruit → C day 14 → launch gate
**Earliest launch-gate date**: 2026-06-22 (Scenario Y post-P12.7, no slip)
**Expected launch-gate date (Y)**: 2026-06-22 to 2026-06-29 (7-day slip tolerance)
**Expected launch-gate date (X)**: 2026-07-13 to 2026-07-20 if forced to single-eng
**Hard dependency**: Aria conditional-anchor — T3 UI + T8 UI Phase 1 MUST ship by Day 3 of Sprint A (2026-04-23) to preserve 60-day window ending 2026-06-17 per ADR-010 §E. Day 3 slip → R-19 triggered; Day 10 slip → R-20 triggered.

---

## 8. Phase-out / pivot scenarios

See `competitive_playbook.md` for detailed playbook. Summary triggers:

| Scenario | Signal | Response |
|---|---|---|
| Sprint A polish fails to lift Very% | Exit re-interview < 10% Very | ADR-011 re-diagnose; likely dig into onboarding flow, not screens |
| T3 + T8 UI slip past Day 3 of Sprint A | ticket status | R-19 triggered; Aria 60-day window shrinks; elevate engineering priority |
| P16 Aria regresses from [a] to [b] in Sprint A re-interview | survey result | R-20 triggered; segment thesis re-examined, potentially ADR-012 |
| CLI ships but zero adoption | < 2/10 beta users run `mp init` | Kill CLI tier; refocus web-only with graph + team primitives |
| Pathmode publishes pricing ≤ $15/seat | Public pricing change | Maintain $20 Pro; shift narrative to "graph + git-native" moat |
| OpenSpec adds hosted tier | Public announcement | Accelerate Team-tier primitives + Linear bridge |
| ChatPRD ships graph view | Product update | Accelerate our AI drafting bolt-on to match |
| Can't recruit 20 real users | Week 1 of Sprint C < 10 leads | Extend recruit phase 2 weeks; layer paid LinkedIn sponsor content |
| Real Sean Ellis < 15% at Sprint C gate | Day 14 survey | Hard pivot, ADR-012; probably wrong segment thesis |

---

## 9. Post-launch (Phase 13 preview — scope, not plan)

If Sprint C gate passes, Phase 13 is the growth sprint:
- Paid acquisition experiments (LinkedIn, Reddit sponsored)
- Referral program (1 month free per referred paying user)
- Content marketing (2 blog posts/week for first 4 weeks)
- Retention instrumentation deepening (cohort analysis, feature usage heatmaps)
- First hire decision: second engineer or growth marketer

Explicitly **not in Phase 13**: Team-tier feature deepening beyond B.2, enterprise sales, SOC2 audit. Those are Phase 14+.

---

## 10. Hand-off checklist

Before Sprint A kickoff (day -1):
- [x] User explicitly waived review 2026-04-18 per standing autopilot authorization ("никакого ревью не будет"); plan v2 + ADR-009 stand as-is.
- [ ] Sprint A Linear tickets created (A.1-A.6, one each) — founder task day 1
- [x] Re-interview 5-persona roster confirmed (P01, P05, P09, P16, P19) — documented in `sprint_a_reinterview_plan.md`
- [ ] Feature flags infrastructure created — **verified 2026-04-18: no existing infra in codebase**. Decision: ship lightweight env-var based module in `packages/shared/src/featureFlags.ts` (see `docs/rfcs/feature-flags.md` for rationale vs GrowthBook self-host). 6 flags needed: `ff_status_legend`, `ff_orphan_tray`, `ff_status_onboarding`, `ff_team_primitives`, `ff_file_sync`, `ff_graph_layouts`.
- [ ] PostHog project created + SDK installed in web app (non-production key for dev) — **verified 2026-04-18: no posthog-js in `apps/web/package.json`**; install via `pnpm add -F @megaproduct/web posthog-js` in Sprint A week 1
- [ ] Stripe test mode: Pro tier product created at $20/mo for future beta — **verified: no Stripe SDK in api package**; install via `pnpm add -F @megaproduct/api stripe` at Sprint B week 4 (timing matches Sprint C billing need)

Before Sprint B kickoff (end of Sprint A):
- [ ] Sprint A exit re-interview complete, results logged in `synthesis/sprint_a_reinterview.md`
- [ ] ADR-011 (if created — Sprint A re-diagnosis) reviewed; no-go path executed
- [ ] Go path: Sprint B Linear tickets generated
- [x] CLI architecture RFC drafted 2026-04-18 (`docs/rfcs/cli-architecture.md`); senior-eng reviews in Sprint A week 2 to confirm 13.5d estimate and answer 5 open questions
- [ ] Team-primitives Prisma migration dry-run on staging

Before Sprint C kickoff (end of Sprint B):
- [ ] Sprint B exit re-interview complete
- [ ] Waitlist has ≥ 20 email signups
- [ ] Sprint C recruit playbook scripts personalized
- [ ] PostHog events live in production
- [ ] Stripe live mode: Pro tier available for purchase
- [ ] Onboarding flow end-to-end validated (signup → first project → first req → graph view → comment → invite teammate)

---

This is the plan. Every downstream artifact (Linear tickets, Prisma migrations, CLI architecture RFC, recruit DM scripts) references this document as source.
