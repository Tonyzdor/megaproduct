# Final tally — Phase 12.3 interview results (n=20)

> Финализирован после завершения всех 20 интервью.
> Основной источник для `pmf_verdict.md`, `themes.md`, `hypotheses.md`.

## Sean Ellis PMF proxy (Q16) — ALL 20

| Bucket | Count | % of 20 | Personas |
|---|---|---|---|
| [a] Very disappointed | 1 | **5%** | P16 Aria |
| [b] Somewhat disappointed | 14 | 70% | P01, P02, P03, P04, P05, P06, P08, P09, P10, P11, P12, P13, P17, P19 |
| [c] Not disappointed | 2 | 10% | P07, P20 Helena |
| [d] Wouldn't use anyway | 3 | 15% | P14 Heinrich (firmware), P15 Nora (ML), P18 Maya (firmware) |

**Effective n (excluding [d] anti-personas)**: 17
**Very disappointed / effective**: 1/17 = **5.9%**

### PMF verdict thresholds
- Abort gate (plan §): <10% Very disappointed → **TRIGGERED** (0/5 Batch 1, 0/10 Batch 2, 1/20 final)
- PMF launch-ready (plan §): ≥40% Very disappointed → **FAR BELOW**
- Borderline: 25-39% → **NOT EVEN BORDERLINE**
- **Result: iterate-not-launch**

Per ADR-008 mitigation: 0% Very flag is LEAD finding, must dominate `pmf_verdict.md`.

## NPS (Q17) — estimated from all 20

| Bucket | Count | Scores |
|---|---|---|
| Promoters (9-10) | 0 | — |
| Passives (7-8) | 4 | P12=7, P13=7, P16=8, P19=7 |
| Detractors (0-6) | 16 | остальные: P01-11 ≈ 4-6, P14=1, P15=3, P17=5, P18=2, P20=5 |

**NPS = (0% - 80%) ≈ -80** (сильно детракторский)

## View preference (Q18) — ALL 20

| Bucket | Count | % | Personas |
|---|---|---|---|
| [a] List only | 13 | 65% | большинство solo-vibe + founders + Kai |
| [b] Graph only | 0 | 0% | — |
| [c] Both equally | 4 | 20% | P12 Yuki, P13 Finn, P16 Aria, P19 Rafael |
| [d] Neither | 3 | 15% | P14, P15, P18 (anti-persona overlap) |

**H1 graph-first verdict**: REJECTED as default primary view.
- Graph has validated niche: 4/17 effective personas (24%) use both equally
- **Segment-specific H1 validation**: ex-eng non-tech founder (Aria), tool-builder developer (Yuki), DevTools PM (Finn), AI-PM solo (Rafael) — все с инженерным background
- List remains правильным default

## Forced pick (Q25) — ALL 20

| Tool | Count | Who picked |
|---|---|---|
| OpenSpec | 6 | P01, P02, P03, P05, P15, P17 |
| Pathmode | 4 | P08, P09, P10 (estimated), P20 Helena |
| Jama Connect | 2 | P14 Heinrich, P18 Maya |
| Linear | 2 | P13 Finn, (+Helena runner-up) |
| Obsidian+MCP | 2 | P04 Kim, P12 Yuki |
| Notion | 2 | P19 Rafael, P11 Ethan (estimated) |
| ChatPRD | 1 | (estimated) |
| **megaProduct** | **1** | **P16 Aria** |

**Forced-pick signal**: megaProduct выигрывает только у 1/20. 19/20 выберут конкурента.

## WTP distribution (Q15)

