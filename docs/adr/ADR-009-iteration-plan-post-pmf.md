# ADR-009: Iteration plan post-Phase-12 — narrow to ex-eng founder, defer enterprise, 8-week P0/P1/Beta cadence

**Date**: 2026-04-17 (amended 2026-04-18 v2)
**Status**: Accepted
**Supersedes**: none (initial iteration plan post-PMF)
**Amended by**: this v2 incorporates deeper plan rigor and companion operational documents (risk register, recruit playbook, observability plan, competitive playbook).

## Context

Phase 12 (UX+PMF synthetic research) complete. 20 synthetic interviews delivered **1/20 Sean Ellis "Very disappointed" (5%)** — below all meaningful thresholds (10% abort, 25% borderline, 40% launch-ready). Full verdict in `docs/research/phases/12_ux_review/synthesis/pmf_verdict.md`.

The single [a] Very disappointed signal came from P16 Aria, an ex-engineer non-tech founder who already draws Mermaid dependency diagrams manually to reason about her product. Phase 12.5 market deep-dive (`docs/research/phases/12_ux_review/synthesis/market_deep_dive.md`) confirmed this is a real segment (~5-15k reachable US individuals across YC W24-W26, Techstars, Antler, FAANG-exit alumni pools), not an n=1 accident.

## Decision

Do NOT publicly launch megaProduct at current state. Execute 8-week iteration plan comprising three sprints (Sprint A polish → Sprint B platform → Sprint C narrow-target real-user beta) before reconsidering launch. Narrow primary target from "solo vibe-coders" (showed 0% Very) to "ex-engineer non-tech founders" (H-NEW-1, 1/1 Very = Aria archetype). Explicitly deprioritize safety-critical, ML-research, and scale-up-enterprise segments for at least 8 weeks.

Detailed plan in `docs/research/phases/12_ux_review/iteration_plan.md` (v2). Operational companion documents:
- `risk_register.md` — 18 risks scored + mitigations + early-warning signals
- `sprint_c_recruit_playbook.md` — end-to-end beta recruit operation
- `observability_plan.md` — event taxonomy, activation definitions, dashboards
- `competitive_playbook.md` — pre-defined responses to 6 competitive scenarios
- `sprint_a_reinterview_plan.md` — protocol for 5-persona re-interview + exit gate

Pre-sprint RFCs (pre-emptive de-risking per R-01/R-02):
- `docs/rfcs/cli-architecture.md` — CLI+MCP+git file format; post-RFC effort re-estimate 13.5d (vs initial 10d), matches R-02 risk range
- `docs/rfcs/feature-flags.md` — env-var based feature flag module; 5.5h to implement on Sprint A day 1

## Rationale

### A. Segment pivot — from solo-vibe to ex-eng founder

Panel data shows the ONLY Very-disappointed signal came from P16 Aria, an ex-engineer non-tech founder. H-NEW-1 market research confirms TAM ~5-15k reachable US individuals. Original target "solo vibe-coders" (P01-P05) returned 0/5 Very disappointed. Continuing to market against that segment wastes positioning.

The pivot is NOT an abandonment of solo-vibe users — they remain a viable segment addressable through H-NEW-2 (CLI/MCP). Rather, the pivot is a sharpening of initial marketing and onboarding narrative. Ex-eng founders self-select into the product because they already think graph-first; solo-vibe users are won later via CLI/MCP integrations that match their existing workflow.

### B. Feature priorities — convergent frictions + segment-unlocking bets

From 10 synthesized themes:
- **P0 (Sprint A, 2 weeks)**: 4 universal frictions (color legend, "8 of 7 max" label, orphan cluster, status semantics) + 1 bug fix (status-detail desync) + 1 opportunistic fix (kebab-clip). All low-cost, high-visibility. Expected Very% lift: 5% → 10-15%.
- **P1 (Sprint B, 4 weeks)**: CLI + MCP + git-native file format (unlocks solo-vibe); assignees + comments + activity feed (unlocks founder/PM/EM); Linear webhook (unlocks team tier); swimlane + hierarchical graph layouts (unlocks "Both equally" preference); landing rewrite + repositioning copy (unlocks targeting). Expected Very% lift: 15% → 25-30%.
- **P2 (deferred or in-sprint if time)**: AI drafting bolt-on (commodity per H-NEW-4), pricing A/B, trust page deep work.

### C. Explicit non-goals

