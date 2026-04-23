# Success Metrics (Run 1 PRD)

Measurable signals для PMF validation + F-mitigation effectiveness.

## North Star
**Locked requirements per user per week** — measures active scope-management behavior. Primary success = users actively locking scope (не просто signup).

Target (3 months post-launch): median Pro user locks ≥5 reqs/week (≈1/day).

## PMF (Sean Ellis test)
Survey, 6 month post-launch:
> "How would you feel if this product disappeared tomorrow?"
> - Very disappointed / Somewhat disappointed / Not disappointed

**PMF signal**: ≥40% "very disappointed" in paying cohort.

## Funnel metrics

| Stage | Target | Why it matters |
|-------|--------|----------------|
| Landing → Demo click | ≥30% | CMO messaging effectiveness |
| Demo → Signup | ≥10% | Value proof via demo (F3 mitigation) |
| Signup → Activation (1st locked req) | ≥50% | Onboarding effectiveness (F1 mitigation) |
| Activation → Day 7 retention | ≥60% | Early value delivery |
| Day 7 → Day 30 retention | ≥50% | Habit formation |
| Free → Pro conversion (6 weeks) | ≥5% | Business model (F12) |

## Feature-specific

| Feature | Metric | Target | Phase 6.5 link |
|---------|--------|--------|----------------|
| Hard cap | % users who locked ≥1 milestone | ≥60% of activated | — |
| Hook-gen | Success rate (valid config generated) | ≥95% (beta graduation) | F2 |
| MCP | % Pro users with ≥1 active connection | ≥60% | H9 |
| Adaptive UI (graph) | % users with ≥20-req projects using graph | ≥40% | H1 validation |
| Guest Link | % projects with ≥1 Guest Link created | ≥20% | ADR-003 |
| Multi-export | % users using any export ≥1x/month | ≥70% | H9 fallback |
| Demo | % visitors completing demo | ≥50% | Onboarding |
| Swipe review | % pending suggestions acted on в 14 days | ≥70% | F3 + O4 |

## Business metrics

| Metric | 3-month target | 6-month target |
|--------|----------------|----------------|
| Sign-ups (cumulative) | 500 | 3,000 |
| Paying subscribers | 25 | 150+ |
| Monthly churn (Pro) | ≤10% | ≤5% |
| MRR | $250 | $1,500+ |
| LTV / CAC | ≥2 | ≥3 |
| NPS | ≥20 | ≥30 |

## Counter-metrics (watch for unintended effects)

- **Hook-bypass rate**: % commits with `#scope-override` keyword. If >20% — enforcement disliked, consider friction reduction.
- **Pending auto-archive rate**: % suggestions hitting 14-day archive. If >50% — review UI не engaging, revisit.
- **Cap-budget hit rate**: % milestones hitting hard cap → locked. If ≥80% — cap too low; if ≤20% — users not engaging with discipline.
- **Session without MCP**: % Pro sessions без MCP connection. Если >40% — MCP too flaky (F8) или настройка fails.
- **Mobile Guest Link access**: % unique visitors mobile. Monitor — informs v2 mobile companion scope.

## Qualitative signals

Весь post-launch:

- Monthly user interviews (5-10) Pro users: qualitative pain check.
- Landing 5-second test: "What does this product do?" — 70%+ correct answers within target segment.
- Competitor comparison in reviews: differentiator holding (Phase 5 follow-up).
- Tagline effectiveness: A/B test #1 vs "Enforce..." — conversion delta.

## Go / No-go для v1.5 planning

Pivot / continue decision at 6 months based on:
- PMF ≥40% "very disappointed"? → continue, v1.5
- <40%? → ADR-XXX pivot: either narrow target, change tagline, or scope adjustment
- Churn ≥10% monthly? → UX/onboarding investigation before new features
- Conversion ≤3%? → pricing / freemium balance revisit