| Segment | Typical WTP | Source |
|---|---|---|
| Solo vibe-coders | $10-30/mo | P01-P05 floor |
| Tool-builders (Yuki) | $20/mo "если OSS" | P12 |
| Founders / small-team | $30-60/mo | P08-P10 |
| Ex-eng founder (Aria) | $40-80/mo | P16 |
| DevTools PM | $40/mo | P13 Finn |
| AI-PM solo | $25-35/mo today | P19 Rafael |
| Game-dev solo | $10-15/mo | P17 Kai |
| Scale-up EM | $50/user (=$2K/mo) | P20 Helena, gated by SOC2 |
| Safety firmware | $200+/mo | P18 Maya, but zero at current gap |
| ML researcher | $0 (OSS or bust) | P15 Nora |

**WTP anchor (excluding anti-personas)**: **$30-50/mo median** — consistent с ChatPRD $15, Plane $6, Pathmode unpublished (likely $40-80).

## Preferred alt (Q20)

### ProjectDetail alternatives
- **Current list**: wins for P01, P07, P11, P20 (4)
- **A dense table**: P18 Maya (1, safety/trace-matrix preference)
- **B kanban**: P14 Heinrich (CCB workflow), P17 Kai (Trello mental model), P19 Rafael (2, story-pipeline)
- **C graph-primary**: P12 Yuki, P16 Aria (2, graph-positive)

No alt dominates. Current list+kanban variant = 60% preference split.

### GraphView alternatives
- **Current force-directed**: ~rejected due to orphan cluster, no legend
- **A hierarchical tree**: P16 Aria, P18 Maya (trace-matrix precursor), P04 Kim (2+)
- **B swimlane**: P13 Finn, P17 Kai, P19 Rafael (3, time+lane mental model)

**Swimlane B narrowly leads hierarchical A**; both dominate current force-directed.

## Convergent frictions (cross-persona count)

| Friction | Cited by | Severity |
|---|---|---|
| Color legend / status semantics unclear | 12+ | HIGH |
| "8 of 7 max" math confusion | 8+ | HIGH |
| CLI / git / MCP surface absent | 9+ | HIGH (dealbreaker for solo-vibe) |
| Orphan-node cluster (issue-003) | 11+ | HIGH (observed bug) |
| No team collaboration primitives (assignees/comments/activity) | 7+ | HIGH for founders+ |
| Status-detail desync (issue-002) | 5+ | MEDIUM (observed bug) |
| Missing enterprise (SOC2/SSO/audit/RBAC) | 4 | SEGMENT-specific |
| No compliance substrate (reqIF, baselines, e-sig) | 2 | OUT-OF-SCOPE |
| Kebab-clip (issue-001) | 3 | LOW (workflow-rare) |
| No multi-project / portfolio rollup | 3 | MEDIUM for managers |
| No AI drafting / acceptance-criteria layer | 3 | HIGH for PM segment |
| Web-only (no mobile, no offline) | 5+ | MEDIUM |
| GitHub-only auth (no Bitbucket/GitLab) | 2 | SEGMENT-specific |

## Segment-by-segment verdict preview

| Segment | n | PMF signal | Recommendation |
|---|---|---|---|
| Solo vibe-coders (P01-P05) | 5 | 0/5 Very, 5/5 Somewhat | Iterate — close CLI/MCP gap |
| Senior dev / tech-lead (P04,P06,P17) | 3 | 0/3 Very | Iterate — multi-stack support |
| Founders AI-pilot (P08-P11,P13,P16) | 6 | 1/6 Very (Aria only) | H1 segment найден, но узкий |
| PM segment (P15,P16,P19) | 3 | 1/3 Very | Mixed — need AI drafting for core PM |
| Scale-up buyers (P20 Helena) | 1 | 0/1, real $2K/mo prospect | Defer — SOC2 + team model |
| Safety-critical (P14,P18) | 2 | 0/2, both anti | Out-of-scope (compliance substrate) |
| ML researcher (P15 Nora) | 1 | 0/1, anti | Out-of-scope (OSS/lab workflow) |

**Winnable segments (as-is or with iteration)**: Solo vibe + Senior dev + Founders-with-eng-background + AI-PM
**Non-winnable today**: Scale-up enterprise, Safety-critical, Research
