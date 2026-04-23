# Sprint A Day 1-3 Re-interview — Synthesis + Exit-Gate Verdict

> **Date**: 2026-04-23 (compressed execution: sprint_a_reinterview_plan.md v2 had Day 15-21 window; user elected early run to inform Day 4+ roadmap).
> **Scope measured**: A.9 enum merge + T3 milestone-create UI + T8 edge-create Phase 1. A.1-A.5 polish **NOT YET SHIPPED** — re-interview measures Day 1-3 non-negotiable window only, not full Sprint A.
> **Panel**: P01 Alex (solo vibe), P09 Raj (founder/team-lead), P13 Finn (DevTools PM), P16 Aria (ex-eng non-tech founder, PRIMARY ANCHOR), P19 Rafael (AI-first PM).
> **Owner**: orchestrator; 5 synthetic-interview subagents dispatched in parallel.
> **Raw transcripts**: `docs/research/phases/12_ux_review/interviews_sprint_a/persona_P{01,09,13,16,19}.md`

---

## TL;DR

**Exit-gate verdict: GREEN with 1 AMBER caveat.** Sprint B may proceed. Day 4-10 A.1-A.5 polish remains on the critical path; the AMBER is resolvable by shipping that polish as planned.

| Criterion | Target | Measured | Verdict |
|---|---|---|---|
| 1. Sean Ellis Very% | ≥1/5 OR 3/5 sentiment shift | 1/5 Very + 4/5 sentiment shift | 🟢 GREEN |
| 2. Friction list shrinks ≥50% | ≥50% vs baseline | Blockers 3→0 (100%) but aggregate unchanged — A.1-A.5 still open | 🟡 AMBER |
| 3. No NEW high-severity friction | 0 | 0 high-severity; 7 low-severity nits (field labels, missing toasts) | 🟢 GREEN |
| 4. T3 completion <30s | ≥3/5 | 5/5 (range ~15-22s) | 🟢 GREEN |
| 5. T8 completion <45s | ≥3/5 | 5/5 (range ~19-35s) | 🟢 GREEN |
| 6. Aria Q30 anchor | [a] held OR strengthened | [a] **held conditional** (condition migrated floor→ceiling) | 🟢 GREEN |

**R-20 status**: Aria anchor NOT regressed. ADR-010 §E 60-day commitment on track (53 days remaining to 2026-06-17 hard gate). Condition migrated from "T3 + T8 UI must ship" (now MET) to "MCP + Activity feed must ship" — this shifts R-20 from Sprint A concern to Sprint B concern. Recommend explicit follow-up ADR when Sprint B scope is finalized.

---

## Sean Ellis + NPS tally

| Persona | Q16 (12.3 baseline) | Q16 (12.7 walkthrough) | Q16 (Sprint A re-int) | Δ |
|---|---|---|---|---|
| P01 Alex | [b] Somewhat | [b] Somewhat | [b] Somewhat | 0 letter · rationale ↗ |
| P09 Raj | [b] Somewhat | [b] Somewhat | [b] Somewhat | 0 letter · rationale ↗ |
| P13 Finn | [b] Somewhat | [b] Somewhat | [b] Somewhat (closer to [a]) | 0 letter · gap narrowed |
| P16 Aria | **[a] Very** | [a] trajectory | **[a] Very (held conditional)** | 0 letter · condition migrated |
| P19 Rafael | [b] Somewhat | [b] Somewhat | [b] Somewhat | 0 letter · rationale ↗ |

**Very%**: 1/5 = 20% (Aria). Threshold ≥1/5 met.
**Sentiment shift**: 4/5 [b] personas explicitly narrowed the rationale-gap to [a] (no longer "can't author in UI"; now "authoring works, waiting on plumbing / AI surface / team primitives").

| Persona | NPS 12.3 | NPS 12.7 | NPS Sprint A | Δ vs 12.7 |
|---|---|---|---|---|
| P01 | 6 | 5 | 7 | +2 |
| P09 | 6 | 5 | 7 | +2 |
| P13 | 7 | 6 | 8 | +2 |
| P16 | 8 | 7 | 8 | +1 (restored baseline) |
| P19 | 7 | 6 | 7 | +1 (restored baseline) |
| **Avg** | **6.8** | **5.8** | **7.4** | **+1.6** |

**NPS signal**: unanimous recovery. Every persona either restored baseline or exceeded it. +1.6 avg vs Phase 12.7 is the largest single-ship NPS move observed in the project. Directly attributable to T3 + T8 blocker removal.

---

## T3 + T8 completion verification (Q28 / Q29)

### T3 — Milestone create (acceptance: ≥3/5 in <30s)

