# Positioning Map (Phase 5, apr 2026)

> Визуализация competitive landscape для H1 (graph-first RM для AI-vibe-coding).
> Подтверждено через `analysis.md` §4.

---

## 2D-карта

- **X**: list/doc-based (0) ←→ graph-based (1)
- **Y**: AI-agnostic (0) ←→ AI-native (1)

"AI-native" = built for AI-coders from day 1, MCP/hooks-integration, либо сам обрабатывает spec через LLM в core workflow.

"Graph-based" = requirements хранятся и визуализируются как nodes+edges с зависимостями. **Ключ:** визуализация именно *requirements*, не code-dependencies, не knowledge-notes.

---

## Quadrants

### UL (list + AI-native) — САМАЯ ПЛОТНАЯ (15+ tools)

**RM-layer:**
- Tessl (spec-as-source, MCP-native)
- Kiro (spec-driven IDE, list/tree)
- ChatPRD (AI PRD gen)
- Amazon Kiro (spec-driven IDE)

**SDD orchestrators (adjacent):**
- OpenSpec, GitHub Spec Kit, BMad Method, Spec Kitty, Zencoder/Zenflow, Kilo Code, Traycer, GSD, Ralph Loop, Conductor, PromptX

**Newcomers:**
- Augment Code "Intent", Specd, Cursor 3

### UR (graph + AI-native) — **🎯 МЕГАПРОДУКТ (empty)**

**Явно пуст на apr 2026.**

Evidence trail:
1. spec-compare (https://github.com/cameronsjo/spec-compare) — самый полный SDD каталог (12+ tools), явно помечает "MCP (gap entry)" для всех 6 core SDD
2. Thoughtworks Radar vol 34 (Apr 2026) — catalogs list-based SDD only
3. WebSearch × 3 ("graph based requirements", "requirements graph AI native", "dependency graph requirements AI") — **no direct hits**
4. Q22 desk-signal: DIY agentic Obsidian — latent demand, не продукт
5. Augment "Intent" ближайший philosophy-match но code-graph (400K files), не requirements-graph
6. Atlassian Marketplace "Dependency Graph" — plugin для Jira issues, не standalone, не AI-native, issues ≠ requirements

→ **UR verified empty.**

### LL (list + AI-agnostic) — legacy RM (12+)

Jira, Linear*, Notion, ClickUp, Monday.com, Aha!, ProductBoard, Jama Connect, IBM DOORS, Visure, CodeBeamer, ReqView.

*Linear активно мигрирует к UL через MCP-investments 2026 — 12-24 мес window.

### LR (graph + AI-agnostic) — knowledge-graph adjacent (5+)

- Obsidian — graph для notes, не для requirements
- Logseq — graph + Zettelkasten, "Personal Knowledge Graphs" feature request не реализован
- Affine — knowledge graphs + docs, "Notion alternative"
- DIY agentic Obsidian (u/ajajkaka) — personal
- Mermaid / Graphviz / D3.js / Cytoscape.js — libraries, не products
- Atlassian Dependency Graph plugin — для Jira tasks

---

## Verdict

- [x] **UR quadrant empty** → megaProduct has unique slot
- [ ] UR occupied → N/A

---

## Competitive adjacency risks (watchlist)

### Risk A: Linear migration LL → UL → UR
**Сценарий**: Linear добавляет graph-view + deeper hooks + scope-enforcement (они уже MCP-deep и "AI teammates"). Путь 12-24 мес.
**Counter**: megaProduct должен (1) более тонкий граф-model зависимостей требований, (2) MCP-native OOTB, (3) hooks package для scope-enforcement.

### Risk B: 🚨 YC W2026 "Cursor for PM" stealth startup
**Сценарий**: YC RFS W2026 explicitly описывает thesis близкий к megaProduct. YC-backed startup может выпуститься Q3-Q4 2026.
**Counter**: Graph-visualization — дифференциатор с day 1. "Cursor for PM" в RFS formulation — list-based, не граф.

### Risk C: Augment "Intent" pivot
**Сценарий**: Augment уже имеет Context Engine (code-graph) + Living Specs (list). Если свяжут req-entities + code-nodes в единый граф, они fold в UR.
**Counter**: Augment — Enterprise; megaProduct solo-vibe-coder через free/Pro $15-20. Different salesmotions.

### Risk D: Obsidian + MCP + Skills combo
**Сценарий**: Community builds Obsidian-plugin "Requirements" с graph view.
**Counter**: Это и был Q22 DIY. megaProduct должен быть (1) Obsidian-plugin-compatible или (2) иметь killer features Obsidian не предоставит OOTB (MCP-native governance, hooks integration, structured fields с enforcement).

---

## Implications для Phase 6/7

### Если H1 валидирована synthetic panel
→ UR quadrant пуст, рынок строит DIY-замены (Q22, Linear-daemon, Specd) — ниша реально свободна.
→ Specific differentiators: (1) MCP-native OOTB, (2) hooks-integration, (3) free tier + $15-20 Pro, (4) solo DX, (5) graph day 1.

### Если H1 mixed/negative
→ UR пустует либо по *хорошей* причине (no demand) либо *плохой* (no one's figured it out). Гипотеза: пользователи **строят** graph (Q22) но **не просят** verbatim.
→ Action: разделять "graph view как feature" (может казаться gimmick) vs "dependency relationships between requirements" (настоящая потребность). Graph тогда — удобная визуализация, core value — dependency-model.

### Defensive move (если UR рискует быть занятым)
YC stealth startup — главный threat.
→ megaProduct должен зайти с **MCP+hooks edge первым**, чтобы иметь network-effect lock-in на hooks-ecosystem до YC-startup launch.

---

## Summary table

| Quadrant | Count | Examples | Risk |
|----------|-------|----------|------|
| UL (list + AI-native) | 15+ | Tessl, Kiro, ChatPRD, OpenSpec, Spec Kit, BMad, Traycer, Augment | Medium (adjacent) |
| **UR (graph + AI-native)** | **0** | — | **Empty — our spot** |
| LL (list + AI-agnostic) | 12+ | Jira, Linear*, Notion, ClickUp, Aha!, ProductBoard, Jama, DOORS | Low (legacy); Linear moving UL |
| LR (graph + AI-agnostic) | 5+ | Obsidian, Logseq, Affine, DIY, Atlassian Dep Graph plugin | Low-medium |
