# ADR-010: Phase 12.7 Task-Based Synthetic UX Study — findings, scope adjustments, and Aria conditional-anchor commitment

**Date**: 2026-04-18 (overnight autopilot per user standing authorization)
**Status**: Accepted
**Supersedes**: none (augments ADR-009 iteration plan)
**Relates to**: ADR-007 (UX+PMF research), ADR-008 (abort-gate override), ADR-009 (iteration plan v2)

## Context

Phase 12.4 returned the verdict **DO-NOT-LAUNCH broad**; ADR-009 set an 8-week iteration cadence (Sprint A polish → Sprint B platform → Sprint C narrow beta) with the ex-engineer non-tech founder (H-NEW-1, P16 Aria archetype) as the new primary target. Phase 12.3 was **opinion-based** (20 personas reacted to screenshots and stated preferences). It did NOT measure behavior-on-tasks, which carries a different kind of signal: stated preference is an artifact of prediction; completion rate + first-blocker reveals artifacts of reality.

Under user autonomy directive ("даю автономию… проведи все это самостоятельно") the orchestrator designed and executed Phase 12.7: a task-based synthetic UX study. 6 personas drawn from the Phase 12.3 pool × 12 scripted tasks × 1 pre-invented product per persona grounded in Phase 12.3 verbatim voice. Output: 6 walkthrough documents (~4.7k lines total) + 6 product briefs + synthesis doc.

Phase 12.7 is **complementary** to Phase 12.3. It cannot invalidate a Phase 12.3 finding; it can only surface NEW frictions that screenshots hid, and stress-test Phase 12.3's friction severity rankings against task completion data.

## Decision

**Verdict (headline)**: Phase 12.4 DO-NOT-LAUNCH-BROAD verdict stands UNCHANGED. Narrow-target Sprint C beta with ex-engineer non-tech founders remains the correct launch gate. ADR-009 strategic direction is validated in substance, BUT the Sprint A scope, Sprint B scope, Sprint C recruit criteria, and risk register all adjust per Phase 12.7 findings.

**Six binding adjustments**:

1. **Sprint A duration extends from 2 weeks to 3 weeks** to absorb T3 (milestone-create UI) and T8 (edge-create UI Phase 1) as new P0 items. 6/6 convergent blocker severity — cannot ship without.
2. **Sprint A scope adds**: A.7 T3 Milestone UI (1d), A.8 T8 Edge UI Phase 1 (2d), A.9 Active/In Progress enum cleanup (2h).
3. **Sprint B.2 (team primitives) scope expands** to include activity-feed-as-enforcement-telemetry. Aria verbatim ("AI attempted 14 edits, 2 blocked by scope lock") turns the landing claim into in-product verification.
4. **Sprint C recruit criteria refine**: primary = ex-eng non-tech founder; secondary = solo PM at AI-heavy startup; tertiary = contract team-lead. De-prioritize pure-mobile freelance (stack mismatch) and pure-solo vibe-coder (no $20 WTP) for Sprint C recruit.
5. **Sprint A re-interview roster modified**: drop P05 Diego (stack mismatch on Swift/Xcode means no scenario tests the Sprint A fixes fairly); add P13 Finn in his place (adds DevTools PM angle; already re-interviewed at Phase 12.7, so delta is measurable).
6. **Aria conditional-anchor commitment**: P16 Aria's [a] Very signal in Phase 12.7 was held "on trajectory only" — conditional on T3 and T8 shipping within 60 days. **This is the single highest-stakes execution commitment flowing out of Phase 12.7**. Missing it drops H-NEW-1 anchor persona from [a] to [b], which in turn invalidates the narrow-target thesis.

## Rationale

### A. Why Phase 12.7 at all (methodological justification)

Phase 12.3 found 4 convergent frictions (legend, "8 of 7 max", orphan row, status semantics) via static screenshot review. It did NOT probe whether primitive CREATE paths (milestone, edge, assignee) were actually reachable through the UI. Screenshots showed existing milestones and edges, not the absence of buttons to create them.

