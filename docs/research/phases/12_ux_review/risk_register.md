# Risk Register — Phase 12.6 Iteration Plan (v2.1 post-Phase-12.7)

> **Companion to**: `iteration_plan.md`, `docs/adr/ADR-010-phase-12.7-task-study.md`
> **Purpose**: comprehensive identification, scoring, and mitigation of risks that could derail the 9-week iteration cadence. Track each risk weekly; update early-warning signals.
> **Review cadence**: every Monday + after each sprint exit.
> **Risk score**: Probability (L/M/H, or 1-5) × Impact (L/M/H, or 1-5).
> **v2.1 amendments (2026-04-18)**: R-19, R-20, R-21 added per Phase 12.7 findings. R-01 mitigation ADR ref ADR-010 → ADR-011. R-04 mitigation ADR ref ADR-011 → ADR-012.

---

## Scoring matrix

| | Low impact | Medium impact | High impact |
|---|---|---|---|
| **High prob.** | MEDIUM | **HIGH** | **CRITICAL** |
| **Med. prob.** | LOW | MEDIUM | **HIGH** |
| **Low prob.** | LOW | LOW | MEDIUM |

---

## Critical & High risks (immediate attention)

### R-01 — Sprint A polish doesn't move Sean Ellis Very% [MEDIUM]
- **Prob**: Low-Medium (~25%)
- **Impact**: High (entire plan thesis questioned)
- **Signal**: Sprint A re-interview day 10 shows 0-1/5 Very disappointed
- **Early warning (weekly check)**: internal team dogfooding feedback on A.1-A.4 screens trends negative
- **Root-cause hypothesis if triggered**: 4 convergent frictions were diagnostic surface, not causal root. Real blocker may be onboarding flow (untested in Phase 12 because we only tested static screens).
- **Mitigation**:
  - Pre-emptive: before Sprint A starts, record a Loom of end-to-end onboarding and review with 2 sanity reviewers
  - Reactive: if triggered, write ADR-011 re-diagnosing. Spawn follow-up task-based study targeting onboarding flow screens specifically. 1 week delay, then resume Sprint B.
- **Owner**: Orchestrator

### R-02 — CLI + MCP ships late or incomplete [HIGH]
- **Prob**: Medium-High (~50%)
- **Impact**: High (defeats solo-vibe segment unlock)
- **Signal**: end of Sprint B week 2, <60% of CLI commands functional on clean environment
- **Early warning**: architecture RFC (week 1 of Sprint B) identifies dependency loops with auth or sync layer
- **Root-cause hypothesis**: CLI+MCP is underscoped at 10 eng-days. Real scope: file format design, conflict resolution, device OAuth, MCP protocol, Claude Code integration testing, brew/npm packaging, docs. Realistic range 12-18 days.
- **Mitigation**:
  - Pre-emptive: on Sprint A week 2, scope spike by senior eng — 0.5 day to write CLI architecture RFC with risk breakdown. Adjust Sprint B budget before kickoff if scope reveals >14 days.
  - Reactive: de-scope to phase-1 CLI (init, req add, req list, mcp serve) + defer sync (push/pull) to post-launch. This still unlocks 80% of solo-vibe value.
- **Owner**: lead engineer

### R-03 — Real-user recruit campaign fails to hit 20 in 2 weeks [HIGH]
- **Prob**: Medium (~40%)
- **Impact**: High (no launch-gate data)
- **Signal**: Sprint C week 1 day 5, <5 signups despite 50+ touchpoints
- **Early warning**: waitlist signups during Sprint B plateau below 5/week
- **Root-cause hypothesis**: segment messaging is still unclear; outreach feels too cold; no warm-intro layer
- **Mitigation**:
  - Pre-emptive: prime the pump during Sprint B by opening waitlist + collecting 20 emails before Sprint C begins. These become first wave of recruits.
  - Reactive: extend Sprint C by 2 weeks to 4 weeks total. Add paid LinkedIn sponsor content (~$500/week). Engage 2-3 warm intros from existing network for "founding members" framing. See `sprint_c_recruit_playbook.md` §fallback channels.
- **Owner**: founder