| Persona | Entry path | First-attempt time | Walls / nits |
|---|---|---|---|
| P01 Alex | Populated-state ghost "+ Add" | ~18s | None. Field set "just right." |
| P09 Raj | Empty-state primary CTA → populated ghost | ~22s / ~18s / ~15s | None. Hardcap helper text nice. |
| P13 Finn | Populated-state ghost | ~22s | Ghost button smaller target than empty-state; recommend visual insurance for second-milestone-moment discovery |
| P16 Aria | Populated-state ghost | ~18s | None. "Miller's law" copy sets quality precedent for future helpers. |
| P19 Rafael | Populated-state ghost | ~20s | (a) Label inconsistency "+ Add milestone" (empty) vs "+ Add" (populated); (b) "Miller's law" copy too clever for non-psych PMs — replace with "Max accepted per milestone (default 7)"; (c) seed milestone names "v0 Foundation Fix" reads engineering-y, not PM-y |

**Result**: 5/5 PASS (well under acceptance threshold of 3/5). **Avg 19s**. 🟢

### T8 — Edge create (acceptance: ≥3/5 in <45s)

| Persona | Entry path | First-attempt time | Walls / nits |
|---|---|---|---|
| P01 Alex | RequirementDetail → Dependencies → "+ Add dependency" | ~28s | Paused to scan 6 edge types but no wall. No drag-to-create from graph = mental-model mismatch (deferred Phase 2). |
| P09 Raj | RequirementDetail → Dependencies | ~32s (first) / ~20s (2nd) | Direction toggle lacks preview sentence ("R5 depends on R4") — reversed-edge risk under deadline pressure. |
| P13 Finn | RequirementDetail → Dependencies | ~19s | None. Cycle-error copy PM-friendly. Requests hover-tooltip for 6 edge-type semantics; multi-select batch-add. |
| P16 Aria | RequirementDetail → Dependencies | ~35s | Mental-model reset ~8s searching graph canvas before realizing entry is detail-pane. Drag-to-connect in graph is Sprint B. Cycle-error copy "precedent-setting." |
| P19 Rafael | RequirementDetail → Dependencies | ~30s | (a) No success toast on 201 — drawer closes silently; (b) No inline tooltip on edge types. |

**Result**: 5/5 PASS (well under acceptance threshold of 3/5). **Avg 29s**. 🟢

**Cross-persona pattern**: 3/5 personas (P01, P09, P16) flagged the graph-as-entry-point gap — drag-to-create was deferred Phase 2. For graph-first personas (Aria especially), the detail-pane route is a 5-10s discovery tax. Signal: prioritise drag-to-create in Sprint B.

---

## Friction delta — per persona

### Blockers resolved (all 5 personas)

| Before (Phase 12.7) | After (Sprint A Day 1-3) |
|---|---|
| T3 milestone-create API-only | 🟢 UI shipped, <30s completion verified |
| T8 edge-create API-only | 🟢 UI shipped (detail-pane entry), <45s verified |
| A.9 Active/InProgress status overlap | 🟢 enum merged to 6 |

### Still-open (Sprint A Day 4-10 scope — A.1-A.5)

Universally flagged by all 5 personas in re-interview:

- **A.1 color legend** — 5/5 still reverse-engineer status colors & edge types; most-common source of friction in structured feedback
- **A.2 "8 of 7 max" copy** — 5/5 still flag as contradictory on locked v0
- **A.3 orphan-node cluster** — 5/5 still read bottom row as debug footer; P16 + P09 + P13 call it most-damaging visual defect
- **A.4 status semantics explainer** — 3/5 explicit asks (P13, P19, P16); P01 + P09 implicit
- **A.5 status-detail desync** — 2/5 explicit reports (P13, P16); low discovery rate but trust-breaking when seen

### Still-open (Sprint B+ scope — surfaced by re-interview as priority-bearing)

Ranked by cross-persona demand:

1. **Assignee / owner field** (P09, P13, P19 — team/PM segments) — breaks "who's on this" daily loop
2. **Acceptance-criteria field separate from description** (P13, P19 — PM segment)
3. **Linear push / bidirectional sync** (P13, P19 — PM segment flip condition for [a])
4. **AI-draft / "Generate from title" affordance** (P19 — core PM workflow, P01 implicit)
5. **MCP server for Claude Desktop querying** (P16 — Aria ceiling unlock; P19 — AI-PM ask) ⚠ R-20 migration target
6. **Activity feed / enforcement telemetry** (P16 — Aria ceiling unlock; P01 partial) ⚠ R-20 migration target
7. **Drag-to-connect edge in graph view** (P01, P09, P16 — graph-first personas)
8. **Hover-highlight subgraph + "Show blocked" filter** (P16, P13)
9. **Comment thread per requirement** (P13, P16 — team-of-2+ async)
10. **"Last updated" timestamp on shared-link view** (P16 — velocity signal for stakeholders)
11. **User-story template** ("As X, I want Y so that Z") (P19)
12. **Edge-type inline documentation** (P19, P13 — hover tooltip on 6 types)

