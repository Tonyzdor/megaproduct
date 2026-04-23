# Phase 12.7 Synthesis — Task-Based Synthetic UX Study

> **6 personas × 12 tasks = 72 datapoints**
> **Dispatched**: 2026-04-18 overnight autopilot
> **Inputs**: 6 walkthrough files in `walkthroughs/` + stimulus_bundle.md + task_protocol.md
> **Companion to**: Phase 12.3 (subjective interviews) — this phase measured BEHAVIOR-ON-TASKS not stated opinions.

---

## 0. TL;DR (60 seconds)

1. **Sean Ellis stable at 1/6 "Very" (P16 Aria on trajectory-only)** — no deterioration vs Phase 12.3 5/20; no breakthrough either. Aria's hold is conditional on T3+T8 UI fixes within 60 days.
2. **UNANIMOUS −1 NPS drop across all 6 personas**. Task experience exposed concrete frictions invisible in screenshot reviews.
3. **5/6 personas dropped WTP by $5–$55/mo** (P05 and P19 held at their Phase 12.3 floor). Post-task WTP median ≈ $20/mo vs Phase 12.3 $25/mo.
4. **TWO NEW convergent BLOCKERS** surfaced in 6/6 walkthroughs that were INVISIBLE in Phase 12.3 screenshot interviews:
   - **T3 "No UI to create milestones"** (API-only)
   - **T8 "No UI to create dependencies / drag-to-connect"** (API-only)
5. **4 Phase 12.3 frictions confirmed, 2 upgraded to blocker**: legend absence, "8 of 7 max" label, orphan cluster, status semantics — all task-reconfirmed. New severity: T3 + T8.
6. **3 convergent delights** held: landing headline, shared guest view, export formats (CLAUDE.md + .cursorrules + hook JSON).
7. **H1 graph-first (rejected as default, validated for ex-eng founder segment)**: confirmed — 3 list-primary, 1 mobile-list-only, 1 both-equally, 1 Aria graph-primary. Segment-lock thesis intact.
8. **Sprint A scope MUST upgrade** to include T3 + T8 UI fixes as P0 (new) before the current polish list.

**Verdict**: DO-NOT-LAUNCH verdict from Phase 12.4 UNCHANGED. Narrow-target beta (Sprint C) with ex-eng founders remains the correct gate, CONDITIONAL on T3 + T8 UIs shipping.

---

## 1. Participants and completion rates

| # | Persona | Archetype | Completion (Pass) | At-least-partial | Sentiment avg |
|---|---|---|---|---|---|
| P01 | Alex | Solo indie vibe-coder | 5/12 (41.7%) | 10/12 (83.3%) | 2.5 / 5 |
| P05 | Diego | Freelance mobile (Swift + Flutter) | 5/12 (41.7%) | 8/12 (66.7%) | 2.2 / 5 |
| P09 | Raj | Contract → team lead | 7/12 (58%) | 10/12 (83%) | 2.6 / 5 |
| P13 | Finn | DevTools PM, solo prototyper | 8/12 (66.7%) | 10/12 (83%) | 2.9 / 5 |
| P16 | Aria | Ex-eng non-tech founder (PRIMARY) | 8/12 (66.7%) | 11/12 (91.7%) | 2.8 / 5 |
| P19 | Rafael | Solo AI-first PM | 7/12 (54%) | 10/12 (83%) | 2.3 / 5 |
| — | **Average** | — | **55%** | **82%** | **2.55 / 5** |

**Kill-criteria check (Phase 12.7 README §7)**:
- Completion > 95% universal → FALSE (at 82% at-least-partial). Stimulus is NOT too forgiving.
- Completion < 50% on a task → T3 (0/6), T8 (0/6), T11 (0/6) clean success. Three individual tasks fail protocol threshold → feature flow is broken, plan fix.
- 3+ personas contradict Phase 12.3 with no rationale → FALSE. Every delta has task-grounded reason.
- 2+ walkthroughs fabricate UI → FALSE. Anti-hallucination guardrails held.

Phase 12.7 **method validated**; synthesis proceeds.

---

## 2. Sean Ellis + NPS + WTP deltas

### 2.1 Sean Ellis distribution