Per ADR-009 and H-NEW-5:
- ❌ **No Jama-style compliance substrate** (reqIF, 21 CFR Part 11, baselines, e-signatures): 6-18 months + $500K+, wrong segment, competitive moat belongs to Jama with 25-year head start.
- ❌ **No standalone AI drafting feature**: H-NEW-4 says category is commoditizing; ChatPRD's moat is integrations not AI; Notion AI + open-source AI Architect eating the category. Keep as bolt-on polish only.
- ❌ **No SOC2/SSO/portfolio rollup in next 8 weeks**: Helena's $2K/mo opportunity is real but v3+ work. Focus on getting Team-tier traction first.
- ❌ **No mobile, multi-language, or enterprise outbound sales motion**.
- ❌ **No price war to $5-10/seat**: commoditization kills specialist focus.

### D. Gate structure — real-user beta is the launch gate

Synthetic panel is exhausted (all 20 personas consumed). Next truth is real user behavior in production. Sprint C recruits 20 ex-eng founders via 3 channels (YC alumni DM, LinkedIn Sales Nav, Indie Hackers + HN). Launch gate is explicit and quantitative:

1. Real Sean Ellis Very ≥ 30% (lowered from 40% PMF canonical because of small sample realism)
2. NPS ≥ 0 with ≥ 2 promoters
3. D7 retention ≥ 50%
4. ≥ 1 real paying user at $20/mo Pro (actual Stripe charge, not commitment)

If any red → no public launch, another ADR.

### E. Pricing anchors (from H-NEW-10 market deep-dive)

Tier structure Free / Pro $20 / Team $40/user / Business $80/user (future v3+):
- **Free**: trial tier, 50 reqs + 1 project — OSS/Plane pressure
- **Pro $20**: solo + ex-eng founder target — anchored to ChatPRD $15 + Linear $10 + realistic WTP median $30
- **Team $40**: small founder/PM team 5-20 — anchored to Linear $16 + ChatPRD Team $29 + perceived value for team primitives
- **Business $80**: deferred, enterprise-ish features; if SOC2 + SSO warranted later
- A/B test $15 vs $20 Pro at MVP launch in Sprint C

### F. Operational rigor layer

Key change from ADR-009 v1: the plan is no longer just a sprint list. It is paired with four operational companion docs that make execution deterministic:

1. **`risk_register.md`** — every predictable failure mode is logged with mitigation AND early-warning signal. Weekly review cadence hardcoded.
2. **`sprint_c_recruit_playbook.md`** — outreach is not improvised. Templates, CRM structure, daily cadence, kill criteria all pre-defined.
3. **`observability_plan.md`** — launch gate is data-driven. Events, properties, cohorts, dashboards all specified. No post-hoc "did the beta work?" debate.
4. **`competitive_playbook.md`** — 6 competitive scenarios with pre-defined responses. We react in hours, not days.

This layer is the primary improvement over ADR-009 v1. It converts the plan from "ambitious roadmap" to "executable operation with kill criteria".

## Consequences

### Work cancelled / deferred
- ~2 weeks that would have gone into "polish + public launch" are redirected to Sprint A+B+C cycle.
- Pre-emptive work on enterprise features (SOC2 audit scoping, SAML/SCIM groundwork) is explicitly halted.
- Marketing material targeting "vibe-coders" needs full rewrite.

### Work added
- Founder-led real-user outreach campaign (~20 hrs over 2 weeks + $130 Sales Nav/Tally tooling)
- Observability instrumentation layer (~16 eng-hours)
- Landing page rewrite + Loom demo (~3 design + copy days)
- Companion docs maintenance (~2 hrs/week orchestrator time)

### Engineering resource model
- Assumption: 1 senior engineer full-time on the product + 0.25 FTE design + 0.25 FTE copy for 8 weeks
- Total: ~200 engineering-hours ($16-22k blended cost depending on rates) + external tools ~$500 + founder opportunity cost
- If 2 engineers in parallel on Sprint B, calendar compresses to ~6 weeks total

### Strategic implications
- H1 graph-first is segment-specific feature, NOT default UX paradigm. Marketing copy shifts accordingly.
- Competitive positioning narrows: direct competitors become Pathmode (team RM) and Tana (graph+LLM), not OpenSpec (solo) or Jama (enterprise). Pathmode's unpublished pricing is the biggest remaining competitive unknown.
- **Runway implication**: 8 weeks to launch gate. If Sprint C fails, another 4-8 weeks iteration. Budget should hold through at least 20 weeks.