### R-04 — Real Sean Ellis Very% < 30% at launch gate [HIGH]
- **Prob**: Medium (~35%)
- **Impact**: Critical (no launch, need another iteration)
- **Signal**: day-14 survey results
- **Early warning**: mid-window qualitative call responses trend neutral/soft-positive rather than enthusiastic
- **Root-cause hypothesis**: synthetic Very=5% → real Very could realistically hit 20-40% range. 30% threshold is realistic but not guaranteed.
- **Mitigation**:
  - Pre-emptive: during Sprint B + C, maintain active user qualitative feedback loop via Intercom or similar (not just survey). Identify rough-edges before day 14.
  - Reactive: accept it, write ADR-012 with pivot direction based on real qualitative signal (not synthetic). Likely options: deepen H1 graph UX, or expand to adjacent segment.
- **Owner**: Orchestrator

### R-20 — Aria drops from [a] to [b] if T3/T8 don't ship in 60d window [HIGH] [NEW Phase 12.7]

- **Prob**: Medium-High (~50%) — conditional on engineering throughput; if T3/T8 slip past Day 3 of Sprint A, window shrinks fast
- **Impact**: Critical (H-NEW-1 anchor persona lost; narrow-target thesis invalidated at exactly the moment Sprint C recruit depends on it)
- **Signal**: T3 or T8 UI not shipped by 2026-04-23 (Sprint A Day 3) → triggers follow-up Aria re-interview early; if [a] held on trajectory only, day-by-day countdown to 2026-06-17 begins
- **Early warning (weekly check)**: engineering standup reports T3/T8 progress; any "needs another day" signal on Day 2-3 is early amber
- **Root-cause hypothesis if triggered**: P16 Aria explicitly stated in Phase 12.7 walkthrough: "I am [a] on the trajectory, not on the current state. If T3 and T8 don't ship in the next 60 days, I'd drop to [b]." Her [a] is CONDITIONAL, not unconditional.
- **Mitigation**:
  - Pre-emptive: T3 + T8 UI are Sprint A Day 1-3 non-negotiable work per ADR-010. Kill any other Sprint A P0 BEFORE killing T3/T8.
  - Reactive: personal outreach to potential Aria-archetype beta users (ex-eng founders in YC + FAANG-exit pools) during Sprint B to recruit a second anchor persona — reduces dependency on single signal.
  - If T3/T8 slip AND Aria regresses: write ADR-012 re-evaluating narrow-target thesis. Segment may need to shift toward team-lead (Raj archetype) which is more tolerant of missing UI primitives.
- **Owner**: Orchestrator + lead engineer (co-owned — execution failure is primary risk)
- **Source**: Phase 12.7 synthesis §2.1 + ADR-010 §E

### R-21 — Graph-first personas churn at first-run if "+ Add milestone" absent [MEDIUM] [NEW Phase 12.7]

- **Prob**: High (~70%) — if Sprint A Day 1 ships without T3 UI, any graph-first user (not just Aria) opens a new project to a graph with all-orphans and cannot create a milestone to organize → churn before activation
- **Impact**: Medium (blocks activation flow; degrades activation metric in Sprint C beta; does NOT fully block launch gate if other personas activate)
- **Signal**: PostHog funnel (once instrumented in Sprint A) shows >30% of first-session users drop before creating first milestone
- **Early warning**: Phase 12.7 walkthroughs reported all 6 personas hit this on T3; at least 3 (P01, P09, P16) would have abandoned without the protocol forcing them to continue
- **Mitigation**:
  - Pre-emptive: ship T3 UI on Day 1 of Sprint A (before any other P0); ship T8 UI Phase 1 by Day 3
  - Pre-emptive: empty-state improvement on graph view — if project has <1 milestone, show "Add your first milestone" CTA prominently (defer to Sprint B.4 as polish)
  - Reactive: if activation drop measured in Sprint C, hotfix empty-state CTA (1h engineering)
- **Owner**: Lead engineer

### R-19 — T3/T8 UI fix slips to Sprint B, blocking Sprint A re-interview exit [MEDIUM] [NEW Phase 12.7]

- **Prob**: Medium (~35%) — historically T3/T8-style API-only primitives have been under-scoped; 1 day estimates often balloon to 2-3 days with testing + edge cases
- **Impact**: High (Sprint A re-interview exit gate requires T3/T8 UI verified; no ship = no exit gate pass = no Sprint B kickoff)
- **Signal**: end of Sprint A Day 7, T3 form not merged OR T8 modal not merged
- **Early warning**: Day 2 engineering standup reports "this is bigger than I thought" on T3 or T8
- **Root-cause hypothesis**: T3 (1d est.) + T8 Phase 1 (2d est.) are based on "POST handler exists" — real scope includes form validation, error states, Playwright tests, accessibility, keyboard flow. Realistic range 1.5-3d per task.
- **Mitigation**:
  - Pre-emptive: Sprint A kickoff includes "fence" decision — T3/T8 are not negotiable; everything else can be deferred if under time pressure
  - Pre-emptive: pair-program Day 1-3 on T3/T8 if 2-eng team (Scenario Y)
  - Reactive: kill A.6 kebab-clip, A.3 orphan tray (defer to Sprint B.4), or A.2 cap label (lowest user-impact) BEFORE killing T3/T8. If all cuts exhausted and still slipping, extend Sprint A to 4 weeks (program total 10 weeks Scenario Y, 12 weeks Scenario X).