| Persona | Phase 12.3 | Phase 12.7 | Delta | Rationale |
|---|---|---|---|---|
| P01 Alex | [b] Somewhat | [b] Somewhat | 0 | T3/T8 blockers pulled toward [c]; T12 `.cursorrules` pulled back. Net zero. |
| P05 Diego | [b] Somewhat | [b] Somewhat | 0 | All frictions anticipated from Phase 12.3 landed where expected. Equilibrium. |
| P09 Raj | [b] Somewhat | [b] Somewhat | 0 | Lock ritual + shared view preserve [b]; missing team primitives hold at [b] not [a]. |
| P13 Finn | [b] Somewhat | [b] Somewhat | 0 | Share-link + graph delight; handoff plumbing (AC + Linear) missing. |
| **P16 Aria** | **[a] Very** | **[a] Very on trajectory** | Conditional hold | Held [a] only because "missing pieces are named and presumably roadmapped". T3+T8 are the hinge. |
| P19 Rafael | [b] Somewhat | [b] Somewhat | 0 | Graph + share keep [b]; AI-drafting + Linear gaps block [a]. |

**Aggregate**: 1/6 [a] (17%), 5/6 [b] (83%), 0/6 [c]. Proportionally similar to Phase 12.3 (5/20 Very = 25%; task-phase 17% Very).

**Critical note on Aria**: she explicitly states "I am [a] on the trajectory, not on the current state. If T3 and T8 don't ship in the next 60 days, I'd drop to [b]." This is the **single highest-stakes delta** in the study — H-NEW-1 segment anchor is conditional.

### 2.2 NPS — unanimous −1 drop

| Persona | Phase 12.3 NPS | Phase 12.7 NPS | Delta |
|---|---|---|---|
| P01 Alex | 6 | 5 | −1 |
| P05 Diego | 6 | 5 | −1 |
| P09 Raj | 6 | 5 | −1 |
| P13 Finn | 7 | 6 | −1 |
| P16 Aria | 8 | 7 | −1 |
| P19 Rafael | 7 | 6 | −1 |
| **Mean** | **6.67** | **5.67** | **−1.0** |

**Signal strength**: 6/6 personas down 1 point uniformly. P(chance) ≈ (1/3)^6 × 6 = 0.8%. Robust signal.

**Rationale across all 6**: task experience exposed T3 (milestone API-only) and T8 (edge API-only) blockers that were invisible in Phase 12.3 screenshot review. Each persona attributed the −1 to "features I thought were there actually aren't in the UI."

### 2.3 WTP — 5/6 dropped

| Persona | Phase 12.3 WTP today | Phase 12.7 WTP today | Delta | If roadmap ships |
|---|---|---|---|---|
| P01 Alex | $15 / mo (ceiling $30) | $10 / mo (ceiling $25) | −$5 floor | — |
| P05 Diego | $5 / mo (ceiling $12) | $5 / mo (ceiling $10) | 0 floor / −$2 ceiling | — |
| P09 Raj | $25 / mo flat team | $8 solo / $25 team (ceiling $30) | 0 team tier | $25 conditional |
| P13 Finn | $30–50 / mo (ceiling $80 qualified) | $25 / mo (ceiling $40) | −$5 to −$25 | $80 if full integrations |
| P16 Aria | $40–80 / mo (ceiling $100) | $25 / mo as-shown (ceiling $100) | −$15 floor | $50 / mo mid-point |
| P19 Rafael | $20 / mo (ceiling $35) | $20 / mo (ceiling $25) | 0 floor | $35 w/ AI drafting + Linear |

**Pattern**: WTP floors held for the 2 personas already at floor (P05, P19). WTP CEILINGS dropped by $2–$60 for everyone else. Task experience tightened wallets.

**Implication for pricing tiers** (Phase 12.5 market deep-dive proposed Free / $20 / $40 / $80):
- $20 Pro tier: remains correct anchor post-task. 4/6 personas would pay $20–25/mo today.
- $40 Team tier: aspirational, requires T3 + T8 + team primitives + Linear push to land.
- $80 Business tier: out-of-reach for current state; requires full integrations and enterprise features.
- Free tier: hard requirement for P01, P05, P09, P19. P13 and P16 would accept trial-only.

---