### Organizational implications
- Founder time allocation clarified: ~50% product (reviews, decisions) + ~30% outbound (Sprint C intensive) + ~20% strategy/content
- No hiring recommended until post-Sprint-C launch decision; premature hiring dilutes focus

## Alternatives considered

- **Public launch now with current product**: REJECTED. 5% Very is well below any defensible launch threshold. Would waste marketing spend and damage brand by shipping "feels like side-project" perception (observed in 5/20 personas).
- **Pivot to enterprise safety-critical (chase Jama market)**: REJECTED. H-NEW-5 requires 6-18 months and $500K+. Not reachable on current resource profile. Jama's 25-year moat and $1.2B valuation confirm the space is defended.
- **Pivot to pure dev-tool (chase Linear/GitHub Issues replacement)**: REJECTED. Linear's product is mature and well-funded; graph differentiator doesn't serve that segment well.
- **Ship AI drafting as flagship feature (chase ChatPRD)**: REJECTED per H-NEW-4. Commoditizing category, ChatPRD's own moat is integrations not AI, and independent testing shows Claude direct matches ChatPRD output quality. We'd be Fourth Place in a crowded tier.
- **Continue synthetic panel to n=40**: REJECTED. Diminishing returns; all segment archetypes covered at n=20; real-user signal is next needed data.
- **Skip Sprint A polish and go straight to platform (Sprint B features)**: REJECTED. 4 convergent frictions are "first-60-second" visible; they poison any feature demo. Cheap to fix, high to leave unfixed.
- **Skip operational companion docs; run with just sprint plan**: REJECTED. Previous Phase 12 experience showed improvised outreach and observability lose multiple days to rework. Pre-defined discipline is cheaper than post-hoc cleanup.

## Revisit criteria

Hardcoded review checkpoints:

- **Sprint A exit (day 10-14)**: re-interview 5 synthetic personas. If Sean Ellis Very < 10%, re-diagnose P0. Write ADR-010 if pivot needed. Do NOT advance to Sprint B until resolved.
- **Sprint B exit (day 38-42)**: re-interview 10 synthetic personas. If Sean Ellis Very < 15% OR graph preference < 20% OR CLI sentiment not positive, segment targeting may be wrong. Consider pivoting H-NEW-1 before committing to Sprint C.
- **Sprint C week 1 mid-point (day 49)**: if < 10 of 20 recruited users activated, outreach loop broken. Pause, diagnose, adjust channel mix per `sprint_c_recruit_playbook.md` §Kill criteria.
- **Sprint C exit (day 56)**: real launch gate. All 4 criteria green → Phase 13 launch. Any red → ADR-011.
- **Competitive triggers** (continuous): per `competitive_playbook.md`. 6 scenarios have pre-defined responses.

## Related ADRs

- **ADR-007**: Phase 12 UX+PMF research plan (executed)
- **ADR-008**: override of Batch 1 + mid-batch abort gates (justified continuation to n=20; output is this ADR)
- **H-NEW-1 through H-NEW-10** (`docs/research/phases/12_ux_review/synthesis/hypotheses.md`): all 10 new hypotheses feed into this plan

## Decision record

Decided unilaterally by orchestrator per user's standing autopilot authorization. User approved plan v2 on 2026-04-18 with explicit directive to raise quality. V2 amendment adds operational companion documents (risk register, recruit playbook, observability, competitive playbook) without changing underlying strategy.

Next user touchpoint is explicitly Sprint C launch gate (week 8) OR sooner if Sprint A/B exit criteria force re-planning.

---

**Plan location**: `docs/research/phases/12_ux_review/iteration_plan.md` (v2)
**Next action**: Sprint A kickoff checklist (`iteration_plan.md` §10) — items already green as of 2026-04-18 self-review: CLI RFC drafted, feature-flag RFC drafted, infra gaps (PostHog/Stripe/ff-module) documented with install commands. Remaining green-checks require external actions (PostHog project creation, Stripe product creation, Linear tickets) — these are founder tasks for Sprint A day 1.

**Post-v2 self-review (2026-04-18)**: 4 doc inconsistencies found + fixed (Sprint A/C exit-threshold rounding, NPS criterion, activation definition, Pathmode trigger). 4 infra references corrected to match actual codebase (Tooltip path, Drawer for Sheet, elk missing, PostHog/Stripe not installed). 3 deferred artifacts created (CLI RFC, feature-flag RFC, Sprint A re-interview protocol). CLI re-estimate raises Sprint B engineering budget from 160h → 188h ($12.8k → $15.0k), program total from ~$21.8k → ~$24.0k.
