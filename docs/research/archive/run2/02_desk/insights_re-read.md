# Desk Insights — Re-read through Enforcement Lens (Run 2)

Same 42 citations (`/Users/tonyzdor/_Products/megaProduct/docs/research/phases/02_desk/voice_of_customer.md`) — new interpretation framework.

## Re-framed themes

### T1' Prompt Rules Fundamental Failure (was T1 scope drift + T5 integration)

**Key quotes** (weighted by force of enforcement statement):
- **Q29 "200 lines of rules ignored them all"** — most direct
- **Q30 "I can read them. I can recite them. I just don't follow them."** — Claude's self-report
- **Q31 "Hooks enforce via code, not prompts."** — solution statement
- **Q4 "completely ignoring rules files"** — commonality
- **Q32 "subagents don't consistently follow CLAUDE.md"** — even где it works, it doesn't

**Pattern** (re-framed): scope-drift сам по себе — **симптом**. Root cause — **prompt-based rules не работают**. Tools shipping CLAUDE.md/cursorrules features are treating the symptom, not the cause.

**Enforcement-first implication**: product positioning shifts from "prevent scope creep" к "replace failed prompt-rules with code-level enforcement".

### T2' Workaround Architecture Emerging

**Pattern**: Users **don't build new rule systems** — они строят **enforcement layers around existing rules**:
- **Q33-34 Linear-daemon pattern** — daemon polls Linear issues, spawns isolated workers с forced bail-out conditions
- **Q18 atomic tasks + time limits** — enforcement via session boundaries
- **Q17 external spec files** referenced on each prompt — enforcement via workflow discipline
- **Q14 OpenSpec announcement** — standalone "enforcement-adjacent" tool

**Enforcement-first implication**: our product should **integrate into existing workflows (Linear + Claude Code + hooks)**, not replace them. Our value-add = the missing enforcement layer.

### T3' Trust Collapse из-за AI behavior (new grouping)

**Quotes**:
- **Q9 "gaslighting - even with solid evidence that what it is saying is easily refutable"**
- **Q10 "refactoring about 20k lines because it ignored what I told it"**
- **Q39-41 destructive terminal commands**

**Pattern**: Emotional pain exceeds functional. Users don't just want scope control — they want **audited, inspectable, un-doable AI actions**. Enforcement = re-establishing trust.

**Enforcement-first implication**: positioning includes **audit / review** functionality beyond just blocking. MVP feature consideration.

### T4' Enterprise-adjacent signal (new, for Run 2 pivot)

**Quote Q7 Carlos (P07 persona pulled from Phase 4)**: "Enterprise audit-trail для фин-сектор клиентов". Plus **Q32 GitHub issue** from @baslogic — enforcement gap even в enterprise Claude Code usage.

**Pattern**: Run 1 excluded enterprise as non-target. Enforcement-first opens small-team-B2B angle — not enterprise-heavy, но team-with-compliance-needs (agencies working с regulated clients).

**Run 2 implication**: Phase 7 scope selection should re-evaluate segment — is team-with-compliance-adjacent more attractive than solo?

### T5' Pricing Asymmetry

**Quote re-read**: Q16 "I'd get overwhelmed by the 'bloat' and quit after a week" — but Specd authored by this same person has hardcoded 5 feature cap → commercially working.

**Pattern**: Users value enforcement, enforcement products monetize despite simplicity. **Hard cap не является limitation → is positioning**.

**Run 2 implication**: team tier может pricing at $30-100/user/mo if positioned as "compliance-first". Run 1 Pro $10 — solo targeting, lower ceiling.

## Run 2 specific workarounds catalog

Teams-focused extraction:
1. **Daemon-based enforcement** (Q33-34) — Linear issue polling + bail-out
2. **CI-pipeline blocks** (implied in several quotes about hooks)
3. **Pair-review with AI** (quote pattern: user reviews AI PRs extensively — Q21)
4. **Hardcoded constraints in tools** (Specd 5-feature cap, 3-3-5 rule)
5. **External spec + prompt-injection every session** (Q17 file-based)

## Contradictions with Run 1 interpretation

- **Run 1 insight**: Graph visualization = latent need (ADR-002). **Run 2 re-read**: enforcement > visualization signal в same data. Graph may be side-feature not core.
- **Run 1 segment**: solo vibe-coders primary (H7 partial). **Run 2 segment**: team-focused (enforcement scales with team size). Both possibly valid — different product-market combinations.

## Gaps для Run 2 Phase 4

1. **Team-level pain intensity** — Run 1 had 4 team personas (P06/P07/P08/P09); for Run 2 expand team bias.
2. **CI-tool compatibility expectations** — Run 1 не asked about husky/pre-commit/lefthook-level integration.
3. **Audit/compliance appetite** — Run 1 skipped; Run 2 probe в synthetic panel.
4. **Team pricing ceiling** — Run 1 WTP targeted solo; Run 2 test $30, $50, $100/user/mo.

## Sources coverage (no new scraping)

Reused: 42 Run 1 quotes, no additional desk research in Run 2. All interpretations derived from existing voice_of_customer.md.
