# Phase 12.4 — PMF verdict (synthetic-proxy)

> **LEAD FINDING (per ADR-008 §Mitigations)**: Sean Ellis "Very disappointed" = **1/20 = 5% (1/17 = 5.9% excluding anti-personas)**. This is below the 10% abort threshold, the 25% borderline threshold, and far below the 40% PMF launch-ready threshold. **Verdict: ITERATE, DO NOT LAUNCH.**

---

## Summary card

| Metric | Value | Threshold | Verdict |
|---|---|---|---|
| Sean Ellis Very% (all) | **5%** (1/20) | ≥40% PMF | ❌ FAIL |
| Sean Ellis Very% (non-anti) | **5.9%** (1/17) | ≥40% PMF | ❌ FAIL |
| Abort gate (<10% on Batch 1) | **TRIGGERED** 0/5 | ≥10% | ⚠️ OVERRIDDEN (ADR-008) |
| Mid-batch check (<10% at n=10) | **TRIGGERED** 0/10 | ≥10% | ⚠️ OVERRIDDEN (ADR-008 §Mitigation) |
| NPS (est.) | **~-80** | ≥0 healthy | ❌ FAIL |
| Forced-pick wins | **1/20** (P16 Aria only) | competitive | ❌ FAIL |
| View preference: List | 65% | — | INFO |
| Forced-pick competitors | OpenSpec (6), Pathmode (4), ... | — | INFO |

**One-sentence verdict**: The product in its current form does not achieve PMF on any of the 6 tested segments and will not be saved by incremental UX fixes alone — the 4 convergent frictions (color legend, "8 of 7" label, CLI/MCP absence, team primitives) are iterative-ready, but the strategic positioning also needs to narrow from "solo vibe-coders" to "ex-engineer non-tech founders".

---

## Why the abort gate was overridden (recap)

See full rationale in `/docs/adr/ADR-008-override-abort-gate-12-3.md`.

Key mitigations that delivered value by continuing to n=20:
1. **H1 niche validated**: P16 Aria produced the only [a] signal + forced-pick #1 — pattern would have been invisible at n=5.
2. **Anti-personas characterized**: 3/20 are genuine out-of-scope ([d]) — we now know NOT to pursue safety-critical or ML-research segments.
3. **Convergent friction catalog**: 10 themes across segments — iteration plan is data-rich rather than guess-work.
4. **Real buyer signal**: P20 Helena is a ~$2K/mo prospect, and the gate she identified (SOC2+team model) is actionable for v2.

Retrospectively: override was correct. Aborting at n=5 would have produced 0% signal + no segment differentiation.

---

## Segment-by-segment PMF

### Solo vibe-coders (P01-P05, P17) — n=6

- Very: 0/6, Somewhat: 5/6, Not: 0/6, d: 0/6, Kai special: b
- **PMF status**: NOT achieved, but iteratable
- **Primary gap**: CLI / MCP / git-native (H-NEW-2)
- **Recommendation**: ship CLI MVP before marketing push; expect Very% to move from 0% → ~20% after fix

### Senior dev / tech-lead (P04, P06) — n=2

- Very: 0/2, Somewhat: 2/2
- **PMF status**: NOT achieved
- **Primary gap**: same as solo + multi-stack support (P17 Kai game-dev)
- **Recommendation**: bundle with H-NEW-2 fix

### Founders small-team (P08, P09, P10, P11, P13) — n=5

- Very: 0/5, Somewhat: 5/5
- **PMF status**: NOT achieved
- **Primary gap**: team collaboration primitives (H-NEW-3), Linear integration
- **Recommendation**: v1 feature sprint = assignees + comments + Linear webhook; expect Very% → 25-35% range

### Ex-engineer non-tech founder (P16 Aria) — n=1

- **Very: 1/1 (100%)**, NPS=8, forced-pick #1
- **PMF status**: STRONG signal but n=1 is thin
- **Primary recommendation**: narrow targeting to this segment for v1 launch; validate with 5-10 real recruitment outside current panel
- **This is the hypothesized "winning segment" for H1 graph-first**

