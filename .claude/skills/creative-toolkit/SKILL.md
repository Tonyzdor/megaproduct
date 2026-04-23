---
name: creative-toolkit
description: Use alongside triz-synthesis at Phase 6 to apply multiple creative/inventive techniques (SCAMPER, Inversion, Crazy 8s, Opportunity Solution Tree, Six Thinking Hats) for diverse generation beyond a single method.
---

# Creative Toolkit (Phase 6 companion)

Цель: разнообразить генерацию идей сверх TRIZ. Пользователь явно требовал **все доступные техники** для избежания синтетичности.

Применяется параллельно с `triz-synthesis` на Phase 6, либо на Phase 9 creative-net как pre-generation.

## Техники в наборе

### 1. SCAMPER

Для каждой find-solution области, применить 7 трансформаций:
- **S**ubstitute — что заменить в существующих RM-tools?
- **C**ombine — что объединить (граф + AI-агент + IDE)?
- **A**dapt — что взять из другого домена (ноты Obsidian, scientific DAG, project Gantt)?
- **M**odify/Magnify — что усилить/изменить пропорции?
- **P**ut to another use — для чего ещё использовать requirement graph? (onboarding? roadmap? postmortem?)
- **E**liminate — что убрать? (UI chrome, feature, step)
- **R**earrange/Reverse — что переставить? (порядок шагов onboarding, иерархия vs flat)

Выход: для каждого вопроса — 2–3 идеи.

### 2. Inversion (Assumption Reverse — глубокая версия)

Взять **топ-5 core assumptions** продукта:
- Продукт нужен → что если не нужен? → когда продукт вреднее, чем полезнее?
- Пользователи хотят граф → что если граф их отпугивает?
- Require-first → что если code-first правильнее?
- Browser-based → что если desktop-only?
- SaaS → что если local-only?

Для каждой инверсии — **исследуй**, при каких условиях инверсия истинна, и что это меняет в продукте.

### 3. Crazy 8s (pre-creative-net warmup)

8 идей за 8 минут — мокапы/концепты на лист. Качество не важно, количество критично. Цель — пробить mental block "один правильный ответ".

Для megaProduct:
- Crazy 1: граф — 2D force-directed (classic Obsidian)
- Crazy 2: граф — 3D с Z-осью приоритет
- Crazy 3: timeline-graph (горизонтальная ось — время)
- Crazy 4: radial (центр — ядро проекта, радиальные группы)
- Crazy 5: hyperbolic tree (mind-map style)
- Crazy 6: swim-lanes (по персонам/командам)
- Crazy 7: heat-map с dependency overlay
- Crazy 8: AR-like "walk through" требований

Выход: ranked list ideas с pros/cons.

### 4. Opportunity Solution Tree (Teresa Torres)

```
Outcome (цель бизнеса)
  ├─ Opportunity 1 (боль пользователя)
  │    ├─ Solution 1a (что сделать)
  │    └─ Solution 1b
  └─ Opportunity 2
       ├─ Solution 2a
       └─ Solution 2b
```

Построить 1–2 уровня дерева для топ-3 validated JTBD.

### 5. Six Thinking Hats (Edward de Bono)

Проанализируй топ-3 candidate-решения через 6 "шляп":
- **White** (факты): что известно? что нужно узнать?
- **Red** (эмоции/интуиция): что чувствуют пользователи?
- **Black** (критика): что пойдёт не так?
- **Yellow** (оптимизм): лучший сценарий?
- **Green** (креатив): альтернативы?
- **Blue** (процесс): какие ещё техники применить?

## Выход

Файл в `docs/research/phases/06_triz_synthesis/creative_toolkit_output.md`:

```markdown
# Creative Toolkit Output (Phase 6 companion)

## SCAMPER Results
[table or list]

## Inversion Findings
[key insights per inverted assumption]

## Crazy 8s — Visual/Concept options
[ranked list]

## Opportunity Solution Tree
[tree in markdown]

## Six Thinking Hats analysis
[per-hat findings on top-3 candidates]

## Synthesis — ideas not covered by TRIZ
Список идей, которые **не появились** бы при только-TRIZ подходе. Это value creative-toolkit.
```

## Правила

- **Каждая техника — отдельная секция**. Не смешивать.
- Если техника даёт мало нового для нашего контекста — отметь "low new value", переходи к следующей.
- **Ранжируй** вывод: impact × novelty × feasibility.
- **Anti-pattern**: не перечисляй 40 идей. Лучше 10 сильных с контекстом.

## После завершения

- Append в docs/research/phases/06_triz_synthesis/solution_directions.md — top-5 ideas из creative toolkit (не TRIZ).
- Thought_log: какая техника дала больше всего value (для калибровки будущих фаз).