The task-based study forces each persona to attempt creation. The "shipped-incomplete" smell (described in §9.1 of synthesis) — rendering works, creating doesn't — surfaces as soon as the first persona hunts for "+ Add milestone" and fails.

**Methodological cost**: 1 overnight, 6 walkthroughs, 2 GB context, 0 human-in-loop time (per autonomy directive). **Methodological payoff**: 2 new P0 blockers surfaced + 6/6 unanimous NPS −1 signal + Aria trajectory conditional identified.

### B. Convergent findings — 2 new blockers + confirmations

**NEW** (not in Phase 12.3):
- **T3 milestone API-only**: 6/6 flagged. Completion clean pass = 0/6. P13 Finn: "this is a ship-blocker, not polish." P19 Rafael: "I can't believe I had to say that."
- **T8 edge API-only**: 6/6 flagged. Completion clean pass = 0/6. P16 Aria attempted drag-to-connect (the load-bearing gesture for graph-first personas) — FAILED. This is the single cleanest signal that graph-first personas have a mental-model mismatch with the current UI.

**CONFIRMED** (Phase 12.3 rankings validated):
- T11 team primitives (assignee, comments) — 6/6 (already Sprint B.2)
- T5 AI drafting + user-story + AC — 5/6 (already Sprint B.2 bundle)
- T6 status semantics (including Active/In Progress enum redundancy) — 5/6 (already Sprint A; enum cleanup added)
- T12 CLI/MCP absence — 6/6 (already Sprint B.1)
- T7 graph legend + orphan filter — 6/6 (already Sprint A)
- T0 no pricing — 4/6 (Sprint A.5 landing refresh)

**Delights held**: landing headline "Lock the scope. Your AI honors it." (6/6), shared guest view (6/6), export formats (5/6), quick-add input (5/6), graph force-directed concept (6/6).

### C. Sean Ellis + NPS + WTP quantitative deltas

| Persona | SE 12.3 | SE 12.7 | NPS 12.3 | NPS 12.7 | WTP 12.3 | WTP 12.7 |
|---|---|---|---|---|---|---|
| P01 Alex | [b] | [b] | 6 | 5 | $15 | $10 |
| P05 Diego | [b] | [b] | 6 | 5 | $5 ceil $12 | $5 ceil $10 |
| P09 Raj | [b] | [b] | 6 | 5 | $25 team | $8 solo / $25 team |
| P13 Finn | [b] | [b] | 7 | 6 | $30-50 ceil $80 | $25 ceil $40 |
| P16 Aria | [a] | [a] conditional | 8 | 7 | $40-80 ceil $100 | $25 as-shown ceil $100 |
| P19 Rafael | [b] | [b] | 7 | 6 | $20 | $20 today / $35 conditional |

- **Sean Ellis**: 1/6 [a] (17%), 5/6 [b] (83%). Proportionally similar to Phase 12.3 (5/20 [a] = 25%).
- **NPS**: 6/6 personas −1 uniformly. P(chance) ≈ 0.8%. Robust signal of task-exposed friction.
- **WTP**: 5/6 dropped floor or ceiling. Floors held only for personas already at floor (P05, P19). Pattern: task experience tightened wallets across the board by $5-$55/mo.

### D. Hypothesis verdicts (H-TB series)

- **H-TB-1** (ex-eng founder ≥75% completion): BORDERLINE — Aria 66.7% clean, 91.7% partial. Pass on partial, fail on clean.
- **H-TB-2** (T4-T7 surface same 4 frictions): **CONFIRMED + EXTENDED** — all 4 held + 2 new blockers surfaced.
- **H-TB-3** (T10+T11 surface new friction): **CONFIRMED** — activity-feed-as-enforcement-telemetry added to Sprint B.2.
- **H-TB-4** (PMs + non-tech founders stumble on T4-T5): **CONFIRMED** — triple-friction at T5.
- **H-TB-5** (solo vibe-coder faster than team-lead but rates lower): **REJECTED** — T3/T8 blockers hit everyone equally; solo advantage disappeared.
- **H1 graph-first** running verdict: **UNCHANGED**. Rejected as default, validated for ex-eng founder segment (Aria archetype).

