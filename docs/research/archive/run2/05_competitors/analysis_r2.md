# Competitor Analysis — Enforcement Ecosystem (Run 2, Phase 5)

**Method**: Re-analysis of Run 1 docs/research/facts/competitors_baseline + **enforcement ecosystem expansion** (NOT re-scraping, using known tools).

## Enforcement ecosystem (new categorization not in Run 1)

| Tool | Type | AI-aware | Requirements-specific | Verdict for megaProduct |
|------|------|----------|-----------------------|------------------------|
| **Husky** (git hooks) | Local CI | No | No | Integration target, not competitor |
| **lefthook** (git hooks) | Local CI | No | No | Integration target |
| **pre-commit.com** (python ecosystem) | Local CI | No | No | Integration target |
| **Danger.js / Danger Ruby** | PR review | Basic (extensions) | No | Integration target — our hooks can generate Danger rules |
| **Codacy** | Code quality | Emerging | No | Adjacent — not competitor |
| **SonarCloud / SonarQube** | Static analysis | No | No | Adjacent |
| **Snyk** | Security | No | No | Adjacent |
| **GitHub Branch Protection** | Native | No | No | Integration (we can require our check to pass) |
| **DeepSource** | Auto-fix code review | Emerging | No | Adjacent |
| **Kodiak** | Auto-merge | No | No | Adjacent |
| **Korbit / Bito / Code Rabbit** | AI-assisted code review | Yes | Slightly | **Adjacent competitor** — reviews code but не requirements scope |

**Gap confirmed (H-r2-5)**: No tool specifically enforces **requirements-scope** at commit time. Code-quality enforcement ecosystem exists, но our niche is orthogonal (not what the code does technically, but whether it matches documented requirements).

## AI-requirements-specific competitors (updated from Run 1)

| Tool | Run 1 baseline | Run 2 re-read | Enforcement? |
|------|----------------|---------------|--------------|
| **Tessl** | "Spec Registry for AI агентов, Beta" | still beta; no hook-gen confirmed | No |
| **AWS Kiro** | "Spec-Driven IDE, Claude-only" | IDE-level, not CI | Partial (IDE-runtime only) |
| **ChatPRD** | "AI Copilot для PM, только генерация" | no governance, no enforcement | No |
| **OpenSpec** | "Lightweight portable spec-driven framework" | file-based, DIY hooks possible | Indirect (depends on user setup) |
| **Specd** | "Hard cap 5 features tool" | prompt-based, no code-level enforcement | No |
| **Traycer** | "Requirements translator для dev" | no enforcement | No |

**Key finding**: Even specialized AI-requirements tools DON'T ship with hook-gen / code-level enforcement. **Our hook-gen — genuine differentiator.**

## Positioning map (updated, enforcement-aware)

X: Generic ←→ Requirements-specific
Y: Prompt-level ←→ Code-level enforcement

### Quadrant UL (prompt-level + generic): Jira, Linear, Notion, ClickUp
### Quadrant UR (prompt-level + req-specific): Tessl, Kiro, ChatPRD, Traycer, Specd, OpenSpec
### Quadrant LL (code-level + generic): Husky, pre-commit, Danger, Sonar — CI ecosystem
### Quadrant LR (code-level + req-specific): **EMPTY — megaProduct OPPORTUNITY**

H-r2-5 VALIDATED: UR-LR quadrant unique.

## Competitive threats

### Short-term (6 months):
- **Cursor / Claude Code ship native RM + hook generation** — highest threat. Mitigation: Move fast, MCP-compatible so we benefit if они ship.
- **Danger.js extensions for AI-scope** — someone builds generic Danger plugin for requirements. Mitigation: we're higher-level + GUI.
- **Tessl adds hook-gen** — possible but Tessl beta focus unclear. Monitor their roadmap.

### Medium-term (12-24 months):
- **GitHub native requirements-scope features** — possible copilot-adjacent launch. Differentiator: graph + MCP + cross-tool support beyond GitHub.
- **Linear spins off requirements product** — possible given S2 daemon pattern. Differentiator: enforcement + adaptive UI.

### Long-term:
- **Ecosystem consolidation** — Anthropic / OpenAI standardize something. Staying compatible (MCP, AGENTS.md) is our hedge.

## Pricing landscape (updated)

### Existing tools (monthly per user)
- Free tier: Husky, pre-commit (OSS), GitHub native
- Low: Danger (free + paid SaaS $5-15)
- Mid: SonarCloud ($12-28/user), Snyk ($25/user starts)
- High: Jama Connect ($150-250/user), DOORS ($820/user)
- AI-native: Tessl unclear, Kiro expensive AWS, ChatPRD $15-30

**Our Run 2 pricing slot** (H-r2-3 validated $30+/user/mo):
- Free: individual, 1 project, 30 reqs
- Team $50/user/mo (5+ seats): unlimited + hook-gen + audit + MCP
- Enterprise: contact sales for compliance features

This slots in above SonarCloud ($28), below Jama ($150). Comparable to specialized tooling.

## Run 2 positioning statement (revised)

**Run 2**: "Requirement enforcement at commit time. Your AI team honors locked scope — or the hook blocks the commit. Built for teams with audit-ready workflows."

**Vs Run 1 solo-positioning**: "Lock your scope. Your AI assistant honors it."

Both valid, different markets.

## Consolidation implications

- Enforcement = **robust differentiator** — both runs confirm. No competitor covers UR-LR quadrant.
- Teams vs solo segment — **orthogonal** findings. Both have viable WTP distribution.
- Graph visualization — **robust re-framing** as secondary/supporting, not primary.
- Integration with CI — **Run 2 new finding**, should be integrated в final consolidation.
