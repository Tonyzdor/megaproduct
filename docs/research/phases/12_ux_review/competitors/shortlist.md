# Competitor Shortlist — Phase 12.1 (2026-04-17)

> 10 игроков для показа 20 персонам в synthetic interview Phase 12.3. Отобраны из `full_list.md` (55+ игроков) по критериям ниже. Для каждого — concept card в `concept_cards/<slug>.md` (neutral language, no megaProduct positioning).

---

## Selection criteria

1. **Threat mix** — min 3 Direct (D), min 3 Adjacent (A), min 2 Substitute (S).
2. **Known to target audience** — tool должен быть узнаваем хотя бы для одной из 17 персон из `docs/research/phases/04_synthetic_panel/personas.md` (solo vibe-coders, small-team founders, PMs, senior devs, safety-critical eng).
3. **Diverse approaches** — list/doc, graph/canvas, spec-driven, hooks-based, IDE-locked, CLI, OSS — покрытие разных парадигм.
4. **Minimum 1 YC newcomer** (W2026 / S2026 signal).
5. **Minimum 1 dominant incumbent** (enterprise RM legacy).
6. **Minimum 1 adjacent graph tool** (PKM / knowledge graph).
7. **Minimum 1 AI-native PM copilot** at anchor price-point.
8. **Minimum 1 OSS benchmark** (so persona can compare "just self-host this").

---

## Shortlist (10 players)

| # | Tool | Category | Threat | Rationale |
|---|------|----------|--------|-----------|
| 1 | **Obsidian (+ Claude MCP)** | F — PKM | **S** | DIY substitute benchmark. 4+ MCP plugins. H1 (graph-first) most-cited substitute. **Adjacent graph tool criterion satisfied.** Known to ~70% personas. |
| 2 | **Pathmode** | D — AI-native team RM | **D** | Team-oriented Intent Engineering; IntentSpec open standard; SOC2. Clearest direct threat for team-scale buyer. **Direct criterion satisfied.** |
| 3 | **Tana (new, March 2026)** | F — PKM/agentic | **D/A** | Knowledge graph + MCP + real-time canvas + meeting capture. $25M raised. Closest shipped philosophy match. **Direct graph-based criterion satisfied.** |
| 4 | **Linear** | C — Dev tracker | **A** | CEO March 2026: "issue tracking is dead". Agent beta; 25% new issues agent-created; MCP via Claude Code/Codex. Developer-persona anchor. |
| 5 | **ChatPRD** | D — AI-native PM copilot | **A** | 100K+ PMs; $15/mo Pro anchor for solo-PM WTP reference. PRD-first workflow. **AI-native PM copilot criterion satisfied.** |
| 6 | **Jama Connect** | A — Enterprise RM legacy | **D-legacy** | Incumbent RM benchmark (regulated industries). $150–250/user/mo. Trace matrices, V&V workflow. **Dominant incumbent criterion satisfied.** For safety-critical persona. |
| 7 | **OpenSpec** | E — Spec-driven orch | **S/C** | YC W26 launch; 27K+ stars in <6 months. Brownfield, delta-based specs, dependency graph CLI. **YC newcomer + OSS criteria satisfied.** For senior-dev persona. |
| 8 | **Amazon Kiro** | E — Spec-driven IDE | **S/C** | GA Nov 2025; Spec Mode vs Vibe Mode. Credit-based pricing ($20–200). IDE-locked reference for SDD. |
| 9 | **Plane** | C — OSS AI-native PM | **A** | 47.6K stars (3.2× OpenProject); free OSS + $6 paid; AI agents in production; self-host. Pricing floor + OSS alternative for pragmatic-dev persona. |
| 10 | **Notion (AI / Business)** | F — PKM hybrid | **S** | Massive install base; 3.2 release (Jan 2026) with Mobile AI + MCP + Jira connector. AI moved to Business tier ($20/mo). Universal substitute all personas know. |

---

## Coverage matrix

| Criterion | Satisfied by |
|---|---|
| Min 3 Direct | Pathmode (D), Tana (D/A), Jama Connect (D-legacy) |
| Min 3 Adjacent | Linear (A), ChatPRD (A), Plane (A), [Tana A-side] |
| Min 2 Substitute | Obsidian+MCP (S), Notion (S), OpenSpec (S/C), Kiro (S/C) |
| YC newcomer | OpenSpec (YC W26) |
| Dominant incumbent | Jama Connect |
| Adjacent graph tool | Obsidian; Tana |
| AI-native PM copilot | ChatPRD |
| OSS benchmark | OpenSpec, Plane |
| IDE-locked SDD | Kiro |
| Legacy RM | Jama Connect |

---

## What was considered but cut

- **Tessl** — cut. Closed beta, no persona would have used it; already in Phase 5 deep analysis; redundant with Kiro as SDD reference.
- **Trace.Space** — cut. Aerospace/defense enterprise segment; no Phase 4 persona is safety-critical aerospace; Jama Connect covers legacy RM.
- **Atlassian Jira / Rovo** — cut. Jira mindshare is already assumed background for every persona; Linear covers dev-tracker threat with cleaner AI pivot narrative.
- **BMad / Spec Kit / Taskmaster / GSD** — cut. Individual SDD-frameworks too granular for interview; OpenSpec is the cleanest representative (YC + stars).
- **Dart AI / Motion / Height** — cut. AI-native PM category already covered by ChatPRD + Chisel-style story; Dart is closest-also-ran but adds little information.
- **Chisel / Kraftful** — cut. Both got acquired (Pendo, Amplitude); status change makes them ambiguous reference points.
- **Affine / Logseq / Anytype / Heptabase / Mem / Reflect / Capacities** — cut. Obsidian is the dominant substitute persona will name; other PKM add variance but not threat signal.
- **Aha! / ProductBoard** — cut. Enterprise PM suites; none of 17 personas use them (verified vs personas.md).
- **DOORS / Visure / CodeBeamer / Polarion / Helix / QVscribe / Modern Requirements / SpiraTeam** — cut. Jama Connect is the clean incumbent representative.
- **Gumloop / CrewAI / LangGraph / BuildForm / Stately / Excalidraw / Miro** — cut. Adjacent tools; interesting for Phase 12.5 deep-dives but noise for 12.3 concept-card testing.

---

## Intended use

For each persona (Phase 12.3), Part 5 (Competitors) of the interview shows up to 3 concept cards based on persona profile:

- **Solo vibe-coder personas** — Obsidian+MCP, ChatPRD, OpenSpec, Kiro, Plane.
- **Small-team founders** — Pathmode, Linear, Tana, Notion.
- **Senior dev / tech-lead** — OpenSpec, Kiro, Linear, Plane.
- **Safety-critical / regulated** — Jama Connect, [OpenSpec as OSS alt].
- **Product-focused PM** — ChatPRD, Pathmode, Notion, Tana.

Card order + neutral framing → persona gives unbiased "would you use X instead" / "which wins overall" answer.

---

## Sources

All selections traceable to `full_list.md` §§2–14 and `docs/research/phases/04_synthetic_panel/personas.md` persona profiles. Selection rationale reviewed against `docs/research/phases/02_desk/voice_of_customer.md` substitute-behavior quotes (Obsidian DIY, GitHub Issues DIY).
