---
name: premortem
description: Use at Phase 6.5 to imagine the product has failed 6 months post-launch and systematically work backwards to find failure modes. Produces 10+ failure scenarios with mitigations.
---

# Premortem (Phase 6.5)

Gary Klein's premortem: **представь, что продукт уже провалился** через 6 месяцев после запуска — и объясни, почему. Это **обратная** техника к TRIZ (который находит решения): премортем находит способы провалиться.

Цель — вскрыть риски, которые не нашлись на TRIZ и в гипотезах. Выход — 10+ сценариев + митигации.

## Вход

- `docs/research/phases/03_hypotheses/hypotheses.md` — что мы предполагали
- `docs/research/phases/04_synthetic_panel/validation_matrix.md` — что validated
- `docs/research/phases/05_competitors/analysis.md` — кто вокруг
- `docs/research/phases/06_triz_synthesis/solution_directions.md` — что планируем

## Метод

### Шаг 1: Framing

"6 месяцев после запуска MVP. Проект провалился. PMF не достигнут. Пользователей нет, WTP низкая. Почему? Напиши 10+ причин, упорядоченных от наиболее вероятной."

### Шаг 2: Категории провала

Систематически пройтись по категориям:

1. **User-adoption failure**: пользователи не поняли, не попробовали, не остались.
2. **Product-market fit**: решили не ту задачу, не для того сегмента, не в тот момент.
3. **Technical failure**: не потянули графы, медленно, баги.
4. **Competition**: кто-то зарелизил быстрее/лучше/дешевле.
5. **Business model**: WTP переоценили, CAC > LTV, каналы не сработали.
6. **Team/execution**: scope сам разросся, не успели, не донесли.
7. **External**: AI-tooling landscape сдвинулся, MCP умер, регуляторика.
8. **Founder psychology**: потеряли фокус, пивотнули в неправильную сторону, выгорели.

Для **каждой категории** — 1–3 конкретных сценария.

### Шаг 3: Ranking и mitigation

Для каждого сценария:
- **Вероятность** (low/med/high)
- **Impact** (нefixable / recoverable / minor)
- **Early signal** (какой метрика предскажет провал?)
- **Mitigation** (что сделать в PRD/MVP чтобы снизить риск?)

### Шаг 4: MVP implications

Какие сценарии **должны** быть митигированы в MVP (high prob × big impact), какие — accept as risk (low prob или low impact)?

## Выход

Два файла в `docs/research/phases/06.5_premortem/`:

### 1. `failure_scenarios.md`

```markdown
# Premortem — Failure Scenarios

## Scenario F1: Graph-cognitive-overload
**Category**: User-adoption
**Narrative**: Пользователи открыли продукт, увидели граф с 50+ узлами их проекта, закрыли. Graph paradigm оказался сложнее, чем list для 80% solo-devs.
**Probability**: **medium-high** (если H1 validated "на грани")
**Impact**: recoverable — pivot to list-first, graph как optional view
**Early signal**: Activation rate <30% через 7 дней (% пользователей, создавших ≥10 требований)
**Underlying assumption that could be false**: A1 (пользователи готовы к визуализации)

## Scenario F2: ...
```

≥10 сценариев обязательно.

### 2. `mitigations.md`

```markdown
# Mitigations (to inform MVP scope)

## Must-mitigate in MVP (high prob × big impact)
- F1 (cognitive overload) → включить list-view как first-class альтернативу в MVP, даже если граф — central feature.
- F3 (Competitor first) → accelerate release, target soft-launch в 2 месяца, не 4.
- ...

## Accept as risk (low prob or low impact)
- F8 (regulatory) → monitoring, no preemptive action.

## Monitor (med prob)
- F5 (WTP low) → MVP должен иметь free tier + clear upgrade path; собираем WTP data с первых 100 users.

## Implications for Phase 7 (Scope)
- [list of must-have scope adjustments driven by mitigations]
- [list of non-goals driven by mitigations — e.g., "не делать 3D-graph в MVP, это F2 mitigation"]
```

## Критичные категории для megaProduct (по-специфичные)

Обязательно покрыть:
1. **H1 rejected в production** — graph-first не зашёл, пришлось pivot на list.
2. **No direct competitor today, competitor tomorrow** — кто может зарелизить graph-RM быстрее?
3. **AI-tooling pivot** — если Claude Code / Cursor сами внедрят RM-функции.
4. **MCP ecosystem not taking off** — если MCP окажется niche, наша integration-story теряет силу.
5. **Solo vibe-coder segment — слишком узкий** — TAM оказался меньше, чем думали.

## После завершения

- Обновить CHECKPOINT.md.
- Thought_log: какие сценарии были most surprising, какие — "и так было очевидно, но не артикулировали".
- ADR если premortem выявил необходимость пивота (например, H1 кажется too risky — пересмотр парадигмы ДО Phase 7).