### E. Aria conditional-anchor math

Aria is the ONLY [a] signal across both Phase 12.3 and Phase 12.7. The narrow-target thesis (H-NEW-1) depends on her. In Phase 12.7 she held [a] but explicitly stated: "I am [a] on the trajectory, not on the current state. If T3 and T8 don't ship in the next 60 days, I'd drop to [b]."

Translated into an execution commitment: **T3 UI AND T8 UI Phase 1 MUST ship by 2026-06-17** (60 days from Phase 12.7 signal capture on 2026-04-18). If they slip past 2026-06-17, Aria's signal drops to [b], and the H-NEW-1 thesis needs a new anchor persona (likely impossible within current synthetic pool — all 20 already consumed).

Therefore: T3 + T8 are **Sprint A Day 1-3 work**, non-negotiable, non-deferrable. All other Sprint A items yield scheduling priority to them.

### F. Sprint A scope expansion — math and trade-offs

Original Sprint A (iteration_plan.md v2):
- A.1 legend (4h) + A.2 cap label (2h) + A.3 orphan tray (6h) + A.4 status onboarding (7h) + A.5 desync fix (3h) + A.6 kebab clip (1h) + 5.5h feature flags = 28.5h engineering

Additions (this ADR):
- A.7 T3 Milestone UI: +8h (1d) — form + POST already exists + tests
- A.8 T8 Edge UI Phase 1 (inline modal): +16h (2d) — modal + POST already exists + tests
- A.9 Active/In Progress enum cleanup: +2h — rename migration + frontend reference update

Total Sprint A engineering: **54.5h** (up from 28.5h). Calendar: **3 weeks** (up from 2). Budget: **$4,360 engineering + $640 overhead = $5,000** (up from $3,080).

Alternative considered: de-scope orphan tray (A.3, 6h) to Sprint B.4 alongside swimlane work, keeping Sprint A at 2 weeks. Rejected because orphan tray is MAJOR severity 11/20 in Phase 12.3 and 6/6 in Phase 12.7; pushing it 4 weeks degrades Aria's experience further during conditional window.

Launch-gate slip: Sprint A end shifts from 2026-05-04 to 2026-05-11. Sprint B end shifts from 2026-06-01 to 2026-06-08. **Sprint C end shifts from 2026-06-15 to 2026-06-22**. Total program: 8 weeks → 9 weeks. Still within Scenario Y (2-eng parallel) critical path; NOT compatible with Scenario X (single-eng) without additional parallelism.

### G. Sprint B.2 activity-feed-as-enforcement-telemetry

The Aria verbatim: "What would be nice to see in-product is something like: 'AI attempted 14 edits this week, 2 blocked by scope lock.'" This turns the landing page claim ("Lock the scope. Your AI honors it.") from a marketing assertion into an in-product verification surface.

Original Sprint B.2 scope: assignee + comments + activity feed (status/priority/milestone changes).

Added scope: activity feed ALSO ingests AI-write events from the CLI/MCP layer (instrumented in Sprint B.1). Dashboard tile on project detail: "Last 7d: N edits attempted, M blocked." Small, high-signal.

Effort delta: +1 day on Sprint B.2 (now 8d up from 7d). Absorbable within Sprint B.2's existing 4-week window; no critical-path change.

### H. Sprint A re-interview roster change

Original roster (sprint_a_reinterview_plan.md):
- P01 Alex, P05 Dmitri (labeled ex-eng founder — factual error; P05 is actually Diego mobile), P09 Priya, P16 Aria, P19 Rafael