### New nits introduced by Day 1-3 ship (all low-severity)

| Nit | Source | Fix effort |
|---|---|---|
| T8 drawer direction toggle lacks preview sentence | P09 | 1h copy change |
| T3 label inconsistency "+ Add milestone" (empty) vs "+ Add" (populated) | P19 | 30min copy change |
| T3 hardCap "Miller's law" copy too clever for non-psych PMs | P19 | 30min copy change |
| T8 drawer no success toast on 201 | P19 | 1h (existing toast primitive) |
| T8 edge-type dropdown lacks inline tooltip docs | P13, P19 | 2h (copy + tooltip wiring) |
| T3 ghost "+ Add" button smaller target than primary CTA | P13 | 1h (hover state / size) |
| Graph-side drag-to-create absent (Phase 2 deferred) | P01, P09, P16 | Sprint B scope — 16h+ |

**Total nit-fix bundle estimated**: ~6h copy/polish + Sprint B scope for graph-side.

---

## Aria anchor — Q30 deep dive (R-20 status)

> **Aria's Q30 verdict**: **[a] held conditional** — T3 + T8 + A.9 closed the Phase 12.7 floor condition; condition migrated to ceiling (MCP + Activity feed).

### What changed for Aria

- Authoring-parity with Mermaid + Pathmode reached at primitive-creation layer: she can now create milestones and dependencies in-UI, migration cost from Mermaid is payable.
- NPS restored to baseline 8 (Phase 12.7 had regressed to 7 specifically because T3 + T8 were unshipped).
- WTP recovered $25 → $40 to match Phase 12.3 baseline.
- Hooks.json export still targets contractor's stack; guest-link view still portfolio-quality.

### What prevents unconditional [a]

Aria's ceiling conditions (unchanged from Phase 12.3 Q8 + Q14 asks):

1. **MCP surface for Claude Desktop querying** — she wants to ask her graph questions conversationally ("show me all MUSTs not in v1"). Unshipped.
2. **Activity feed / enforcement telemetry** — without in-product evidence that scope-lock actually BLOCKED a contractor's AI edit, the core value prop is a marketing claim. Unshipped.
3. (Minor) Funding / trust / data-export-guarantee page — 18-month longevity concern.

### What would flip Aria [a] → [b] (regression risk)

1. If Sprint B-C fails to ship EITHER Activity feed OR MCP by end of 60-day window (2026-06-17).
2. If any new high-severity friction introduced in Day 4-10 polish (no evidence of this in Sprint A Day 1-3 re-interview).
3. If a better-funded competitor (Tana, Pathmode) launches an equivalent scope-lock enforcement layer before we ship Activity feed. Current Pathmode + Tana cards don't claim scope-lock; low risk but monitor.

### R-20 follow-up

- **Status change**: from "Sprint A critical" (was T3 + T8 UI ship by 2026-06-17) → **"Sprint B critical"** (Activity feed OR MCP ship by 2026-06-17).
- **New gate**: schedule Aria check-in re-interview (N=1, Q30-only, ~1h) at Sprint B mid-point to measure whether Activity feed / MCP progress holds [a] conditional vs regresses to [b].
- **ADR action**: draft follow-up note to ADR-010 §E reflecting condition migration. If Sprint B scope does not include Activity feed or MCP in P0 tickets, escalate to user for re-scoping decision.

---

## Persona-informed roadmap proposals ("новый план" per user framing)

Each persona was asked via Q26-Q27 what they'd prioritise next. Patterns converge:

### Block A: Finish Sprint A polish (Day 4-10) — on critical path, already planned

Ship A.1 + A.2 + A.3 + A.4 + A.5 as scheduled. Cross-persona: this is the single highest-cross-persona-density friction bundle. Every persona flagged every item.

### Block B: Sprint B ticket candidates (re-interview-derived, prioritised by cross-segment signal)

In descending impact × cross-persona-demand order:

