# Glossary (Run 1 PRD)

## Product terms

- **Requirement** — atomic, testable statement about system behavior or property, с id/owner/status/AC/связи. См. `docs/product/definition_of_requirement.md`.
- **Milestone** — group of requirements с scope cap. Can be locked (enforcement active) или unlocked (soft warnings).
- **Locked scope** — set of accepted requirements в locked milestone. Subject to hook-based enforcement.
- **Backlog** — requirements без milestone или в unlocked milestone. Free-form.
- **Hard cap** — numeric ceiling on accepted reqs per milestone (default 3, configurable).
- **Hook config** — auto-generated script (Claude Code hook, Cursor rule, etc) enforcing scope at commit time.
- **Adaptive UI** — single data model, two renderings (list / graph). User toggles; system suggests по эвристике.
- **Guest Link** — public read-only URL serving filtered project view (accepted reqs only, mobile-friendly).
- **AiSuggestion** — MCP-proposed new requirement; default status=pending, requires user review.
- **Export profile** — configuration of auto-sync к specific AI-tool format (CLAUDE.md, .cursorrules, и т.д.).

## Status lifecycle (требование)

- **draft** — private workspace, не enforced, не visible в Guest Link
- **pending** — submitted для review (или AI-suggested), не enforced
- **accepted** — в scope, enforced if milestone locked
- **deprecated** — historically archived, не enforced
- **rejected** — soft-deleted (30d recovery)

## Edge types (graph)

- **parent-of** — hierarchical containment (Epic → Story → AC)
- **depends-on** — ordering requirement (A must be done before B)
- **blocks** — derived inverse of depends-on
- **relates-to** — weak semantic link
- **conflicts-with** — mutual exclusion (symmetric)
- **refines** — more specific version of

## Industry terms

- **Vibe Coding** — AI-driven code generation (Cursor, Claude Code, Windsurf).
- **Spec-Driven Development** — workflow где machine-readable spec управляет AI behavior (Thoughtworks Radar).
- **Scope Creep** — uncontrolled expansion of requirements; top pain в AI-coding.
- **AI Amnesia** — loss of context между AI sessions.
- **Functionality Flickering** — AI silently changes behavior between iterations.
- **MCP** — Model Context Protocol (Anthropic); bridge between AI agents and tools.
- **Hook** — code-level interceptor blocking unauthorized AI actions.
- **.context/** folder — grassroots convention for AI spec storage в Git repos.
- **PMF** — Product-Market Fit; Sean Ellis metric ≥40% "very disappointed if gone".
- **ARR / MRR** — Annual / Monthly Recurring Revenue.
- **WTP** — Willingness to Pay.
- **RM** — Requirements Management (industry term; our market).
- **ALM** — Application Lifecycle Management (Jira, DOORS) — NOT our product (see non_goals).

## Personas (compact)

- **P01 Alex** — solo indie SaaS builder (primary target).
- **P02 Jordan** — AI-first freelancer.
- **P03 Sam** — junior vibe-first dev.
- **P04 Kim** — senior mentor using AI selectively.
- **P05 Diego** — freelance mobile dev.
- **P06 Maya / P08 Luna** — team leads (secondary).
- **P10 Sofia / P11 Ethan** — non-tech founders (Guest Link audience).
- **P12 Yuki** — AI/ML engineer + tool-maker.
- **P14 Heinrich / P15 Dr. Nora** — anti-personas (not targeted).
- **P16 Aria / P17 Kai** — outliers для edge-case insights.

Full: `docs/research/phases/04_synthetic_panel/personas.md`.

## Phases (internal shorthand)

- **Phase 0** — Bootstrap (infrastructure)
- **Phase 1** — Context Clean
- **Phase 2** — Desk Research
- **Phase 3** — Hypotheses
- **Phase 4** — Synthetic Panel (4a personas + 4b interviews)
- **Phase 5** — Competitors
- **Phase 6** — TRIZ Synthesis
- **Phase 6.5** — Premortem
- **Phase 7** — Scope Selection (GATE)
- **Phase 7.5** — Tech Feasibility
- **Phase 8** — Data Model
- **Phase 9** — Creative Net
- **Phase 10** — PRD
