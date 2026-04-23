# Hypotheses (Run 2, Enforcement-First)

## Re-derivation method

- Five Whys re-applied to T1' (prompt failures root cause)
- Fishbone re-run на "why existing tools don't enforce"
- Assumption Reverse on solo-primary (Run 1 A7)
- Cross-reference Run 1 H-set для contrast

## H-r2-1: Teams primary segment (replaces Run 1 H7 partial)

**Statement**: Для enforcement-first positioning, team leads (2-10 people) — primary segment, превосходящий solo по intensity-of-pain + WTP.

**Source**: A1', enforcement-positioning inherent team-tier value.

**Method**: Phase 4 team-biased persona panel (5+ team personas), ranking pain intensity + WTP distribution.

- **Pass**: ≥60% team-leads rank scope-drift intensity ≥8/10 AND ≥50% confirm $30/user/mo WTP.
- **Fail**: team intensity <solo or WTP <$20/user/mo.

## H-r2-2: Enforcement = adoption blocker

**Statement**: ≥70% of target users say "I wouldn't adopt a scope-management tool without code-level enforcement."

**Source**: Q29 "ignored them all" pattern; Q31 Hooks-only-work. A2'.

**Method**: Phase 4 direct scenario: "Product A = visualization + prompt-rules. Product B = same + hooks. Would you pay for A alone?"

- **Pass**: ≥70% choose B or "wouldn't adopt A".
- **Fail**: ≤50%.

## H-r2-3: Team WTP $30+/user/mo

**Statement**: Teams 3-10 people pay $30-100/user/mo для enforcement + audit features (≥3× solo Pro).

**Source**: Run 1 WTP data suggested $30-100 for team leads; Run 2 tests это explicitly.

**Method**: Phase 4 team personas pricing scenarios.

- **Pass**: ≥50% teams confirm $30+/user/mo.
- **Fail**: <30%.

## H-r2-4: Visualization secondary (inverts Run 1 H1)

**Statement**: Для enforcement-first product, graph visualization — nice-to-have но **not top-3 feature** для teams.

**Source**: T3' reinterpretation; graph H1 50% borderline в Run 1 suggests не primary driver.

**Method**: Phase 4 forced-ranking top-5 features. Graph position.

- **Pass (H-r2-4 TRUE — graph secondary)**: graph ranked ≤#4 by ≥60% teams.
- **Fail (graph still primary for some)**: graph ranked top-3 by ≥50%.

## H-r2-5: Existing CI gap — no requirements-specific enforcement

**Statement**: Mainstream CI enforcement tools (Danger, Codacy, Sonar, GitHub native) target code-quality — не requirements scope. Competitive gap.

**Source**: Phase 2 desk extractions (no competitor mentioned enforcement requirements-spec).

**Method**: Phase 5 competitor analysis (enforcement ecosystem specifically).

- **Pass**: ≥0 direct req-spec-enforcement competitors found (or very few).
- **Fail**: ≥3 direct competitors already covering this.

## H-r2-6: Integration preferred over standalone

**Statement**: Teams prefer enforcement integrated с existing CI (husky, pre-commit, lefthook, GitHub Actions), не standalone app.

**Source**: Q33-34 Linear-daemon integrate-with-existing workflow pattern.

**Method**: Phase 4 scenario: "Would you adopt product A (standalone webapp) vs B (GitHub Action + mobile dashboard)?"

- **Pass (integration preferred)**: ≥60% choose B.
- **Fail**: ≥50% prefer standalone.

## H-r2-7: Audit trail expected by team tier (NEW)

**Statement**: Team tier users expect audit logging (who approved, when locked, change history) as feature-requirement, не optional.

**Source**: T3' trust-collapse; P07 enterprise adjacent.

**Method**: Phase 4 team personas feature-expectation questioning.

- **Pass**: ≥60% team-leads expect audit.
- **Fail**: <40%.

## H-r2-8: Starter plan for teams (NEW — GTM hypothesis)

**Statement**: Teams prefer self-serve "1 free user, grow to team" adoption vs. sales-call-required.

**Source**: Phase 6.5 F13 mitigation (enterprise-sales-sink). Match self-serve PLG.

**Method**: Phase 4 team scenario.

- **Pass**: ≥70% prefer self-serve.
- **Fail**: ≤40%.

## Inherited (unchanged from Run 1)

H2-H3 (scope drift + context loss) — остаются same (T1/T2 desk themes universal).
H5 (Linear bridge) — remains (T5 strong).
H6 (hard cap) — remains.
H9 (MCP) — remains.
H10 (non-tree ≥30%) — remains (structural data assumption).
H11/H12 — deferred (Run 2 не focus).

## Expected verdicts (advance prediction — will verify in Phase 4)

- H-r2-1 team primary: uncertain — contradicts Run 1 H7 solo partial
- H-r2-2 enforcement blocker: expected strong validated (Run 1 H4 80% extends)
- H-r2-3 team WTP $30+: uncertain
- H-r2-4 graph secondary: expected validated (extends Run 1 H1 50%)
- H-r2-5 CI gap: expected validated (pending Phase 5)
- H-r2-6 integration: uncertain
- H-r2-7 audit: expected validated для team segment
- H-r2-8 self-serve: expected validated (PLG pattern)

## Conflict predictions vs Run 1

| Run 1 verdict | Run 2 prediction | Expected consolidation |
|--------------|------------------|------------------------|
| H7 solo primary (partial) | H-r2-1 team primary | **Orthogonal** — both segments viable, different products |
| H1 graph 50% | H-r2-4 graph secondary | **Robust re-framing** — graph as supplementary |
| H4 enforcement 80% | H-r2-2 enforcement blocker | **Robust** (same signal, different framing) |

→ Phase 4 validates expectations.
