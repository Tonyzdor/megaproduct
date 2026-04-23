# Phase 12.4 — Themes from 20 synthetic UX interviews

> **Source**: `interviews/persona_P01.md` through `persona_P20.md` (n=20, ~500 answers).
> **Method**: identify clusters of verbatim concerns ≥4 personas mentioning same friction; extract quotes.
> **Input to**: `pmf_verdict.md`, `hypotheses.md`, Phase 12.6 iteration plan.

---

## Theme 1 — Color/legend deficit is the universal first-second friction

**Citations**: 12+ personas (P01, P02, P03, P05, P06, P08, P10, P11, P13, P15, P16, P19)

**Signal**: almost every persona, within 60 seconds of encountering the graph or status chips, reported inability to decode the color system.

**Representative quotes**:
- P01: "What does purple mean? Blue? I'm guessing Accepted is green but the rest is blind."
- P05: "There's no legend anywhere — I'd expect a small key in the corner."
- P13: "Colors look meaningful but I'd have to open DevTools to figure out the mapping."
- P16: "Is green Accepted? Is purple In Review? I shouldn't be guessing."

**Severity**: HIGH — blocks understanding of both views simultaneously (same palette in list chips + graph dots). Cheap to fix.

**Fix surface**: persistent legend component on both views; hover/tap tooltip on each status chip.

---

## Theme 2 — "8 of 7 max" chip creates cognitive dissonance

**Citations**: 8+ personas (P02, P04, P05, P06, P13, P15, P16, P20)

**Signal**: the v0 Foundation Fix milestone badge reading "8 of 7 max" universally triggered re-reading. Half of personas interpreted it as a bug, half as intentional but confusing.

**Representative quotes**:
- P02: "8 of 7? Did someone cheat the cap? Feels weird to ship that."
- P13: "I like the cap idea but the math reads wrong — make it '1 over cap' or '+1 exception'."
- P20 Helena: "I actually like the scope-discipline signal, but 'of 7 max' with value 8 made me stop for a beat."