Corrections:
1. **Fix label error**: P05 is Diego (mobile freelance Argentina), not Dmitri ex-eng founder. The sprint_a_reinterview_plan was mislabeled.
2. **Drop P05 Diego**: Phase 12.7 confirmed Swift/Xcode stack mismatch is irredeemable until Sprint D mobile-tag + Figma embed ship. P05 is not a fair test of Sprint A P0 fixes.
3. **Add P13 Finn** (DevTools PM) as replacement. P13 already re-interviewed in Phase 12.7, so delta-measurement is more reliable.
4. **New roster**: P01 Alex, P09 Priya/Raj, P13 Finn, P16 Aria, P19 Rafael. 5 personas retained.

Exit gate math unchanged: Sean Ellis Very ≥ 1/5 (20%) OR 3/5 rationale-sentiment shift toward Very.

### I. Sprint C recruit criteria refinement

Phase 12.7 data supports ADR-009 primary-target selection (ex-eng non-tech founder) with additional nuance:

- **Primary (target 60% of 20 recruits = 12)**: ex-eng non-tech founders in 2-10 person startups, YC W24-W26 + FAANG-exit alumni pools
- **Secondary (target 25% = 5 recruits)**: solo PMs at AI-heavy startups (P19 Rafael archetype) — smaller TAM but $35 conditional WTP
- **Tertiary (target 15% = 3 recruits)**: small team leads running AI-assisted contractors (P09 Raj archetype) — team-tier seed

**Explicitly de-prioritized from Sprint C recruit** (per Phase 12.7 signal):
- Pure-mobile freelance (P05 Diego archetype) — stack mismatch irredeemable until Sprint D
- Pure-solo vibe-coder (P01 Alex archetype) — valued exports but didn't hit $20 WTP; observation-pool only, not paying-customer target

Update to `sprint_c_recruit_playbook.md` §ICP needed (flagged as follow-up).

### J. Risk register additions

Three new risks surfaced by Phase 12.7 analysis:

- **R-19 T3/T8 UI fix slips to Sprint B** (Prob 3 × Impact 5 = 15 MEDIUM). Mitigation: Day 1-3 Sprint A fence; kill other P0 candidates before killing T3/T8.
- **R-20 Aria drops [a] → [b] if 60d window missed** (Prob 4 × Impact 5 = 20 HIGH). Mitigation: prioritize T3/T8 above all Sprint A items; personal outreach to potential Aria-archetype beta users to reinforce segment anchor.
- **R-21 Graph-first personas churn at first-run if "+ Add milestone" absent** (Prob 4 × Impact 3 = 12 MEDIUM). Mitigation: Day-1 Sprint A ship.

## Consequences

### Immediate (within 72h of this ADR)

- iteration_plan.md Sprint A §3.2 absorbs A.7 + A.8 + A.9, §3.3 updates exit gate window, §3.4 budget table regenerated, §6 total summary updated, §7 critical path recalculated, §8 phase-out ADR numbers shifted (ADR-010 conditional → ADR-011 conditional; ADR-011 conditional → ADR-012 conditional).
- risk_register.md gains R-19/R-20/R-21 entries; risk table summary re-ordered; R-01 mitigation ADR ref shifts (ADR-010 → ADR-011); R-04 mitigation ADR ref shifts (ADR-011 → ADR-012).
- sprint_a_reinterview_plan.md roster fixed (P05 Diego dropped, P13 Finn added), label error corrected, Q26/Q27 probes extended to include T3 UI + T8 UI verification.
- CHECKPOINT.md adds Phase 12.7 COMPLETE block; morning read path gains synthesis.md + this ADR; next-phase path clarifies 3-week Sprint A.
- thought_log.md appends Phase 12.7 execution + findings entry.
- sprint_c_recruit_playbook.md ICP section and ADR-009 §Sprint A/Sprint C exit ADR refs — flagged as follow-up (not urgent; Sprint B timeframe).

### Downstream (Sprint A execution)

- Day 1-3: ship T3 UI + T8 UI Phase 1. No other P0 work starts until these ship.
- Day 3-10: A.1-A.5 work parallelizes across 2-eng track.
- Day 10-14: stimulus re-capture + re-interview dispatch (corrected 5-persona roster).
- Day 15-21: re-interview synthesis + Sprint B kickoff decision (ADR-011 if needed).