### AI-PM solo (P19 Rafael) — n=1

- Very: 0/1, Somewhat: 1/1
- **PMF status**: Somewhat = close but not there
- **Primary gap**: AI drafting (H-NEW-4), acceptance-criteria layer, Linear sync
- **Recommendation**: v2 AI-drafting surface before pursuing this segment

### Scale-up buyer (P20 Helena) — n=1

- Very: 0/1, Not disappointed: 1/1, forced-pick Pathmode
- **PMF status**: Real buyer at $2K/mo potential but blocked by gaps
- **Primary gap**: SOC2 + team model + multi-project + portfolio rollup
- **Recommendation**: defer — this is v3+ territory; don't over-index on enterprise features in early iterations

### Safety-critical firmware (P14 Heinrich, P18 Maya) — n=2

- d: 2/2 (correct filter-check)
- **PMF status**: out-of-scope, competitive moat belongs to Jama
- **Recommendation**: H-NEW-5 — deprioritize; do NOT invest in compliance substrate

### ML researcher (P15 Nora) — n=1

- d: 1/1 (correct filter-check)
- **PMF status**: out-of-scope, OSS-or-bust
- **Recommendation**: same as safety — out of current scope

---

## Headline numbers at glance

- 1 segment strong (ex-eng founder, n=1) + 4 iteratable (solo, senior-dev, founders, AI-PM)
- 3 out-of-scope segments correctly identified as anti-personas
- 14 "Somewhat disappointed" responses mean users see **promise**, not product — churn risk is high at current state but conversion math exists

## Qualitative positive signals

Even with 0/20 on "Very disappointed", positive mentions of specific features:
- Milestone lock + cascade: praised by 7+ personas as "actually useful enforcement"
- Guest-link share: praised by 4+ founders/PMs
- Force-directed graph (once fixed): 4/20 "Both equally" preference shows latent demand
- "8 of 7 max" concept (not label): universally praised once explained
- Dark theme + typography: no negative mentions; low-key positive

## Qualitative negative signals

- "Feels like a side-project / early alpha" — 5+ personas
- "I'd build this myself in a weekend" — 3 personas (tool-builder segment)
- "Not clear who this is for" — 4+ personas (positioning gap)
- "Every competitor does X better" — enumerated for each segment

---

## Do-not-launch verdict

**megaProduct as of 2026-04-17 is not ready for external launch.** The recommended path:

1. **2-week iteration sprint** (P0 fixes): legend, soft-cap label, orphan cluster, status semantics clarify → re-run 5 personas, expect Very% ~10-15%
2. **4-week v1 feature sprint**: CLI + MCP + assignees + comments + Linear webhook → re-run 10 personas, expect Very% ~25-30%
3. **Narrow-target launch** (ex-eng founder segment via YC alumni channels): 5-10 real recruits for beta
4. **Observe real-use metrics**: retention D7/D30, WTP acceptance, activation rate
5. Only if real Very% ≥ 30% on recruited beta → public launch

---

## Open questions / confidence gaps

- Single n=1 [a] signal (P16) is thin — needs real recruit validation before staking strategy on it
- Synthetic panel is a proxy; real behavior may differ (retention, stickiness)
- Persona WTP answers are notoriously inflated (estimate divide by 2-3× for real)
- No test of actual onboarding flow (only screens) — friction in signup/first-project-creation unmeasured

**Input to Phase 12.5**: deep-dive market research on:
- Ex-eng founder segment size + reachability (YC W24-26 non-tech-founder lists, LinkedIn titles)
- ChatPRD user retention + churn public data
- Pathmode pricing model + win-rate vs. Linear-native teams
- Milestone-cap patterns in other dev tools (Linear cycle cap, Jira sprint cap) — is our "+1 soft cap" actually novel?

**Input to Phase 12.6**: iteration plan with P0/P1/P2 tiers and 2-week sprint cadence.
