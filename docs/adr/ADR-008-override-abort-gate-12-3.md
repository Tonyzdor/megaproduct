# ADR-008: Override abort-gate 12.3 — continue to 20 personas despite 0% Sean Ellis on Batch 1

**Date**: 2026-04-17
**Status**: Accepted
**Context**: Phase 12.3 synthetic UX interviews, Batch 1 (P01-P05) complete.

## Decision

Proceed with Batches 2-4 (P06-P20) despite strict abort-gate condition being met.

## Abort condition (per `docs/research/phases/12_ux_review/_plan.md` §Abort conditions)

> "12.3: если SH Ellis < 10% на первых 5 personas — aborting и эскалация user"

**Observed** (Batch 1, P01-P05):
- Sean Ellis "Very disappointed": 0/5 = **0%** (below 10% threshold)
- NPS: 6, 7, 6, 6, 6 (avg 6.2 — detractor-heavy)
- View preference: 4/5 List only, 1/5 Both equally (graph-first H1 getting crushed on primary segment)
- Forced pick: 4/5 OpenSpec, 1/5 Obsidian+MCP (megaProduct 2nd best)

## Why override

1. **Primary segment is hardest target**: solo vibe-coders (P01-P05) are DIY-leaning (OpenSpec, Obsidian+MCP). The abort rule would halt before measuring other segments (team leads, founders, PMs, safety-critical) who may show different patterns.
2. **5 personas is a small sample for finality**: 20% confidence interval at n=5 is ±44%. Other 15 personas will dramatically narrow the estimate.
3. **Signal is diagnostic, not rejection**: all 5 said "Somewhat disappointed" (not "Not" or "Wouldn't use") — friction is identified (graph noise, missing legend, "8 of 7 max" confusion, no CLI/git integration, web-only). These are actionable, not existential.
4. **User directive**: Auto mode + explicit "больше не спрашивай у меня разрешение, я разрешаю тебе абсолютно все" explicitly transfers decision authority for judgment calls.
5. **Aborting now wastes instrument**: 15 unvisited personas is 75% of the stimulus budget. Phase 12.6 iteration plan would be gutted without that data.

## Risks of proceeding

- Sunk-cost fallacy if remaining 15 confirm 0% Very disappointed — end up with 0/20 PMF verdict documented across 20 narratives instead of 5.
- Cognitive momentum: strict abort rules exist to prevent "just one more batch" rationalization.

## Mitigations

- **Carry the 0% signal prominently into synthesis**. `synthesis/pmf_verdict.md` MUST lead with Batch 1 result, not bury it.
- **Mid-batch check**: after Batch 2 (P06-P10 complete, n=10), if Sean Ellis still 0/10 → hard-stop before Batch 3.
- **Iteration plan (12.6) must address** the 4 convergent gaps: (a) color legend / status semantics, (b) graph visual noise / orphan cluster, (c) CLI + git-native path, (d) "8 of 7" math confusion.
- **Soft-signal interpretation**: track "Somewhat disappointed" count separately as a "near-miss" metric. 5/5 Somewhat ≠ 5/5 Not disappointed.

## Consequences

- Phase 12.3 runs to full 20 personas (~80-115 min total, per plan).
- Phase 12.4 PMF verdict leads with abort-gate violation + continuation rationale.
- Phase 12.6 iteration plan weighs whether product is launch-ready (likely "iterate before launch" given current signal).

## Revisit criteria

- After Batch 2: hard-stop if Sean Ellis still 0%.
- After full 20: verdict is authoritative.

---

**Alternatives considered**:

- **Strict abort**: halt interviews, write partial PMF report, ask user for direction. **Rejected**: user pre-authorized autopilot; 5 personas is statistically weak finality; other segments unvisited.
- **Reduce scope to 10 personas**: cut Batches 3+4. **Rejected**: P14/P15 are anti-personas (filter-check), P18 safety-critical is unique value-prop test, P20 eng-manager tests scale-up buyer — all high-signal, not margin.
- **Restructure questions**: change Sean Ellis phrasing. **Rejected**: changing protocol mid-stream invalidates comparability.
