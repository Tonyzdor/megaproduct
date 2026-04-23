# Phase 12.4 — New hypotheses from UX+PMF interviews

> **Derived from**: 20 synthetic persona interviews + 10 convergent themes.
> **Purpose**: generate testable hypotheses for Phase 12.5 market deep-dive and Phase 12.6 iteration plan.
> **Ranking**: by (segment size × feasibility × differentiation).

---

## H-NEW-1 — "Ex-eng founder" is the narrow segment where H1 graph-first wins

**Statement**: The only persona showing strong PMF signal ([a] Very disappointed, NPS=8, forced-pick #1) is the ex-engineer-turned-non-tech-founder who already draws manual Mermaid diagrams to reason about requirements.

**Evidence**:
- P16 Aria: "I literally draw Mermaid diagrams in Notion myself"
- Forced-pick: 1/20 picked megaProduct, that one was Aria
- 4/20 picked "Both views equally" — all are eng-background personas
- Primary target "solo vibe-coders" showed 0/5 Very disappointed (Batch 1)

**Prediction**: if we re-position marketing to "requirement tracker for ex-engineer founders who outgrew Notion but don't want Jira", conversion 3-5× vs. current "for solo vibe-coders".

**Test**: narrow landing copy A/B test + LinkedIn targeting ex-eng founders (Y Combinator alumni, ex-Stripe / ex-Google / ex-Meta non-tech co-founders).

**Confidence**: 70% (single [a] response is thin, needs external validation, but pattern consistent with 3 other [c] Both picks).

---

## H-NEW-2 — CLI + MCP + git is table-stakes for solo-vibe segment

**Statement**: No solo-vibe persona will pay for a web-only tool when they can write an Obsidian vault + MCP shim in a weekend.

**Evidence**:
- 9/20 personas mentioned missing CLI / MCP / git
- P12 Yuki (tool-builder): "I'd build the MCP shim myself"
- P04 Kim (senior dev): "git-less = dead-on-arrival for senior devs"
- 6/20 forced-picked OpenSpec (the file-in-repo alternative)

**Prediction**: shipping CLI + MCP + git-native file format raises Very disappointed on solo-vibe segment from 0% to 15-25% (still below 40% threshold but meaningfully moves PMF).

**Test**: MVP CLI on homebrew with 5 commands (create req, list, lock, graph, push); measure retention + WTP reaction.

**Confidence**: 85% (concordant signal across multiple solo-vibe personas).

---

## H-NEW-3 — Team collaboration primitives unlock founder + PM segments

**Statement**: Without assignees, comments, activity feed, and Linear sync, the product cannot cross the chasm from "solo indie tool" to "2-20 person team adoption" — which is where real WTP lives.

**Evidence**:
- P08-P10 founders all mentioned missing team primitives
- P20 Helena: SOC2+team model + portfolio = hard gate for 40-seat deploy
- WTP jumps from $15-30 (solo) to $50/user (team) once these exist
- Pathmode wins forced-pick in 4/20, explicitly for team + SOC2

**Prediction**: adding {`Req.assignee`, comments thread, Linear webhook, activity feed} will move "Somewhat → Very" for founder segment (P08-P10 trajectory).

**Test**: ship assignees + comments in 2-week sprint; re-run synthetic interviews on P08-P10 equivalents.

**Confidence**: 90% (convergent across 7 personas).

---

## H-NEW-4 — AI-drafting surface is the PM segment's decisive feature

**Statement**: Product Managers (without eng background) cannot adopt the product until they can draft requirements from a vague prompt (i.e., ChatPRD-style).

**Evidence**:
- P15, P19 both ranked "no AI drafting" as #1 missing feature
- P19 Rafael forced-picked Notion (NOT ChatPRD, surprisingly — because ChatPRD is "standalone without a target tracker")
- P16 Aria wants "AI suggest 3 reqs for this milestone"

**Prediction**: adding AI-drafting modal (e.g., "seed requirement from prompt") creates PMF path for AI-first PMs — a segment of ~100K+ (ChatPRD userbase).

**Test**: add Claude API call: user types natural-language intent, agent drafts 2-5 requirements. Measure adoption + retention.

**Confidence**: 65% (small sample but directional; competitive pressure from ChatPRD real).

---

## H-NEW-5 — Safety-critical and ML-research segments are OUT-OF-SCOPE

**Statement**: megaProduct cannot serve safety-critical firmware or ML-research segments without compliance substrate that would require 6-18 months of work and ~$500K spend. Deprioritize for MVP.

**Evidence**:
- P14 Heinrich, P18 Maya both [d] Wouldn't use anyway
- Reasons: reqIF, permanent IDs, baselines, 21 CFR Part 11, ISO 14971, audit log, V&V evidence — none of which are in scope or roadmap
- Jama Connect ($150+) occupies this segment with 25-year moat
- P15 Nora (ML): wants OSS + reproducibility + arXiv integration, also orthogonal

**Prediction**: attempts to target Jama/Polarion users will fail regardless of feature investment under $500K+. ML researchers will not pay at all ($0 WTP).

**Test**: (negative) do NOT spend cycles on compliance features in iteration plan.

**Confidence**: 95% (2/2 signal, external corroboration from tworeqs market research).

---

## H-NEW-6 — Milestone hard-cap ("soft cap + 1 override") is a hidden differentiator

**Statement**: The "8 of 7 max" chip, while poorly labeled, is actually a **praised feature** once semantics are clarified — scope discipline is universally desired but rarely shipped.

**Evidence**:
- P20 Helena: "I actually like the scope-discipline signal"
- P02: "I like the cap idea"
- P08: "This '7 max' is clever if intentional"
- Zero personas argued against the concept — only the label

**Prediction**: rename "8 of 7 max" → "+1 over soft cap" or "8 (cap: 7)" + tooltip explaining the override pattern. Measure delta in milestone-card sentiment (expect +30% positive).

**Test**: A/B label change, measure first-reaction survey delta.

**Confidence**: 75% (strong sentiment but small sample on this specific signal).

---

## H-NEW-7 — Visual status-chip color system is universal friction blocker

**Statement**: The single cheapest intervention to improve first-30-seconds impression is shipping a persistent color legend. Cost: 2 engineering hours. Impact: unlocks 12+ personas.

**Evidence**:
- 12+ personas cited color confusion as blocker
- Zero personas defended the current no-legend state
- Same palette used in graph + list = single fix repairs both views

**Prediction**: adding legend component raises "overall clarity" rating from 3.2/5 to 4.1/5 in re-test.

**Test**: ship component; measure in next interview batch.

**Confidence**: 95% (trivially correct).

---

## H-NEW-8 — Orphan-node cluster is actively damaging H1 credibility

**Statement**: The force-directed algorithm drops disconnected (mostly rejected) nodes into a bottom cluster that personas interpret as bugs, data errors, or graveyards. This single visual defect undermines graph-first claim more than any other issue.

**Evidence**:
- 11+ personas cited orphan cluster unprompted
- P16 Aria (the ONE pro-graph persona) also called it out
- Several personas inferred "this tool is buggy" from it

**Prediction**: fixing this (semantic island + hide-rejected toggle) raises graph-view preference from 0% to ~10-15% Graph-only.

**Test**: render orphans in titled box "Unlinked / Rejected"; measure re-scan with 5 personas.

**Confidence**: 90% (visible defect, well-understood fix).

---

## H-NEW-9 — Swimlane graph layout beats force-directed for the "Both equally" subsegment

**Statement**: Among the 4/20 personas who want both views, swimlane layout (milestone bands + time axis) is preferred over force-directed.

**Evidence**:
- P13, P17, P19 all picked alt_graphview_B_swimlane
- P16 Aria picked alt_graphview_A_hierarchical (tree)
- Zero personas preferred current force-directed graph when given alternatives

**Prediction**: swimlane as default graph layout (with force-directed as opt-in) raises satisfaction on graph view specifically by ~30%.

**Test**: switch default to swimlane layout, re-interview 5 graph-positive personas.

**Confidence**: 75% (small sample but directional).

---

## H-NEW-10 — Pricing ceiling = $60/mo solo, $50/user team; above = friction

**Statement**: WTP distribution clusters at $30-50/mo solo, $50/user team. Any tier above $80/mo solo will have <10% conversion.

**Evidence**:
- Median solo WTP: $30/mo
- Ceiling before friction: $60-80/mo (Aria, Finn)
- Team segment: $50/user/mo (Helena, aligned with Pathmode estimate)
- ChatPRD competitor benchmark: $15/mo solo

**Prediction**: pricing strategy = $15 solo floor (Starter), $30 Pro (solo+CLI+MCP), $50/user Team (SOC2+collab), $200/user Enterprise (audit+SSO+RBAC). Target 80% Pro mix.

**Test**: pricing page A/B test when MVP ships.

**Confidence**: 85% (triangulated across personas + competitive anchors).

---

## Ranking for Phase 12.6 iteration plan

| # | Hypothesis | P0 (must-fix for MVP) | P1 (v1 features) | P2 (v2+) |
|---|---|---|---|---|
| H-NEW-7 | Color legend | ✓ | | |
| H-NEW-8 | Orphan cluster fix | ✓ | | |
| H-NEW-6 | Soft-cap label | ✓ | | |
| H-NEW-2 | CLI + MCP + git | | ✓ | |
| H-NEW-3 | Team primitives | | ✓ | |
| H-NEW-9 | Swimlane default | | ✓ | |
| H-NEW-1 | Repositioning (ex-eng founder) | | ✓ (marketing) | |
| H-NEW-4 | AI drafting | | | ✓ |
| H-NEW-10 | Pricing strategy | | ✓ (go-to-market) | |
| H-NEW-5 | Deprioritize safety/research | (strategic, no action) | | |

**Phase 12.5 market deep-dives to run** (agent research):
- H-NEW-1 segment sizing: how many "ex-eng founders" exist? YC W24-W26 alumni filter, LinkedIn search.
- H-NEW-4 competitive moat: ChatPRD feature list, pricing, retention data.
- H-NEW-10 competitive anchors: Pathmode pricing leak / reviews; Jama enterprise deal sizes.