- **Owner**: Lead engineer
- **Blocks**: R-20 escalation, Sprint A exit gate

---

## Medium risks (monitor)

### R-05 — Team-primitives migration breaks existing data [MEDIUM]
- **Prob**: Low (~15%)
- **Impact**: High (production data loss, hard to recover)
- **Signal**: staging migration dry-run shows non-trivial row change
- **Mitigation**:
  - Pre-emptive: all migrations are additive (new nullable columns only) in Sprint B. Backfill via application code, not DDL.
  - Reactive: automatic rollback via Prisma `migration down` + restore from backup taken before migration
- **Owner**: lead engineer

### R-06 — Pathmode publishes pricing at ≤ $15/seat undercutting $20 Pro [MEDIUM]
- **Prob**: Medium (~30%) — they've been private-pricing since launch, may flip to public
- **Impact**: Medium (pricing friction, not existential)
- **Signal**: Pathmode public pricing page update
- **Mitigation**:
  - Pre-emptive: differentiate on non-price dimensions (graph UX, git-native, CLI, founder-focus)
  - Reactive: hold $20 Pro. If conversion < 10% over Sprint C, A/B test $15 in Phase 13. Don't race to the bottom.
- See `competitive_playbook.md` §1 for full response.
- **Owner**: Orchestrator

### R-07 — OpenSpec adds hosted SaaS tier [MEDIUM]
- **Prob**: Medium (~30%) — YC W26 company, VC pressure to add hosted business
- **Impact**: Medium (eats solo-vibe retention, but we have team+ex-eng-founder niches)
- **Signal**: OpenSpec product update or pricing page change
- **Mitigation**: see `competitive_playbook.md` §2
- **Owner**: Orchestrator

### R-08 — PostHog/Tally/Stripe billing errors during beta [MEDIUM]
- **Prob**: Medium (~30%) — integration debt common
- **Impact**: Medium (bad UX, some data loss on events)
- **Signal**: integration test failures; beta user support tickets
- **Mitigation**:
  - Pre-emptive: full end-to-end test of signup → event capture → survey flow before Sprint C day 1
  - Reactive: instrument fallbacks (log events to local table if PostHog rejects; email survey if Tally fails)
- **Owner**: lead engineer

### R-09 — Graph layouts break at req count > 50 [MEDIUM]
- **Prob**: Low-Medium (~25%) — elk.js performance unknown at larger graphs
- **Impact**: Medium (bad first impression for power users)
- **Signal**: manual test with 100-req mock project shows >3s layout time
- **Mitigation**:
  - Pre-emptive: load test in Sprint B week 3 with 100-req seed
  - Reactive: virtualize nodes (render only visible viewport); lazy-load edges
- **Owner**: lead engineer

### R-10 — Landing copy A/B doesn't win [MEDIUM]
- **Prob**: Medium (~30%)
- **Impact**: Low-Medium (not launch-blocking, but affects growth)
- **Signal**: LinkedIn ad test shows < 1.2× CTR on new copy
- **Mitigation**:
  - Pre-emptive: run 3 copy variants in parallel (narrow ex-eng founder, broader startup ops, developer-specific). Let data pick winner.
  - Reactive: iterate copy in Phase 13 based on real user qualitative. Not launch-blocking.
- **Owner**: Orchestrator

---

## Low risks (aware, minimal action)

### R-11 — Kebab-clip fix regresses in other views [LOW]
- **Prob**: Low (~10%)
- **Impact**: Low
- **Mitigation**: visual regression tests on all overflow-containing views before merging

### R-12 — Linear sandbox unavailable for integration test [LOW]
- **Prob**: Low (~10%)
- **Impact**: Low (delay test, not ship)
- **Mitigation**: use fallback mock Linear API during CI, manual test on real account

### R-13 — Loom/video production tool pricing hike [LOW]
- **Prob**: Low (~5%)
- **Impact**: Low
- **Mitigation**: Loom free tier sufficient for 30-sec video; fallback to screen recording + iMovie

