# Premortem — Enforcement-First Run 2 (delta vs Run 1)

## Inherited from Run 1 (still valid)
F1 graph overload, F3 setup complexity, F4 undifferentiated, F7 graph perf, F14 scope creep, F2 hook-gen breaks, F10 Cursor native RM, F12 low conversion.

## New Run 2 scenarios

### Fr2-1: Team-level enforcement paradox — teams abandon because "too strict"
- **Narrative**: Team adopts, 2 weeks of blocked PRs, retro complains "this tool is in the way". Turn off enforcement. Keep as doc-only. Churn за 6 weeks.
- **Probability**: HIGH (enforcement new behavior for teams)
- **Impact**: recoverable if policy-tunability in MVP
- **Signal**: time-between-enforcement-toggles; % time в "relaxed mode"
- **Mitigation**: **P15 policy-tunability from Run 2 TRIZ — must-have in Run 2 MVP**. Plus onboarding: "Start in warn-only mode, ramp to block-mode after 2 weeks"

### Fr2-2: Integration fragility — integrations break weekly
- **Narrative**: Husky updates, our plugin breaks. Users see errors for a week. Churn.
- **Probability**: MEDIUM (integration ecosystem moves fast)
- **Impact**: recoverable but reputation damaging
- **Signal**: integration-error telemetry
- **Mitigation**: Phase 7.5 should check integration API stability. Plus CI testing our plugins against latest.

### Fr2-3: Audit-log overwhelm — no one reads it, gets deleted
- **Narrative**: 6 months of audit events (100K+), team doesn't look, storage cost, cut feature. Signal broken.
- **Probability**: MEDIUM
- **Impact**: minor (feature value lost, not breaking)
- **Mitigation**: **observability-stream into user's own system** (P24 TRIZ) — move burden out of our infrastructure.

### Fr2-4: Compliance-adjacent segment too narrow — not enough customers
- **Narrative**: NI-r2-1 compliance-adjacent niche counts maybe 100 customers globally. Not enough for scale. Pivot to... what?
- **Probability**: MEDIUM (TAM unknown but niche-like)
- **Impact**: requires pivot
- **Signal**: after 3 months, <20 teams signed up
- **Mitigation**: pivot to broader positioning — "enforcement for indie teams" not "compliance-ready". Run 3 / consolidation validates.

### Fr2-5: Self-serve fails in practice — teams want sales-assisted
- **Narrative**: H-r2-8 says 80% self-serve, but actual buying behavior needs demo calls. Sales-less MVP has low conversion для team-tier.
- **Probability**: MEDIUM
- **Impact**: cost increase (need sales person) or conversion stuck
- **Mitigation**: calendly-embedded "schedule demo" link visible; 1 founder-led sales handles first 30 customers.

## Updated ranking

| # | Prob | Impact | Priority |
|---|------|--------|----------|
| F1 graph overload | high | recoverable | must mitigate (ADR-004) |
| **Fr2-1 team abandon** | HIGH | recoverable | MUST mitigate — policy-tunability |
| F3 setup | high | recoverable | must mitigate |
| F4 undifferentiated | med | hard | must mitigate (UR-LR quadrant verified) |
| F14 our scope creep | high | recoverable | must mitigate |
| F7 graph perf | med-high | recoverable | Phase 7.5 verify |
| **Fr2-2 integration fragility** | MED | recoverable | engineering cycle |
| **Fr2-4 niche too narrow** | MED | pivot needed | monitor signal |
| F2 hook-gen breaks | med-high | recoverable | beta flag |
| F5 enforcement paradox | med | recoverable | graduated |
| **Fr2-5 sales-assisted** | MED | recoverable | hybrid PLG+sales-touch |
| F10 Cursor native | med | hard | move fast |
| F12 low conversion | med | recoverable | careful tiers |
| **Fr2-3 audit overwhelm** | MED | minor | stream to external |

## MVP implications (Run 2)
- Policy-tunable enforcement modes (warn/block) — must-have feature
- Integration API abstraction — one core + plugins (less surface area)
- Audit stream to external observability — not internal dashboard-only
- "Schedule demo" visible — sales-touch option built in
