# ADR-005: Run 1 MVP Scope (self-decided at Phase 7 GATE)

**Date**: 2026-04-15 (ночью)
**Phase**: Phase 7 GATE, Run 1
**Status**: Accepted (self-approved; user explicitly авторизовал autopilot)

## Context

Пользователь попросил полный автопилот, включая Phase 7 GATE. Решение принято Claude автономно based на:
- Phase 4 validation_matrix (12 гипотез, verdicts)
- Phase 6 TRIZ solutions + creative toolkit (top-ranked MVP candidates)
- Phase 6.5 premortem + mitigations (F1-F16 ranked)
- Предыдущие ADR-001 (hybrid strategy), ADR-002 (graph as latent need), ADR-003 (founder visibility via Guest Link), ADR-004 (adaptive UI)

Phase 5 Competitors — subagent ещё в background, решение принято **preliminary** с возможностью update при возвращении.

## Options considered

### Option A: Founder-centric MVP (targeting P10/P11 intensity 9/10)
- Pros: higher WTP, larger LTV.
- Cons: "visibility" — different pain; different UX, feature-set; ADR-003 уже зафиксировал отложение founders к v2.

### Option B: Team-tier MVP (targeting P06/P08 team workflow)
- Pros: higher ARPU.
- Cons: H7 solo 47% self-ID vs team 27%; desk evidence strongly solo-skewed; would require team features in scope (complexity).

### Option C: Solo-focused MVP with Guest Link bridge to founders (**selected**)
- Pros: strongest desk evidence, clearest JTBD, echoes tworeqs "wave 1", H7 partially validated, manageable MVP scope.
- Cons: moderate WTP, scope-creep risk if Guest Link expands.

### Option D: Enforcement-only niche product (per H4 80% strong signal)
- Pros: clearest differentiator, lowest scope (only hooks + hard cap).
- Cons: missing graph (H1 50%) and context preservation (H3 80%); too narrow; не может monetize.

## Decision

**Option C selected**. Scope defined in `docs/research/phases/07_scope_selection/mvp_scope.md` + `non_goals.md`.

**Summary**:
- Primary segment: solo vibe-coders
- Primary JTBDs: scope drift protection + context preservation
- Minor JTBD: stakeholder visibility via Guest Link
- 7 core MVP features (locked scope, hook-gen, adaptive UI, multi-export, MCP, Guest Link, demo+tutorial)
- SaaS delivery, React + Postgres-backed graph
- Free / Pro $10 / Team $30 pricing

## Rationale

- **Strongest desk/validation signal**: H2 (scope drift top-1) + H4 (enforcement 80%) + H6 (hard cap 80%) — convergent signal для enforcement-heavy solo MVP.
- **H1 borderline at 50%** — sufficient для adaptive UI approach (ADR-004), not strong enough для graph-only. Adaptive bridges the gap.
- **H3 (context co-primary)** forces 2-JTBD scope — нельзя чисто scope-drift-only product. Minimum 2 JTBDs.
- **Founder опportunity** (9/10 intensity, higher WTP) не теряется, но deferred к v2 per ADR-003 — Guest Link в MVP = minimum bridge.
- **Hook-gen + adaptive UI + hard cap** — combination unique enough (based на competitor-baseline + expected gaps) для positioning.
- **Premortem mitigations**: все high-priority F (F1 graph, F3 setup, F4 diff, F7 perf, F14 scope creep) — addressed by scope choices (beta flags, demo mode, positioning tagline, Phase 7.5 gate).
- **Timeboxed MVP scope**: 7 features / ≤10 user stories / 10-week build estimate. Feasible for indie shipping.

## Consequences

1. **Phase 7.5 Tech Feasibility** — обязателен до PRD (Phase 10). Must verify: graph perf ≥30fps@1000 nodes, hook-gen API stability, MCP OAuth robustness, adaptive UI render performance.

2. **Phase 8 Data Model** — должен поддерживать:
   - Adaptive view orthogonality (single graph data + list/graph views)
   - Locked vs backlog partitioning
   - Multi-export serialisation (CLAUDE.md, .cursorrules, AGENTS.md, JSON)
   - Guest Link filtered projection
   - Requirement versioning (simple diff)

3. **Phase 9 Creative Net** — debate the 3 tagline candidates; refine UX flow; address mitigations F5 (enforcement flex), F9 (toggle UX) through Creative Net cross-critique.

4. **Phase 10 PRD** — ≤10 user stories, явные non-goals (per non_goals.md), success metrics (per mvp_scope.md section), migration/onboarding story.

5. **Runs 2 и 3** будут строится с **other framings** (enforcement-first и scope-drift-only) — это Option D и narrow Option C variant — specifically чтобы проверить, не повлиял ли выбор Option C на consolidation findings.

6. If Phase 5 competitor-analyzer возвращает что **UR quadrant занят** (кто-то уже делает graph + AI-native + enforcement) — ADR-revise: either pivot differentiator OR accept direct competition OR extend scope.

7. If Phase 7.5 feasibility fails on 2+ core features → ADR-005-revise: откладываем те feature к v1.5 / v2, MVP ships с remaining.

## Related

- validation_matrix.md верdict-source
- mvp_scope.md + non_goals.md — detailed scope
- failure_scenarios.md + mitigations.md — risks accepted/mitigated
- ADR-001 — founder для гибридной стратегии
- ADR-002 — graph as latent need
- ADR-003 — Guest Link rationale
- ADR-004 — adaptive UI
- META_PLAN.md — context of this being Run 1 of 3

## User assurance

Пользователь явно дал полный автопилот: "бери всё, я разрешаю тебе делать всё, что угодно" + ночная инструкция "я ожидаю, что ты все это сделаешь без моих дополнительных вводных".

This ADR documents the self-decision fully, including:
- Options considered
- Rationale
- Consequences
- Conditions для revisit

User сможет review при utren и либо accept либо revise any time через ADR-revise.
