---
name: synthetic-interview
description: Use at Phase 4.b to run JTBD forces-of-progress interviews with synthetic personas, then validate hypotheses H1..Hn with explicit verdicts (validated/rejected/inconclusive).
---

# Synthetic Interview + Hypothesis Validation (Phase 4.b)

Прогоняем сгенерированные персоны через JTBD forces-of-progress интервью, собираем quotes-like ответы, выносим verdict по каждой гипотезе.

## Вход

- `docs/research/phases/04_synthetic_panel/personas.md` — 15+ персон
- `docs/research/phases/03_hypotheses/hypotheses.md` — H1..Hn с pass/fail criteria
- `docs/research/phases/02_desk/voice_of_customer.md` — реальные паттерны для лексики

## Выход

Два файла в `docs/research/phases/04_synthetic_panel/`:

### 1. `interviews.md`

```markdown
# Synthetic Interviews (Phase 4.b)

## P01 — <имя>
### Forces of Progress (Christensen JTBD)
- **Push** (что выталкивает из текущего решения): "В Notion теряю связи между требованиями, приходится помнить"
- **Pull** (что притягивает к новому): "Если бы видел граф — проще было бы объяснить клиенту"
- **Anxiety** (что тревожит): "А вдруг я ещё один tool introduces — клиент не поймёт"
- **Habit** (что удерживает в старом): "Notion уже настроен, переезд — боль"

### Behaviour responses (из persona testable behaviors)
- Q: "Как ты фиксируешь scope?" → A: "Сейчас — ничто. Google Doc, и всё."
- Q: "Видел бы ты требования в графе — что бы изменилось?" → A: "Да, если бы я мог показать клиенту визуально — это бы решило ..."

### Inferred facts (с references к voice_of_customer.md где есть совпадения)
- Pain T1: confirmed ([cf. Q3 in VoC])
- Pain T2: inconclusive (нет прямого аналога в VoC)

## P02 — ...
```

### 2. `validation_matrix.md`

```markdown
# Hypothesis Validation Matrix (Phase 4.b)

## H1: Graph-first лучше list-first
**Pass criterion**: ≥60% персон подтверждают preference к graph при взгляде на мокап
**Raw data**:
- Подтверждают (pull-сила): 12/20 (60%)
- Отвергают (anxiety/habit): 6/20 (30%)
- Inconclusive: 2/20 (10%)
**Verdict**: ✅ VALIDATED (на грани, но peak реально прошёл)
**Caveats**: 3 из 6 отвергающих — enterprise segment; если не в целевом — 12/17 (71%) среди solo = сильнее.

## H2: Solo vibe-coders — primary сегмент
**Pass criterion**: ...
**Verdict**: ...

...
```

## Методология интервью

Для каждой персоны — **3 секции**:

### Секция 1: Forces of Progress (JTBD Christensen)

Задай 4 вопроса от лица персоны — отвечай "в характере":
- Push: "Что именно тебя не устраивает в том, как ты сейчас управляешь требованиями?"
- Pull: "Если бы появился идеальный инструмент — что ты ожидаешь?"
- Anxiety: "Что тебя останавливает от смены текущего подхода?"
- Habit: "Что в твоём текущем workflow ты не готов менять?"

### Секция 2: Hypothesis-specific behaviors

Возьми **testable behaviors** из persona + вопросы для H1-Hn.

Формат ответа — в характере персоны, с лексикой из voice_of_customer. НЕ отвечай "я думаю, что", отвечай "у меня так-то" (from perspective).

### Секция 3: Cross-reference

Для каждой найденной "боли" — отметь, есть ли совпадение с темой T1-TN в `voice_of_customer.md`. Это reality-check.

## Validation matrix (анти-синтетика)

Для каждой H из `hypotheses.md`:

1. Сколько из N персон подтвердили? (по чёткому критерию)
2. Сколько отвергли? Сколько inconclusive?
3. Применить pass criterion → verdict.
4. **Caveats**: если разброс по сегментам сильный, отметить сегмент-specific verdict.
5. Если verdict conflicts с desk insights (`voice_of_customer`) → фиксировать conflict, не прятать.

## Anti-hallucination check

- Персона отвечает **от своего опыта**, не от усреднённого "users said". Если ответ звучит как summary — переписать.
- Поведения должны быть **specific**: "Я веду requirement.md в корне репо, коммичу вместе с кодом", не "Я веду требования где-то".
- Если у персоны нет реалистичного ответа на вопрос — отметь "no natural answer" и не натягивай.

## Verdict: validated / rejected / inconclusive

- **Validated**: pass criterion met. Продолжаем с этой H.
- **Rejected**: clearly miss criterion. Открыть ADR про impact + возможный pivot.
- **Inconclusive**: между fail/pass порогами. Не decide, либо reframe H для Phase 4 re-run, либо escalate в Phase 7 GATE.

## После завершения

- Обновить CHECKPOINT.md с verdicts для каждой H.
- Thought_log: surprises, conflicts с desk, неожиданно сильные/слабые H.
- ADR для каждого rejected H (особенно если это H1 — пересмотр graph-first парадигмы).
