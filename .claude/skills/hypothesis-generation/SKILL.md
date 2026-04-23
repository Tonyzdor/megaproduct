---
name: hypothesis-generation
description: Use at Phase 3 of discovery to generate testable hypotheses from Phase 1 assumptions and Phase 2 desk insights. Applies Five Whys, Fishbone (Ishikawa), Assumption Reverse to surface root causes and testable predictions.
---

# Hypothesis Generation (Phase 3)

Превращаем assumptions из Phase 1 и insights из Phase 2 в **testable-гипотезы**. Каждая гипотеза:
- формулируется как predicate ("X верно для Y%"),
- имеет метод проверки (in which phase, by which method),
- имеет pass/fail criterion (чёткий порог).

## Вход

- `docs/research/phases/01_context_clean/assumptions.md` — список допущений
- `docs/research/phases/02_desk/insights.md` + `voice_of_customer.md` — темы боли, реальные паттерны

## Выход

`docs/research/phases/03_hypotheses/hypotheses.md`:

```markdown
# Hypotheses (Phase 3)

## H1: <краткая формулировка predicate>
**Источник**: A1, A2 (assumptions.md) + T2 (insights.md theme)
**Риск если неверна**: <что провалится в продукте>
**Метод проверки**: Phase 4 synthetic interview (N=20)
**Pass criterion**: ≥60% персон подтверждают/демонстрируют поведение X
**Fail criterion**: ≤30% — reject; 30–60% — inconclusive (требует reframe)

## H2: ...
```

## Техники (применять все три)

### 1. Five Whys (для каждой топовой боли из insights)

Возьми top-3 боли из `voice_of_customer.md`. Для каждой:

- Почему это болит? → ответ 1
- Почему [ответ 1] происходит? → ответ 2
- ... до 5 уровней глубины.

Финальный why = кандидат в **root-cause гипотезу**.

Пример: "Scope creep" → "Клиенты меняют требования" → "Нет зафиксированного baseline" → "Нет инструмента для фиксации scope, который клиент видит" → "Существующие инструменты не rendered для non-tech" → **H: "Visibility scope для non-tech stakeholder — ключевой фактор снижения scope creep"**.

### 2. Fishbone (Ishikawa) — причины боли

Для top-1 боли построй fishbone с 5 ветвями:
- People (кто провоцирует боль)
- Process (какие процессы порождают)
- Tools (какие инструменты усугубляют)
- Environment (какой контекст делает боль острее)
- Information (какая информация отсутствует/искажена)

На каждой ветви — 2–3 причины. Каждая причина — кандидат в **гипотезу проявления боли**.

### 3. Assumption Reverse

Для каждого high-risk assumption из `assumptions.md`:
- Сформулируй противоположное утверждение.
- Спроси: что если правда **обратное**?
- Если обратное — реалистично, значит assumption неявно даёт false-positive. Записать как **hypothesis-to-test**.

Пример: A2 = "граф лучше дерева". Reverse: "дерево/список достаточны". Если desk-данные показывают, что никто не жалуется на list-UX → H: "Graph-first не даёт measurable UX-advantage над list для проектов <50 требований".

## Минимум гипотез

- ≥1 H про primary UI-парадигму (H1: graph-first vs list-first)
- ≥1 H про жизнеспособность сегмента (H2: solo vibe-coder — primary)
- ≥1 H про jobs-to-be-done приоритет (H3: какая из 4 болей tworeqs top)
- ≥1 H про WTP (H4: WTP ≥ 300 RUB/мес для solo)
- ≥1 H про интеграции (H5: MCP-интеграция — must-have, а не nice-to-have)
- ≥1 H про структуру требований (H6: non-tree зависимости ≥30%)
- ≥1 H из Reverse любого A8-A15

Итого: **6–10 гипотез**. Меньше = неполное покрытие, больше = размазано.

## Pass/Fail criteria — обязательно

Каждая гипотеза должна иметь **numeric threshold**. Не "большинство", а "≥60%". Не "пользователи подтверждают", а "≥12 из 20 демонстрируют X в интервью".

Без numeric criterion — гипотеза не testable, переформулировать.

## После завершения

1. Обновить `CHECKPOINT.md`: `Last completed phase: 03_hypotheses`, `Active hypotheses: H1, H2, ..., Hn`.
2. Append в `thought_log.md`: какие гипотезы показались неожиданными, какие assumptions отброшены как trivially-true, что осталось непокрытым.
3. ADR — если отброшен какой-то H из tworeqs-наследия или переформулирована фундаментальная assumption.