### Downstream (Sprint B adjustment)

- B.2 team primitives bundle grows by 1 day to absorb activity-feed-as-enforcement-telemetry.
- B.1 CLI/MCP scope unchanged (still 13.5d post-RFC).
- Total Sprint B engineering 32.5d → 33.5d. Scenario Y 2-eng parallel still fits; Scenario X single-eng slips further.

### Launch-gate date

- Scenario Y (2-eng parallel): **2026-06-22** (was 2026-06-15). +1 week.
- Scenario X (1-eng serial): **2026-07-13** (was 2026-07-06). +1 week.

### Strategic implication

Phase 12.7 confirmed the narrow-target thesis is executable but narrow. The single [a] signal (Aria) holds only with specific UI commitments. The surface of "works for founder-type personas" is thinner than Phase 12.4 reading alone suggested; it's contingent on Sprint A execution discipline. Phase 12.7's headline learning is not "the product is worse than we thought" — it's "the product's conditional quality gate is sharper than we thought, and we have 60 days to meet it."

## What would falsify this ADR

- If Sprint A re-interview (corrected roster) returns 0/5 Very, 0 rationale-sentiment shifts, and friction list shrinks by <25%, then Sprint A P0 polish hypothesis is falsified. ADR-011 would re-diagnose (likely onboarding flow, not screens).
- If Sprint A ships T3 + T8 on schedule but Aria re-interview shows [b] regression (rather than holding [a] or strengthening), then H-NEW-1 conditional-anchor thesis is falsified. Would trigger segment re-diagnosis, likely ADR-012.
- If Phase 12.7 findings themselves are invalidated by later data (e.g., real users don't cite T3/T8 as blockers in Sprint C), then walkthrough methodology is called into question. Lesson: task-based synthetic has lower signal-to-noise than task-based real.

## Open questions (flagged for follow-up, not blocking)

1. Is "activity-feed-as-enforcement-telemetry" Sprint B.2 or Sprint B.1 (ship with CLI/MCP)? Bias: keep in B.2 (UI surface) but CLI/MCP instrumentation in B.1.
2. Should Sprint A re-interview add an H-NEW-1 archetype replacement for dropped P05, beyond the P13 swap? Current answer: no, 5 personas is sufficient for exit gate at ≥1/5 threshold; forcing a replacement strains the synthetic pool.
3. Does the Phase 12.7 "shipped-incomplete" smell signal more than T3/T8? Should Sprint B audit all primitives for render-only status? Flagged for Sprint B week 1 engineering review.

## Artifacts (this ADR's evidentiary base)

- `docs/research/phases/12_ux_review/task_based_study/README.md` — design
- `docs/research/phases/12_ux_review/task_based_study/task_protocol.md` — 12-task script
- `docs/research/phases/12_ux_review/task_based_study/stimulus_bundle.md` — UI description
- `docs/research/phases/12_ux_review/task_based_study/products/persona_P01_product.md` through `persona_P19_product.md` — 6 pre-invented products
- `docs/research/phases/12_ux_review/task_based_study/walkthroughs/persona_P01_walkthrough.md` through `persona_P19_walkthrough.md` — 6 task walkthroughs
- `docs/research/phases/12_ux_review/task_based_study/synthesis.md` — 13-section synthesis

## Review cadence

This ADR is reviewed:
- **Day 3 of Sprint A**: T3 + T8 UI must have shipped. If not, R-19 elevated; consider declaring this ADR amendment needed.
- **Day 14 of Sprint A (re-interview exit)**: Aria re-interview must show held [a] or strengthening. If regressed to [b], R-20 triggered; ADR-012 would write.
- **End of Sprint B**: check activity-feed-as-enforcement-telemetry shipped per B.2 addition; confirm Sprint C recruit targeting criteria in sprint_c_recruit_playbook.md reflect J above.