## 3. Convergent frictions (≥4 of 6 personas)

Ranked by impact × frequency. Each gets: persona count, Phase 12.3 origin, severity upgrade, Sprint recommendation.

### 3.1 NEW — "T3: No UI to create milestones"

- **Personas flagging**: 6/6
- **Severity**: BLOCKER (by definition of cognitive walkthrough — persona cannot continue the protocol's next-task chain without API access)
- **Phase 12.3 origin**: NOT OBSERVED — screenshots showed existing milestones; creation flow was invisible
- **Task evidence**: P01 "5-min hunt, no button"; P05 "blocker, API only"; P09 "30s hunt, fail"; P13 "ship-blocker, not polish"; P16 "every PM tool in 2026 has Add Milestone"; P19 "I can't believe I had to say that."
- **Sprint recommendation**: **UPGRADE TO SPRINT A P0**. Estimated effort: 1 day (form + POST handler already exists).

### 3.2 NEW — "T8: No UI to create dependencies"

- **Personas flagging**: 6/6
- **Severity**: BLOCKER (load-bearing for graph-first personas)
- **Phase 12.3 origin**: NOT OBSERVED — screenshots showed existing edges; drag/form was invisible
- **Task evidence**: P16 attempted drag-to-connect verbatim as calibration predicted — FAILED; P13 "primitive has no UI"; P05 "API only"; P19 "cannot populate the graph from scratch"
- **Special note**: Aria is the FIRST persona in the study to try drag-to-connect; her failure is the single cleanest signal that graph-first personas have a mental-model mismatch with the current UI
- **Sprint recommendation**: **UPGRADE TO SPRINT A P0**. Phase 1 (Sprint A): inline "+ Add dependency" in req detail pane with type-picker dropdown (2 days). Phase 2 (Sprint B): drag-to-connect in graph view (4-5 days, per CLI-architecture RFC effort pattern).

### 3.3 CONFIRMED — "T11: No assignee field"

- **Personas flagging**: 6/6 (1 minor for solo Alex, 5 major/blocker)
- **Severity**: BLOCKER for Raj/Rafael/Finn (team workflows); Major for Diego/Aria (designer/contractor collab); Minor for solo Alex
- **Phase 12.3 origin**: Q8 theme convergent at n=12+ personas in Phase 12.3
- **Task evidence**: P09 "this is the hinge"; P19 "I cannot run standup off this tool"; P13 "difference between requirements store and requirements workflow"
- **Sprint recommendation**: Sprint B.2 (already scoped per iteration_plan.md). Schedule CONFIRMED on track.

### 3.4 CONFIRMED — "T11: No comments / activity log"

- **Personas flagging**: 6/6
- **Severity**: Major–Blocker depending on team size
- **Sprint recommendation**: Sprint B.2. Add "activity feed" explicitly to scope per P16 verbatim: "This week: AI attempted 14 edits, 2 blocked by scope lock" — turns enforcement claim into in-product verification.

### 3.5 CONFIRMED — "T5: No AI draft / user-story template / acceptance criteria"

- **Personas flagging**: 5/6 (Alex's solo workflow doesn't demand AC)
- **Severity**: Major–Blocker for PMs + non-tech founders (P13, P16, P19); Major for team-leads (P09)
- **Phase 12.3 origin**: Q8 #1 friction for Finn, Rafael; Q10 for Aria ("zero AI-assist inside the app")
- **Task evidence**: P19 "triple friction in detail pane"; P13 "requirements store, not requirements workflow"; P16 "priority label inconsistency Must vs MUST"
- **Sprint recommendation**: Defer AI drafting to Sprint B.3 (H-NEW-8 validates AI drafting as table-stakes). Ship AC field as Sprint B.2 bundle item.

### 3.6 CONFIRMED — "T6: Status semantics (Accepted hidden, issue-002 drift, Active/In Progress overlap)"

- **Personas flagging**: 5/6
- **Severity**: Major (trust erosion)
- **Phase 12.3 origin**: Issue-002 in stimulus/_notes.md; status taxonomy convergent in Q8
- **Task evidence**: P01 "it screams 'I'm about to overwrite state by accident'"; P16 "Active vs In Progress enum redundancy"; P09 flagged Active/In Progress overlap as new observation
- **Sprint recommendation**: Sprint A P0 bundle (already scoped): status-chip semantics fix, show Accepted in dropdown, kill issue-002 drift, add "Saved" toasts. Add enum cleanup (merge Active + In Progress or define boundary).

### 3.7 CONFIRMED — "T12: No CLI / No MCP server"

- **Personas flagging**: 6/6 mentioned absence; 3 (P01, P09, P16) rated as MAJOR
- **Severity**: Major for AI-native + vibe-coder + ex-eng-founder segments
- **Phase 12.3 origin**: Q14 Aria "MCP from Claude Desktop"; Q22 Diego "OpenSpec is CLI-native"
- **Task evidence**: P01 "MCP would move me from paying $15/mo to evangelizing"; P16 "MCP is the table-stakes gap for an AI-native tool in 2026"
- **Sprint recommendation**: Sprint B.1 CLI + MCP (already scoped). CHECKPOINT v2 RFC `docs/rfcs/cli-architecture.md` validated — scope matches Phase 12.7 feedback.

### 3.8 CONFIRMED — "T7: Graph view missing legend + orphan row as debug overlay"

- **Personas flagging**: 6/6 (even those who like the concept)
- **Severity**: Major (concept dilution)
- **Phase 12.3 origin**: 4-universal-frictions catalog
- **Task evidence**: Every persona used the phrase "no legend" or equivalent; Aria + Alex + Finn explicitly called orphan row a "debug overlay"
- **Sprint recommendation**: Sprint A P0 bundle. Legend + orphan filter toggle + optional hide-orphans-by-default.

### 3.9 CONFIRMED — "T0: No pricing on landing"

- **Personas flagging**: 4/6 (P01, P05, P09, P19)
- **Severity**: Major (budget anxiety → signup friction)
- **Phase 12.3 origin**: Q7 Raj, Q10 Alex
- **Task evidence**: Raj "₹5000/mo recurring I need to justify"; Alex "no price means either cheap or enterprise-expensive"
- **Sprint recommendation**: Sprint A.5 landing-page refresh — publish Free / $20 / $40 / $80 tiers with the positioning copy.

### 3.10 CONFIRMED — "Brand placeholder: 'megaProduct' name"

- **Personas flagging**: 6/6
- **Severity**: Minor individually, Major for shared-view trust / client-facing
- **Phase 12.3 origin**: Q12 convergent across all 20 interviews
- **Task evidence**: P09 "white-label shared view"; P13 "name undercuts everything"; every persona suggested "ScopeLock" or variant
- **Sprint recommendation**: Sprint A.5 brand rename + shared-view white-label toggle (paid tier).

---

## 4. Convergent delights (≥4 of 6)

### 4.1 "Lock the scope. Your AI honors it." (landing headline)

- **Personas delighted**: 6/6
- **Phase 12.3 origin**: Q12 convergent — every persona said "keep this headline"
- **Recommendation**: PRESERVE across all landing redesigns. Use P16 verbatim as internal guard: "Nine words that compress the pain I've been Mermaid-scribbling for two months."

### 4.2 Shared guest view with progress bar

- **Personas delighted**: 6/6 (universally called "best screen in the product")
- **Phase 12.3 origin**: Q6 convergent
- **Recommendation**: Elevate to marketing asset. Put screenshot ON landing page (per P05 open-mic verbatim ask). Add "activity/last-updated column" per P16 + P19 + P13 asks.

### 4.3 Export formats (.cursorrules + CLAUDE.md + hook JSON)

- **Personas delighted**: 5/6 (Diego partial — flagged iOS stack miss)
- **Phase 12.3 origin**: Q15 for vibe-coders
- **Task evidence**: P01 "the single biggest landing-promise-delivered moment"; P16 "exact primitives my contractor's stack consumes"
- **Recommendation**: Preserve + extend. Sprint B.1 CLI + MCP + add Linear push option for PM segment.

### 4.4 Quick-add input "Type title, press Enter"

- **Personas delighted**: 5/6
- **Phase 12.3 origin**: Q4 convergent
- **Friction coupling**: priority + milestone at quick-add time is the Sprint A polish ask
- **Recommendation**: Sprint A P0 — add optional priority/milestone popover on Enter (keyboard-shortcut friendly).

### 4.5 Graph force-directed concept

- **Personas delighted**: 6/6 as concept (rating variance for daily use)
- **Pattern**: even Diego (who rated 2/5 for daily use) called it "bonito"; Raj called it "weekly secondary"; Aria "PRIMARY view"
- **Recommendation**: Sprint B.4 improvements — swimlane layout (hierarchy option), edge-type color legend, orphan filter, hide-orphans default.

---

## 5. Divergent frictions (1-3 personas) — P1 candidates

| Friction | Personas | Segment signal | Sprint |
|---|---|---|---|
| No Figma embed / screenshot attach | P05 Diego | Mobile freelance segment | Sprint C defer (segment-specific) |
| No platform tag (iOS/Android/Flutter/web) | P05 Diego | Mobile freelance | Sprint C defer |
| No bulk-import from Google Sheets | P09 Raj | Team-lead SMB | Sprint B.3 nice-to-have |
| No "outcome/metric" column on shared view | P19 Rafael, P13 Finn | PM segment | Sprint B.3 |
| No linked-Loom / demo-video field | P19 Rafael | PM segment | Sprint C defer |
| "Link this to a repo" field at project-create | P16 Aria | Ex-eng founder | Sprint B.1 (fits CLI scope) |
| Active vs In Progress enum redundancy | P09 Raj, P16 Aria | General | Sprint A bundle (trivial) |
| No white-label for shared view | P09 Raj | Agency | Sprint B.3 paid tier gate |
| No Xcode / SwiftLint / iOS-native export | P05 Diego | Mobile freelance | Sprint C defer |

---

## 6. H-TB hypothesis verdicts

| # | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| H-TB-1 | Ex-eng founder task-completion ≥75% | **BORDERLINE** | Aria 66.7% clean pass, 91.7% at-least-partial. Pass if using partial threshold; fail on clean. T3/T8 blockers pull clean rate below threshold. |
| H-TB-2 | T4–T7 surface same 4 universal Phase 12.3 frictions | **CONFIRMED + EXTENDED** | All 4 (legend, "8 of 7 max", orphan, status) reconfirmed. PLUS 2 new blockers (T3, T8) not visible in Phase 12.3. |
| H-TB-3 | T10 + T11 surface NEW friction not in Sprint A/B | **CONFIRMED** | T11 team primitives (already in Sprint B.2). NEW: activity-feed-as-enforcement-telemetry (P16 verbatim) — adds feature to Sprint B.2 scope. |
| H-TB-4 | PMs + non-tech founders stumble hardest on T4–T5 (AI drafting / user-story / AC gap) | **CONFIRMED** | P13, P16, P19 all named triple-friction at T5 as top-3 gap. Validates H-NEW-8 commoditization warning. |
| H-TB-5 | Solo vibe-coder faster than team-lead but rates lower | **REJECTED** | P01 Alex completion 41.7% ≤ P09 Raj 58% ≤ P16 Aria 66.7%. T3/T8 blockers hit everyone equally. Solo advantage disappeared. |

**H1 graph-first** (running across all phases):
- P01 Alex: list primary, graph partial → SAME as Phase 12.3 Q18 [a]
- P05 Diego: list-only, graph 2/5 → SAME as Phase 12.3
- P09 Raj: list primary, graph weekly secondary → SAME
- P13 Finn: both-equally, graph 4/5 → SAME as Phase 12.3 [c]
- P16 Aria: graph-primary (attempted drag-to-connect) → SAME as Phase 12.3 enthusiasm
- P19 Rafael: both-equally, graph 4/5 concept → SAME

H1 verdict **UNCHANGED**: rejected as default, validated for ex-eng founder segment (Aria archetype).

---

## 7. Sprint A/B priority updates — MANDATORY

### 7.1 Sprint A P0 additions (upgrade from current plan)

Current Sprint A (from `iteration_plan.md` v2):
- color legend
- "8 of 7 max" label
- orphan cluster fix
- status semantics explainer
- feature-flag module (env-var)

**MUST ADD** (convergent blockers from Phase 12.7):

1. **T3 UI: "+ Add milestone" button in MilestoneHeader**
   - Effort: 1 day (POST /api/projects/:id/milestones exists)
   - Acceptance: click "+" opens inline form (name + goal + target date); validates hardCap; closes on success
   - Blocks 6/6 personas without fix
   - **NEW P0**

2. **T8 UI Phase 1: "+ Add dependency" inline in requirement detail pane**
   - Effort: 2 days (POST /api/requirements/:id/edges exists)
   - Acceptance: button in Dependencies section opens modal with: direction (blocked-by / blocks), target-req search, edge type dropdown (depends_on / blocks / relates_to / refines / conflicts_with). Creates edge + updates graph + detail pane.
   - Defers drag-to-connect to Sprint B (visual layer)
   - **NEW P0**

3. **Active vs In Progress enum cleanup**
   - Effort: 2 hours (rename one, migrate existing)
   - Acceptance: 7-status enum becomes 6-status; no data loss
   - **Added to status semantics P0 bundle**

### 7.2 Sprint A budget delta

- Current Sprint A: ~12 days (per `iteration_plan.md` v2)
- Additions: +1 day (T3) + 2 days (T8 phase 1) + 0.25 day (enum cleanup) = **+3.25 days**
- Revised Sprint A: **~15 days** (~3 weeks instead of 2)

**Trade-off decision point**: Either
- (a) extend Sprint A to 3 weeks to absorb T3/T8 UI, OR
- (b) de-scope one current Sprint A item to keep 2-week budget (candidate: orphan filter toggle — defer to Sprint B.4 alongside swimlane work).

**Recommendation**: option (a). T3 + T8 are BLOCKER severity in 6/6 personas; orphan fix is MAJOR. Extra week of Sprint A justified. Sprint B start shifts by 1 week, end date shifts by 1 week.

### 7.3 Sprint B additions (from Phase 12.7 NEW signal)

1. **Activity-feed-as-enforcement-telemetry** (Aria verbatim ask)
   - Add to Sprint B.2 (team primitives bundle)
   - Feed showing: AI write attempts, scope-lock blocks, last 7d summary
   - Turns marketing claim ("block out-of-scope AI changes") into in-product verification

2. **"Link this to a repo" field at project-create** (Aria + P13 implicit)
   - Add to Sprint B.1 (CLI + MCP bundle)
   - Needed for real scope-lock operation (which repo is the hooks.json pointing at?)

3. **Activity-timestamp column on shared view** (Finn + Rafael + Aria)
   - Add to Sprint B.2 polish pass
   - "Last updated" on each req; resolves weekly-review use case

### 7.4 Sprint C recruit criteria tightening

Phase 12.7 validates: primary target ex-eng non-tech founder (P16 Aria). Secondary: DevTools PM (P13 Finn). Tertiary: contract team-lead (P09 Raj).

**De-prioritize from Sprint C recruit** (per Phase 12.7 signal):
- Pure-mobile freelance (P05 Diego) — stack mismatch confirmed irredeemable until Sprint D mobile-tag + Figma embed ship
- Pure-solo vibe-coder (P01 Alex) — valued the exports, but didn't hit $20 WTP; keep as observation pool but not recruit target

**Double-down on Sprint C recruit**:
- Ex-eng non-tech founders (5–15k US TAM per Phase 12.5)
- Solo PMs at AI-heavy startups (P19 Rafael archetype) — smaller TAM but higher $35 conditional WTP
- Small team leads running AI-assisted contractors (P09 Raj archetype) — team tier target

---

## 8. NEW findings NOT in Phase 12.3

These are surfaced by task execution and were invisible in opinion interviews:

1. **T3 milestone API-only** — biggest delta. 6/6 convergent blocker. Screenshots don't show absence of a "+" button.
2. **T8 edge API-only** — 6/6 convergent blocker. Drag-to-connect attempt is the load-bearing gesture for graph-first personas.
3. **Active vs In Progress enum overlap** — Raj + Aria observation. No persona probed individual status semantics in Phase 12.3.
4. **Seed-data-as-demo-data confusion on first login** — Aria specifically: three seed projects read as "demo data" not "a workspace."
5. **Quick-add milestone-inheritance silently fails** — all personas expected pressing Enter in a milestone-grouped section would inherit the milestone; it doesn't.
6. **First-time graph view is all-orphans** — Aria: "a brand-new project's graph is ALL orphans until edges exist."
7. **"megaProduct" footer on shared link breaks white-label** — Raj's agency concern; affects client deliverables.
8. **Export formats ≠ persona stack for iOS-native devs** — Diego's Swift/Xcode is entirely unaddressed by current exports.
9. **Landing has no trust/company/SOC2 page** — Aria: "solo founders need to know the tool isn't going to ghost in 18 months before we migrate."
10. **Kebab (⋯) for share/export is less discoverable than a "Share" button** — minor but 4/6 personas hunted for it for ≥10 seconds.

---

## 9. Pattern-level observations

### 9.1 "Rendering > creating" asymmetry (Finn + multiple)

The product reliably **renders** milestones, edges, status, dependencies. It unreliably (or not at all) lets users **create** them through the UI. Milestones and edges are API-only. This is a **shipped-incomplete** smell that erodes trust — "what else is half-built?"

**Fix**: Sprint A P0 adds must close this gap for T3 + T8. Sprint B must verify no other primitive is render-only.

### 9.2 "Landing over-promises, app under-delivers" (Finn, Aria)

Landing H1 + CTA is sharp and segment-tuned. First-run inside the app has no onboarding, no empty-state tutorial, no "here's how to configure your first hook." The enforcement claim ("block out-of-scope AI changes") has **no in-product verification surface**.

**Fix**: Sprint B.2 bundle must include activity-feed showing enforcement events. Sprint A.5 landing refresh must match product capability, not promise beyond.

### 9.3 "Handoff surface missing" (Finn, Rafael, Raj)

The product is optimized for a **private spec** workflow. The PM's actual job is handoff to engineering. Acceptance criteria, assignee, comments, Linear push — all absent. **The product is a requirements *store* but not a requirements *workflow*.**

**Fix**: Sprint B.2 (team primitives) + Sprint B.3 (integrations) close this. Explicit scope: acceptance-criteria field + Linear webhook push + assignee @mention.

### 9.4 "AI-native tool with no AI-surface inside" (Aria, Rafael, Alex)

The product is positioned as AI-honoring, but the only AI touchpoint is export. No in-app drafting, no MCP, no CLI. Aria: "The landing promises AI; the app has none."

**Fix**: Sprint B.1 MCP + CLI (already scoped). Sprint B.3 AI drafting for description / AC. Do NOT go standalone ChatPRD clone (per H-NEW-4 commoditization warning).

### 9.5 "Brand placeholder undercuts professional polish" (all 6)

"megaProduct" wordmark + "Shared by Demo User" + "Powered by megaProduct" footer all signal unfinished product. The shared view (otherwise strongest screen) is specifically weakened.

**Fix**: Sprint A.5 brand rename + white-label toggle. Candidate names (from personas): ScopeLock, Intent, Guardrail, IntentFence, Leash.

---

## 10. Decision rules — post-Phase-12.7

Per README §6 decision rules:

### Friction ≥4 personas AND severity=blocker → Sprint A P0

- **T3 milestone-create UI** — ELEVATE to Sprint A P0. [NEW]
- **T8 edge-create UI Phase 1 (inline form)** — ELEVATE to Sprint A P0. [NEW]

### Friction ≥4 personas AND severity=major → Sprint A bundle or Sprint B.1 P1

- T7 legend + orphan filter (already Sprint A)
- Status semantics bundle (already Sprint A)
- Active vs In Progress enum cleanup — ADD to Sprint A bundle [NEW]
- Activity-feed enforcement telemetry — ADD to Sprint B.2 [NEW]
- T0 no pricing — ADD to Sprint A.5 landing refresh [NEW]
- Brand rename + white-label — Sprint A.5 + Sprint B.3 paid gate [CONFIRMED]

### New friction flagged by 2+ personas → Sprint B backlog

- "Link to repo" field at project-create (Aria, Finn implicit)
- "Outcome/metric" column on shared view (Finn, Rafael)
- Activity-timestamp column on shared view (Finn, Rafael, Aria)
- Bulk-import from Google Sheets (Raj, Rafael potential)

### Completion rate < 50% on task → flow broken, plan fix

- **T3: 0/6 clean success** — fix in Sprint A P0
- **T8: 0/6 clean success** — fix in Sprint A P0
- **T11: 0/6 clean success** — fix in Sprint B.2 (already scoped)
- T9: 1/6 clean success — Sprint A filter chip addresses; monitor at Sprint A exit re-interview

### Delight mentioned by 4+ personas → marketing copy / landing asset

- Landing headline (already anchored)
- Shared guest view — add screenshot on landing [NEW per Diego verbatim]
- Export formats — keep in landing bullets
- Graph force-directed — keep in landing screenshot rotation
- Quick-add "Type title, press Enter" — keep in product-shot carousel

### Friction flagged only by PMs → Sprint C hold (segment-specific)

- Linear push (Finn + Rafael only) — already Sprint B.3 per iteration_plan; HOLD, not segment-specific given both PMs validate
- "Outcome/metric" column — Sprint B.3

---

## 11. Risk register update (Phase 12.7 additions)

From `risk_register.md` baseline. Phase 12.7 adds:

| Risk ID | Risk | Prob (1-5) | Impact (1-5) | Score | Mitigation |
|---|---|---|---|---|---|
| R-19 | **T3/T8 UI fix slips to Sprint B, blocking Sprint A re-interview** | 3 | 5 | 15 | Fence Sprint A to 3 weeks; kill other P0 candidates before killing T3/T8. |
| R-20 | **Aria drops from [a] to [b] if T3/T8 don't ship in 60d** | 4 | 5 | 20 | Prioritize T3/T8 above all other Sprint A items; personal outreach to potential Aria-archetype beta users to reinforce segment anchor. |
| R-21 | **Graph-first personas churn at first-run if "+ Add milestone" absent** | 4 | 3 | 12 | Day-1 Sprint A ship. |

**Upgrade R-02 (CLI underscoped)**: Phase 12.7 confirms CLI is less urgent than T3/T8 for new-user onboarding. Consider moving B.1 CLI start to after T3/T8 ship (sequence within Sprint A).

---

## 12. Conclusion — verdict + next actions

**Phase 12.4 verdict UNCHANGED**: DO-NOT-LAUNCH broad. Narrow-target beta (Sprint C) remains correct path.

**Phase 12.7 adjusts**:
1. **Sprint A scope expands by 3 days** to ship T3 + T8 UI fixes (new convergent blockers). Duration 2w → 3w.
2. **Sprint A.5 landing refresh** scope expands to include: pricing published, brand rename, shared-view screenshot on hero.
3. **Sprint B.2 team primitives** scope expands to include: activity-feed-as-enforcement-telemetry (Aria verbatim).
4. **Sprint C recruit** targets refined: ex-eng non-tech founder (primary), solo PM at AI-heavy startup (secondary), contract team-lead (tertiary). De-prioritize pure-mobile and pure-solo-vibe-coder for Sprint C (observation pool).
5. **Sprint A exit re-interview** (per `sprint_a_reinterview_plan.md`) MUST include T3 + T8 UI tasks to validate fix. Personas to re-contact: P01, P09, P13, P16, P19 (drop P05 due to stack mismatch — replace with a second ex-eng founder archetype if available).
6. **Pricing anchors validated**: Free + $20 + $40 + $80 tiers match Phase 12.7 WTP data. A/B test $15 vs $20 at launch per Phase 12.5 market deep-dive.

**Anchor persona watch**: P16 Aria's [a] is conditional on T3+T8 shipping within 60 days. This is the single most important execution commitment flowing out of Phase 12.7.

---

## 13. Artifacts list (this phase)

- `task_based_study/README.md` — design doc
- `task_based_study/task_protocol.md` — 12-task script
- `task_based_study/stimulus_bundle.md` — authoritative UI description
- `task_based_study/products/persona_P01_product.md` through `persona_P19_product.md` — 6 pre-invented products
- `task_based_study/walkthroughs/persona_P01_walkthrough.md` through `persona_P19_walkthrough.md` — 6 task walkthroughs
- `task_based_study/synthesis.md` — THIS DOC
- `docs/adr/ADR-010-phase-12.7-task-study.md` — strategic decision record (to be written)
- Updates to: `iteration_plan.md` §Sprint A scope, `risk_register.md` R-19/R-20/R-21
