# Meta-Plan: 3 Discovery Runs + Consolidation + Pencil Design

> **Создан**: 2026-04-15 ночью по запросу пользователя.
> **Цель**: провести discovery **три раза независимо** для проверки robustness выводов, затем свести результаты, затем спроектировать дизайн в Pencil.
> **Режим**: полный автопилот без пользовательских вводов. Все решения на Phase 7 GATE — my best-judgment, зафиксированы в ADR.

## Зачем 3 runs

Пользователь явно попросил повторить всё 3 раза для robustness. Single discovery-run может дать случайные bias:
- Specific search queries дают specific citations → specific гипотезы.
- Specific personas → specific validation.
- Specific TRIZ contradictions → specific solutions.

Три runs с **разными starting angles** выявят:
- **Robust findings** — появляются во всех 3 runs → high confidence, включать в final PRD.
- **Fragile findings** — только в 1 run → low confidence, flagged для дальнейшей валидации.
- **Orthogonal findings** — разные в разных runs → signal что reality multi-dimensional, обработать как alternatives.

## Стратегия 3-х runs (разные angles)

| Run | Starting framing | Personas bias | Hypothesis seed |
|-----|-----------------|---------------|-----------------|
| **Run 1** (in progress) | Graph-first (per raw_idea.md) | Primary solo vibe-coder + team + founder + AI-builder | H1 graph-first, H4 enforcement |
| **Run 2** | Enforcement-layer first (per H4 80% strong signal) | Bias toward team/enterprise + CI-oriented devs | H-new: "enforcement-first attracts team tier first" |
| **Run 3** | Scope-drift-only (narrow focus, per H2 top-1) | Bias toward freelancers + indie + client-facing | H-new: "freelancer-specific protection is primary job" |

## Files layout для 3 runs

```
megaProduct/
├── docs/research/phases/                    ← Run 1 (existing)
├── docs/research/archive/run2/               ← Run 2 (new)
│   ├── 01_context_clean/
│   ├── 02_desk/
│   ├── 03_hypotheses/
│   ├── 04_synthetic_panel/
│   ├── 05_competitors/
│   ├── 06_triz_synthesis/
│   ├── 06.5_premortem/
│   ├── 07_scope_selection/
│   ├── 07.5_tech_feasibility/
│   ├── 08_data_model/
│   ├── 09_creative_net/
│   └── 10_prd/
├── docs/research/archive/run3/               ← Run 3 (new)
│   └── [same structure]
├── docs/research/archive/consolidation/               ← consolidated findings
│   ├── robust_findings.md
│   ├── fragile_findings.md
│   ├── orthogonal_findings.md
│   ├── final_prd.md
│   └── design_brief.md          ← для Pencil
└── docs/design/               ← pencil file + exports
```

## Phase execution plan

### Stage A: Complete Run 1 (in progress)
- [x] Phase 0-4 done
- [~] Phase 5 Competitors (в background через competitor-analyzer subagent)
- [ ] Phase 6.5 Premortem — **в процессе**
- [ ] Phase 7 GATE — **self-decided** (user asleep): scope = enforcement-layer + hard-cap + adaptive UI for solo vibe-coders + Guest Link для founders (per ADR-003, ADR-004)
- [ ] Phase 7.5 Tech Feasibility — benchmark graph libs + adaptive-UI concept
- [ ] Phase 8 Data Model
- [ ] Phase 9 Creative Net
- [ ] Phase 10 PRD (Run 1)

### Stage B: Run 2 (enforcement-first framing)
- Desk research re-run с **different queries** (emphasis на hooks, CI integration, enforcement)
- Persona re-generation с **team-bias** (более CI-using developers)
- Hypotheses derived from enforcement angle
- Validation matrix
- Competitors re-check with different lens (enforcement-tools ecosystem)
- TRIZ + creative → solutions
- Premortem
- Phase 7 scope self-decision (same methodology)
- Tech feasibility, Data model, Creative net, PRD

### Stage C: Run 3 (scope-drift-only framing)
- Narrow focus — только scope drift pain
- Desk queries — freelance-specific, client-facing
- Personas — bias toward freelancers, ind builders
- Hypotheses — freelancer/client-facing frame
- Остальное как Stage B

### Stage D: Consolidation
- Сравнить 3 PRD по 10 измерениям: primary segment, primary JTBD, top 3 features, non-goals, tech choices, pricing, GTM angle, differentiator, data model, success metrics.
- **Robust** = совпадает в 2/3 или 3/3 runs
- **Fragile** = только в 1 run
- **Orthogonal** = разные but equally valid
- Создать `final_prd.md` на base robust + resolution orthogonal

### Stage E: Pencil Design
- Использовать mcp__pencil__* tools
- Открыть новый Pencil file
- Создать key screens MVP based на final_prd:
  - Home / Requirements list-view
  - Graph-view
  - Scope lock / milestone creation
  - Guest link viewer (read-only)
  - Integration setup (MCP, hooks)
  - Export CLAUDE.md / .cursorrules
- Использовать get_style_guide + get_guidelines для UI consistency
- Snapshot-layout и export для пользователя

## Budget and timeboxing

### Token/time constraints
- User asleep = есть время, но не бесконечное.
- **Hard cap**: Total across all runs ≤ 200 subagent-spawns, ≤ 150 WebFetch, ≤ 80 skill-invokes. If exceeds — stop, produce partial consolidation.
- If any run produces INSUFFICIENT DATA — document as gap in run's PRD, не blockирует next run.

### Parallelisation rules
- Run 2 и Run 3 — **последовательно**, не параллельно (сложность tracking, риск cross-contamination).
- Внутри каждого run — subagents параллельны (desk-researcher + competitor-analyzer в parallel).
- Pencil design — только после consolidation complete.

## Success criteria

Мета-задача complete если:
1. Все 3 runs дали PRD (даже partial с gap notes).
2. Consolidation finding 3+ robust findings + ≥2 orthogonal mapped.
3. Pencil design — ≥5 key screens созданы, exported as images.
4. README.md и CHECKPOINT.md обновлены с финальным статусом всех трёх runs.

## Failure mode handling

- If Run 2 или 3 contradicts Run 1 fundamentally (e.g., H1 rejected in one, validated in other) → create ADR "Conflict between runs" с honest reporting.
- If subagent fails repeatedly → switch strategy, document in thought_log.
- If Pencil mcp tool failed → write design-brief.md в markdown с описанием screens, user может potem вручную в Pencil (не блокер).

## Key non-negotiables (из user instructions + ADR-* уже accepted)

- Autopilot continues without user input. Phase 7 GATE is self-decided per ADR.
- Все решения логируются в ADR + thought_log.
- CHECKPOINT.md обновляется после каждой фазы каждого run.
- User sleeps — максимальный focus на durable deliverables (файлы, не conversation-state).

## Now, continuing

Продолжаю Stage A — Phase 6.5 premortem, потом wait for competitor-analyzer, потом self-GATE Phase 7.
