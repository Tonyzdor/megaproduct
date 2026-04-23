# ADR-004: Adaptive UI — list-first по умолчанию, graph unlocks по complexity

**Date**: 2026-04-15
**Phase**: Phase 4 → Phase 5 transition
**Status**: Accepted

## Context

Phase 4 H1 validation дал **borderline результат (50%)**:
- Primary segment (solo + founders + AI-builders): 50% graph strong, 17% partial, 25% list.
- Segment split по project size (H10 validation):
  - Small projects (<50 req): graph preference split 50/50, 20% non-tree connections.
  - Medium+big projects: 70% graph preference, 70% non-tree connections.

Pure graph-first → risk cognitive overload для newbies (F1 в Phase 6.5 premortem ожидается). Pure list-first → откладывает H1 core value для power users (P04, P12, P16 — strong graph-preferred). Single static choice — не оптимально.

## Options considered

1. **Pure graph-first MVP.**
   - Pros: full H1 bet, не раздваивает усилия.
   - Cons: small projects bounce; cognitive overload risk; F1 высокая вероятность.

2. **Pure list-first MVP, graph как v2.**
   - Pros: proven list UX, низкий adoption-friction.
   - Cons: теряем H1 bet; power users (P04, P12) могут не увидеть differentiator.

3. **Adaptive UI — single data model, dynamic view.**
   - List-view как default (первый экран).
   - Graph-view — toggle, доступен сразу (не hidden feature), но не принудительно default.
   - **Auto-switch hint**: когда проект >X requirements или ≥Y non-tree connections, UI suggests switch to graph via inline-notice (не принудительно).
   - Pros: H1 реализуется, но без overload; adaptive к project size; H10 split обрабатывается.
   - Cons: больше UI work (два view вместо одного); UX consistency challenge.

## Decision

**Выбран вариант 3.**

### Технические параметры (предварительные, уточняются в Phase 8 Data Model + Phase 7.5 Feasibility)

- **Default view**: list (hierarchical, foldable).
- **Graph view**: доступен через toggle в top-bar всегда. Не hidden behind settings.
- **Complexity threshold**: graph-switch suggestion появляется при ≥20 требований ИЛИ ≥30% non-tree connections.
- **Single data model**: list и graph работают с той же базой (same requirement nodes, same edges). Edge types — parent-of, depends-on, blocks, relates-to, conflicts-with — все рендерятся в обоих views.
- **Persistence выбора**: последний выбранный view запоминается per-user per-project.

## Rationale

- Решает H1 borderline (50%) — не forcing graph, но не теряя его.
- Решает H10 split — small-project users комфортны в list, graph unlocks at scale.
- Решает H11 inconclusive — adaptive не требует определять один правильный ответ.
- Митигирует F1 premortem scenario (graph-cognitive-overload) через list-first default.
- Создаёт **graduated complexity** — ценность растёт с проектом, замедляет churn.
- Adaptive UI — известный UX pattern (Linear, Notion — tree/board/timeline views over same data).

## Consequences

1. Phase 7.5 Tech Feasibility — benchmark графа обязателен (H1 50% потребует реального prototype проверки), но mas tek критичен не single-rendering — **switching без data reload** — главное техническое требование.

2. Phase 8 Data Model — дизайн должен учитывать **orthogonality data-to-view**: requirement entities + edges существуют независимо от rendering mode. View layer (list / graph) — отдельный concern.

3. Phase 9 Creative Net — обсуждение, как сделать toggle intuitive (keyboard shortcut? persistent tab?). UX details решаются в Creative Net с участием UX-persona.

4. Phase 10 PRD — explicit acceptance criteria для adaptive UI: "User can switch between list and graph view without data loss or re-layout in ≤1 sec on project with 100 requirements".

5. Non-goals (explicit): **НЕ делаем 3D-graph в MVP** (из premortem expected F2). **НЕ делаем VR-requirements** (Crazy 8 идея из creative-toolkit). Только 2D force-directed / hierarchical layouts.

6. Competitor positioning (Phase 5): ищем конкурентов, кто уже делает adaptive. Если кто-то делает — differentiator меняется.

## Related

- H1 50% verdict: `docs/research/phases/04_synthetic_panel/validation_matrix.md`
- H10 split data: same file, H10 section
- Expected premortem F1: `docs/research/phases/06.5_premortem/failure_scenarios.md` (создастся в Phase 6.5)
- tworeqs reference: List Mode / Tinder Mode там были отдельные views. Наш adaptive — объединяет через data-model orthogonality.
