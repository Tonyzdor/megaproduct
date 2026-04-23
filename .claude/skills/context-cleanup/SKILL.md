---
name: context-cleanup
description: Use at Phase 1 of discovery to transform raw idea dump into a structured problem statement + assumptions list. Input is docs/product/raw_idea.md, output is docs/research/phases/01_context_clean/problem_statement.md and assumptions.md.
---

# Context Cleanup (Phase 1)

Трансформирует хаотичный dump идеи в структурированное проблемное пространство. **Не добавляй интерпретаций** — работай только с тем, что пользователь сказал напрямую.

## Вход

- `docs/product/raw_idea.md` — оригинальный dump от пользователя (immutable)
- `docs/product/definition_of_requirement.md` — наша позиция "что есть требование"
- `docs/research/facts/` — baseline (для контекстного знания, не для интерпретаций)

## Выход

Два файла в `docs/research/phases/01_context_clean/`:

### 1. `problem_statement.md`

```markdown
# Problem Statement

## Проблема (одним предложением)
<1 предложение — что именно болит у пользователей>

## Кто страдает (гипотеза)
<2–3 сегмента, извлечённых напрямую из raw_idea>

## Ключевые слова (для Phase 2 desk-research)
<10–15 терминов, которые будут использоваться в WebSearch>

## Контекст
<1–2 абзаца: почему эта проблема вообще существует — со слов пользователя>

## Целевой результат discovery
<что пользователь ожидает получить на выходе — со слов пользователя>
```

### 2. `assumptions.md`

```markdown
# Assumptions (Phase 1 baseline)

Список **всех** допущений, сделанных в raw_idea. Разделить на:

## Подразумеваемые (implicit)
Те, что пользователь не проговорил, но которые необходимы для работы идеи.
- A1: <допущение> — уровень риска (low/med/high)
- A2: ...

## Явные (explicit)
Те, что пользователь явно сформулировал.
- A5: ...

## Для проверки в следующих фазах
Какие из этих допущений критичны и должны пройти validation:
- A1 → Phase 4 (synthetic panel)
- A3 → Phase 2 (desk research)
- ...
```

## Правила

1. **Verbatim сначала, интерпретация потом**. Прежде чем формулировать problem statement, выдели 5–10 дословных цитат из raw_idea, относящихся к сути проблемы.
2. **Различай "пользователь сказал" и "я понял"**. Если ты интерпретируешь — явно помечай: "(interpretation)".
3. **Не расширяй scope**. Если пользователь не упомянул сегмент — не добавляй его.
4. **Assumptions — это seeds для гипотез**. Хорошие assumptions легко превращаются в testable-гипотезы в Phase 3.
5. **Risk-уровень**: high = если неверно, продукт бесполезен. Med = если неверно, pivot нужен. Low = неудобство.

## После завершения

1. Обновить `CHECKPOINT.md`: `Last completed phase: 01_context_clean`.
2. Append в `logs/thought_log.md` секцию "Phase 1 complete".
3. Если было решение про scope/interpretation → ADR.
4. Автоматический переход к Phase 2 — не ждать пользователя.