**Severity**: HIGH (not bug-severity, but it's first thing people notice about milestone card, and it dominates the positive signal of the feature).

**Fix surface**: semantic label — `"+1 over soft cap"` or `"8 (cap: 7)"`; explain the concept tooltip.

---

## Theme 3 — CLI / git / MCP absence is dealbreaker for solo-vibe and tool-builders

**Citations**: 9+ personas (P01, P02, P03, P04, P05, P06, P12 Yuki, P15, P17)

**Signal**: every solo-dev persona asked "where's the CLI / git hook / MCP server?" within Q7-Q8. Several said they'd use Obsidian + MCP shim over this tool because this is web-only.

**Representative quotes**:
- P04 Kim: "No git integration means it lives separately from code. That's dead-on-arrival for senior devs."
- P12 Yuki: "I'd build the MCP shim myself in a weekend. Why would I pay for a web UI?"
- P01 Alex: "I want to scaffold requirements from CLI and have Claude Code see them via a hook."

**Severity**: HIGH — dealbreaker for the primary target segment (solo vibe-coders, ~40% of persona base).

**Fix surface**: ship CLI + MCP server as part of v1. Consider git-native file format parallel to DB (dual-store).

---

## Theme 4 — Graph orphan cluster (issue-003) undermines graph-first credibility

**Citations**: 11+ personas (observed during task, not persona-invented)

**Signal**: Phase 12.0 pre-capture UX bug manifests. Force-directed algorithm drops nodes without edges to the bottom, creating a visual "graveyard". Personas interpret this as:
- "a bug" (P02, P08, P11)
- "rejected ideas that should be archived" (P03, P14)
- "new items floating without connection" (P10)
- "data quality problem in the tool itself" (P16)

**Representative quotes**:
- P02: "Those nodes at the bottom look like they fell off the graph. Is that expected?"
- P16 Aria: "Even I, who likes graphs, got stuck staring at that orphan row trying to understand what it meant."

**Severity**: HIGH — actively damages H1 (graph-first hypothesis) because our primary differentiator is literally the broken surface.

**Fix surface**: render orphan nodes in semantic island (clustered with title "Unlinked / Rejected"); or auto-filter rejected from default view with toggle.

---

## Theme 5 — Team collaboration primitives absent; founders+PMs hit this fast

**Citations**: 7+ personas (P08, P09, P10, P13 Finn, P16 Aria, P19 Rafael, P20 Helena)

**Signal**: as soon as persona imagines sharing with a co-founder / reviewer / engineer, they enumerate missing primitives: assignees, comments, activity feed, mentions, Linear/Slack sync.

**Representative quotes**:
- P08: "There's no assignee field. Who owns this req?"
- P13: "Without comment threads on requirements, the review loop falls back to Slack screenshots."
- P19 Rafael: "I'd sync to Linear for tracking. Without that, it's just another doc."
- P20 Helena: "No assignees, no activity log, no SSO — at 40 seats I can't procurement-approve this."

**Severity**: HIGH for post-solo segment (founders, PMs, managers).

**Fix surface**: prioritize `Req.assignee` (single field) + basic comments thread + Linear integration (webhook or API).

---

## Theme 6 — Status semantics ambiguous (what is "Draft" vs "In Review" vs "Accepted"?)

**Citations**: 6+ personas (P03, P05, P09, P13, P18, P19)

**Signal**: the 7-status enum is interpreted differently by each persona based on their background. Nobody guessed the intended "promotion" workflow (Draft → Discovery → Discussion → InReview → Accepted/Rejected).

**Representative quotes**:
- P05: "What makes something Accepted vs. In Review? Who promotes it and when?"
- P18 Maya: "In my world Accepted means the V&V evidence is linked. Here it just means what exactly?"
- P13: "Is Discussion a formal stage or am I reading too much into it?"

**Severity**: MEDIUM — core vocabulary of the product is ambiguous. Issue-002 (status-detail desync) amplifies because personas already don't trust the label.

**Fix surface**: explicit status-stage documentation (onboarding tooltip or persistent side-panel with state machine diagram); consider collapsing Discovery+Discussion into one "In Triage" stage.

---

## Theme 7 — WTP floor = $15-30/mo; ceiling = $60-80/mo unless enterprise

**Citations**: all 20 personas answered Q15

**Signal**:
- Solo-vibe floor: $10/mo (Kai game-dev), $15/mo (Alex), $20/mo (Yuki, "only if OSS")
- Founders mid: $30-50/mo (Priya, Linnea, Finn)
- Ex-eng founder outlier high: $40-80/mo (Aria, anchored to $80 current stack)
- AI-PM: $25-35/mo today, $50+ only with AI drafting
- Scale-up: $50/user/mo = $2K/mo at 40 seats (Helena, but zero today due to gaps)

**Representative quotes**:
- P01 Alex: "$15 is the ceiling. Below Notion, above a text file."
- P16 Aria: "I'm paying $80 a month now across Notion+Linear+Figma — if this consolidates two of them I'd give you $60."

**Severity**: INFO — anchors pricing decisions.

**Fix surface**: pricing tier model aligned with ChatPRD ($15) + Pathmode ($40-80 team) + Plane ($6 OSS floor). Avoid Jama-level ($150+) positioning.

---

## Theme 8 — "Looks like a side-project" perception reduces trust

**Citations**: 5+ personas (P08, P09, P14 Heinrich, P15 Nora, P20 Helena)

**Signal**: no logo animation, no trust signals (SOC2, funding, team page, customer logos), no onboarding video — personas (especially buyers) interpret as "early alpha hobby".

**Representative quotes**:
- P08: "No testimonials, no 'trusted by', no integrations page. Reads like alpha."
- P14 Heinrich: "No SOC2, no audit log visible — I can't even evaluate it."
- P20 Helena: "I'd need to see a case study before I bring this to my directs."

**Severity**: MEDIUM for solo, HIGH for buyers.

**Fix surface**: landing page revamp with testimonials (even from beta users), "how it works" loop, funding/team trust signal (if any), security page.

---

## Theme 9 — No AI drafting surface hurts PM segment

**Citations**: 3 personas (P15, P16, P19) but all three ranked this as #1 missing feature for product-fit

**Signal**: the product presents itself as "requirement graph" but has no Claude/GPT surface for drafting reqs from vague prompt. ChatPRD is the direct competitor that owns this.

**Representative quotes**:
- P19 Rafael: "ChatPRD's trick is: I type 'users want archive for completed projects', it drafts title/description/AC. This has no such flow."
- P16 Aria: "Even an 'AI suggest 3 reqs for this milestone' button would change my perception."

**Severity**: HIGH for PM segment; unlocks story "what this does that docs can't".

**Fix surface**: add AI drafting UX as MVP for v2 — "seed requirement from prompt" modal.

---

## Theme 10 — Graph-first has a validated niche (ex-eng founder + tool-builder), but is wrong default

**Citations**: 4 personas favored "Both equally" (P12, P13, P16, P19); 0 chose "Graph only"; 13 chose "List only"; 3 "Neither"

**Signal**: H1 hypothesis ("graph-first beats list-first") is **narrowly REJECTED as default**. Graph has a defensible position as **secondary view for dependency reasoning** in specific segments.

**Quote clincher**:
- P16 Aria (the ONE [a] Very disappointed): "I literally draw Mermaid diagrams in Notion myself. Having a native graph view means I don't have to."

**Severity**: FOUNDATIONAL — this theme re-writes product positioning.

**Fix surface**: make List the default, Graph the power-tool. Marketing copy switches from "visual requirement graph" to "requirement tracker with dependency graph". Targets shift from "vibe-coders" broadly to "ex-eng founders / tech-fluent PMs / dev-tool builders".

---

## Summary table — themes ranked by urgency for Phase 12.6 iteration plan

| # | Theme | Urgency | Cost | Segment impact |
|---|---|---|---|---|
| 1 | Color legend deficit | P0 | LOW | ALL |
| 2 | "8 of 7 max" confusion | P0 | LOW | ALL (it's first thing they see on milestone card) |
| 4 | Orphan cluster fix | P0 | MED | ALL (undermines H1) |
| 6 | Status semantics clarify | P0 | LOW | ALL |
| 3 | CLI + MCP + git | P1 | HIGH | solo-vibe (primary target) |
| 5 | Team primitives (assignee/comments/Linear) | P1 | HIGH | founders, PM |
| 10 | Reposition H1: list default, graph secondary | P1 | LOW (marketing) | strategic |
| 9 | AI drafting surface | P2 | MED | PM segment |
| 8 | Trust signals on landing | P2 | LOW | buyers |
| 7 | Pricing tier alignment | P2 | — | info/go-to-market |