### R-14 — Engineer attrition mid-sprint [LOW]
- **Prob**: Low (~5% for solo/small team)
- **Impact**: Critical if it happens
- **Mitigation**: founder can cover for 1-2 weeks; slow but not block. Plan has founder-coverable items in each sprint.

### R-15 — PostHog free-tier event cap exceeded [LOW]
- **Prob**: Low (~10%)
- **Impact**: Low (upgrade tier ~$50/mo)
- **Signal**: approaching 1M events/month
- **Mitigation**: aggregate high-volume events before send (batching); paid tier < $100 acceptable

### R-16 — Beta user requests feature not in plan mid-Sprint C [LOW]
- **Prob**: High (~80% — happens always)
- **Impact**: Low if scoped correctly
- **Mitigation**: log in `Phase 13 backlog`, respond "tracked, Phase 13", do NOT mid-sprint scope-creep

### R-17 — Legal/TOS gaps for beta user data collection [LOW]
- **Prob**: Low (~15%)
- **Impact**: Medium (GDPR compliance for EU users, CCPA for California)
- **Signal**: any EU user signs up without proper notice
- **Mitigation**:
  - Pre-emptive: draft updated Privacy Policy + TOS in Sprint B. Even 2-page version explicitly addresses data handling for beta users
  - Reactive: email existing users with updated ToS + opt-out option; comply within 30 days of any request

### R-18 — Founder burn-out during founder-led outbound [LOW]
- **Prob**: Medium (~30% given 10 hrs/week + rest of plan)
- **Impact**: Medium
- **Signal**: founder reports fatigue; outreach velocity drops
- **Mitigation**: cap founder outbound at 2 hrs/day; automate email sequences where possible; schedule recovery days between intense outbound weeks

---

## Risk table summary (ordered by risk score)

| ID | Title | Prob | Impact | Score | Owner |
|---|---|---|---|---|---|
| R-20 | Aria drops [a]→[b] if T3/T8 miss 60d window [NEW P12.7] | M-H | Critical | HIGH | Orch + Lead eng |
| R-02 | CLI + MCP ships late/incomplete | M-H | H | HIGH | Lead eng |
| R-03 | Real-user recruit fails | M | H | HIGH | Founder |
| R-04 | Real Sean Ellis < 30% | M | Critical | HIGH | Orchestrator |
| R-19 | T3/T8 UI fix slips past Sprint A [NEW P12.7] | M | H | MEDIUM-HIGH | Lead eng |
| R-21 | Graph-first first-run churn (no "+ milestone") [NEW P12.7] | H | M | MEDIUM-HIGH | Lead eng |
| R-01 | Sprint A doesn't lift Very% | L-M | H | MEDIUM | Orchestrator |
| R-05 | Team-primitives migration breaks data | L | H | MEDIUM | Lead eng |
| R-06 | Pathmode undercuts pricing | M | M | MEDIUM | Orchestrator |
| R-07 | OpenSpec hosted SaaS | M | M | MEDIUM | Orchestrator |
| R-08 | Tool integration errors | M | M | MEDIUM | Lead eng |
| R-09 | Graph layouts break at scale | L-M | M | LOW-MEDIUM | Lead eng |
| R-10 | Landing copy A/B doesn't win | M | L-M | LOW-MEDIUM | Orchestrator |
| R-14 | Engineer attrition | L | Critical | LOW-MEDIUM | Founder |
| R-17 | Legal/TOS gaps | L | M | LOW-MEDIUM | Founder |
| R-18 | Founder burn-out | M | M | LOW-MEDIUM | Founder |
| R-11 | Kebab-clip regression | L | L | LOW | Lead eng |
| R-12 | Linear sandbox | L | L | LOW | Lead eng |
| R-13 | Loom pricing | L | L | LOW | Orchestrator |
| R-15 | PostHog cap | L | L | LOW | Lead eng |
| R-16 | Feature requests | H | L | LOW | Orchestrator |

---

## Weekly review template

Copy into `logs/risk_review_YYYY-MM-DD.md` each Monday:

```
# Risk review — YYYY-MM-DD

## New / promoted risks (since last review)
- [R-XX] description: why score changed

## Signals observed
- [R-XX] signal: X happened. Interpretation: <keep/promote/demote>

## Actions taken
- [R-XX] mitigation X applied

## Actions pending
- [R-XX] mitigation X, blocked by Y

## Verdict
All risks within tolerance / N risks at CRITICAL require orchestrator attention
```