| # | Ticket | Personas unlocked | Est. effort | Rationale |
|---|---|---|---|---|
| 1 | **T11 MCP surface (Claude Desktop)** | P16 (unlocks unconditional [a]), P19 (AI-PM core), P01 (live-sync) | 12-24h | R-20 critical; Aria anchor ceiling condition; AI-PM segment reach |
| 2 | **T12 Activity feed / enforcement telemetry** | P16 (unlocks unconditional [a]), P01 partial | 16h | R-20 critical; makes scope-lock value prop verifiable in-product |
| 3 | **T8 Phase 2: drag-to-connect in graph** | P01, P09, P16 (graph-first personas), Aria friction reducer | 16h | Closes graph-as-entry-point gap; 3/5 personas flagged in re-interview |
| 4 | **Assignee + owner field** | P09, P13, P19 (team + PM segments) | 8h | Unblocks team-primitives workflow (P09 "team still on Sheets+Slack") |
| 5 | **Acceptance-criteria field** (separate from description) | P13, P19 (PM segment) | 6h | PM-standard field; flipping P13/P19 Sean Ellis [b]→[a] requires this |
| 6 | **AI-draft "Generate from title"** | P19 (core PM workflow), P01 | 12-16h | ChatPRD table-stakes; PM segment floor condition |
| 7 | **Linear push** (one-way then bi-directional) | P13, P19 | 16-24h | PM segment flip condition; handoff-to-eng |
| 8 | **Hover-highlight blocked subgraph + "Show blocked" filter** | P16, P13 | 8h | Graph readability for Aria's Q19 biggest-friction [d] (deps unclear) |
| 9 | **Comment thread per requirement** | P13, P16 | 12h | Async team-of-2+ workflow |
| 10 | **"Last updated" on shared-link view** | P16, P19 (stakeholder artifact) | 4h | Low-effort velocity signal for guest viewers |

**Block B total**: ~110-155h. Suggests Sprint B at ~3 weeks with aggressive scoping (#1 + #2 + #3 + #4 bare minimum for R-20 + team segment = 52h; rest spillover to Sprint C).

### Block C: Nit polish bundle (~6h copy / small fixes)

All low-severity items from "New nits introduced" table above. Can be batched into a single half-day commit during Sprint A Day 4-10 without disrupting A.1-A.5.

### Block D: Sprint C+ candidates (not surfaced by re-interview as priority-bearing)

From personas' Q14 ("6 months from now") answers:
- Multiplayer cursors (P16)
- Mermaid export (P16 for investor decks)
- Jira bidirectional (P09)
- OpenAPI / Swagger export for AI agents (P13)
- SOC2 + audit log (P16 residual concern, P19 enterprise readiness)
- White-label guest view (P09)

---

## Anti-hallucination spot-checks

Per protocol: orchestrator spot-checks 3 random Q/A pairs per persona for groundedness vs baseline + walkthrough.

- **P01 Q11** (compare to current workflow): cites Notion + Mermaid (baseline) ✓; cites "T3/T8 shipped on Day 3 instead of Sprint B as I feared" (re-interview-specific, plausible reasoning). 0 contradictions.
- **P09 Q18** (view preference): cites [a] List only (baseline) — unchanged ✓.
- **P13 Q24** (rank 4 tools): order consistent with baseline Q24 (Linear > this tool > Notion > OpenSpec or equivalent). 0 contradictions.
- **P16 Q16** (Sean Ellis [a]): cites Phase 12.3 baseline [a] and Phase 12.7 [a] trajectory — consistent ✓.
- **P19 Q25** (forced pick): cites Notion per baseline Q25 ✓.

**Aggregate**: 0 hallucination flags raised by subagents; 0 contradictions detected by orchestrator spot-check. Re-interview data treated as valid input for exit-gate decision.

---

## Decision + next steps

- ✅ **Sprint B kickoff authorised** (Day 11+ per `iteration_plan.md` §10).
- ⚠ **Day 4-10 A.1-A.5 polish remains non-negotiable** — Criterion 2 AMBER resolves to GREEN only if A.1-A.5 ship on schedule.
- ⚠ **R-20 follow-up**: draft supplement to ADR-010 §E documenting Aria condition migration (floor → ceiling). If user confirms Sprint B P0 includes T11 MCP + T12 Activity feed, no escalation needed. Otherwise re-scope.
- 📋 **Schedule Aria mid-Sprint-B Q30-only check** (~1h effort, ~2026-05-07 wall clock) to monitor R-20 trajectory.
- 📋 **Nit-polish bundle** (~6h) can be scheduled into Day 4-10 without disrupting A.1-A.5 scope.
- 📋 **Sprint B scoping discussion** with user using Block B table above — 10 tickets ordered by cross-persona-unlock impact.

## Related artifacts

- `docs/research/phases/12_ux_review/interviews_sprint_a/persona_P{01,09,13,16,19}.md` — raw transcripts
- `docs/research/phases/12_ux_review/sprint_a_reinterview_plan.md` — v2 protocol
- `docs/research/phases/12_ux_review/iteration_plan.md` §3.3 — exit gate spec
- `docs/research/phases/12_ux_review/risk_register.md` R-19 MEDIUM (resolved — Day 1-3 shipped on time), R-20 HIGH (migrated — see §Aria anchor above)
- `docs/adr/ADR-010*.md` §E — Aria 60-day commitment (R-20 parent)
- `docs/research/phases/12_ux_review/stimulus/_notes.md` — stimulus delta describing Day 1-3 ship
