# Robust Findings — Present in All 3 Runs

Findings appearing в Run 1 (graph-first), Run 2 (enforcement-first), Run 3 (freelancer-focused). **High confidence**: these should drive MVP regardless of positioning.

## RF-1: Scope drift is universal pain
**Evidence**: 
- Run 1 H2 (53% top-1, 87% top-2 in general synth panel)
- Run 2 team personas — 60% rank pain ≥8/10
- Run 3 freelancer personas — highest intensity across all segments (avg 8.6/10)
- Desk: 12 direct quotes (Q1-Q12), pattern consistent

**Implication**: Core primary problem. Whatever product version, scope drift must be solved.

---

## RF-2: Prompt-based rules fundamentally fail
**Evidence**:
- Run 1 H4 (80%)
- Run 2 H-r2-2 (70%)
- Run 3 freelancers confirm "I write CLAUDE.md but AI ignores"
- Desk Q29-Q32 — canonical evidence "200 lines of rules ignored"

**Implication**: Enforcement at code-level (not prompt-level) = non-negotiable solution component.

---

## RF-3: Hook-config generation = unique differentiator
**Evidence**:
- Run 1 TRIZ P24 top candidate
- Run 2 positioning verified UR-LR quadrant empty (req-specific + code-level enforcement)
- Run 3 dual-lock concept extends it
- Competitor analysis (both runs): no existing tool covers this niche

**Implication**: Hook-gen for Claude Code + Cursor — MVP must-have. Primary moat.

---

## RF-4: Hard scope cap — valued, surprisingly strong
**Evidence**:
- Run 1 H6 (80%)
- Run 2 preserved (teams want caps via policy-tunability)
- Run 3 implicit (freelancers limit scope by contract — external hard cap)
- Desk pattern: Specd hard-cap 5, sakerbd 3-3-5 rule

**Implication**: Hard cap is feature, not just setting. Default low (3-5 configurable).

---

## RF-5: Multi-export (CLAUDE.md / .cursorrules / AGENTS.md) — table stakes
**Evidence**:
- Run 1 H9 + fallback for hook-gen
- Run 2 — as integration foundation
- Run 3 — part of dual-lock mechanism
- Desk Q27-Q28 — users actively editing these files

**Implication**: Multi-export must-have. Reliable, debounced, all formats.

---

## RF-6: MCP integration — valued, не universal
**Evidence**:
- Run 1 H9 (53% must-have + 34% nice = 87% value)
- Run 2 — team segment more intense need для integration-preference
- Run 3 — freelancer less critical (one-session gigs)
- Implementation caveats: OAuth flakiness known

**Implication**: MCP в MVP but beta-flagged. Fallback always available via multi-export.

---

## RF-7: Positioning = "scope protection" resonates
**Evidence**:
- Run 1 "Lock your scope. Your AI assistant honors it."
- Run 2 "Enforcement for AI-assisted teams. Audit-ready."
- Run 3 "Don't work for free. Lock scope with your client."
- Все 3 runs converge on "lock / protect / enforce scope" language

**Implication**: Brand identity crystalizes around "scope protection" theme. Different segment variations, same core message.

---

## RF-8: Adaptive UI (list + graph toggle) — robust, но graph deprioritized
**Evidence**:
- Run 1 H1 50% borderline → ADR-004 adaptive decision
- Run 2 graph secondary (30% top-4 rank, 10% top-3) — hidden in advanced
- Run 3 graph absent from MVP (not valued by freelancers)

**Implication**: 
- **List view** — primary default across all segments.
- **Graph view** — optional, feature-flagged behind advanced settings or complexity threshold.
- Adaptive UI architecture — orthogonal data model still makes sense.

---

## RF-9: Context preservation — co-primary со scope drift
**Evidence**:
- Run 1 H3 (80% top-2)
- Run 2 preserved (teams want context reuse)
- Run 3 implicit (freelancer works в sessions)
- Desk Q13-Q21 — strong theme

**Implication**: Не only scope, но "AI remembers spec between sessions" — must. Multi-export + MCP address this.

---

## RF-10: Hooks + hard cap + multi-export + list-first UI = MVP core
**Evidence**: Consolidation of RF-1 through RF-9.

**Implication**: **These 4 features** — the robust core. Everything else (graph, Guest Link, team workspaces, client portal, invoicing) is segment-specific overlay.

---

## Confidence ranking

| Finding | Confidence | Critical for MVP? |
|---------|-----------|-------------------|
| RF-1 scope drift pain | Very high | Yes |
| RF-2 prompts fail | Very high | Yes |
| RF-3 hook-gen differentiator | High | Yes |
| RF-4 hard cap | High | Yes |
| RF-5 multi-export | Very high | Yes |
| RF-6 MCP | High | Yes (beta) |
| RF-7 positioning theme | High | Yes (brand) |
| RF-8 adaptive UI with graph secondary | Medium-high | Adaptive yes, graph visible/hidden TBD |
| RF-9 context preservation | Very high | Yes |
| RF-10 MVP core composition | Derived from above | Yes |
