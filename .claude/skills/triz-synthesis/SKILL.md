---
name: triz-synthesis
description: Use at Phase 6 to extract product/technical contradictions from validated hypotheses and apply TRIZ 40 inventive principles + Reversal to generate solution directions.
---

# TRIZ Synthesis (Phase 6)

TRIZ — **Теория Решения Изобретательских Задач**. Методология выявления противоречий и их разрешения через проверенные шаблоны (40 принципов).

## Вход

- `docs/research/phases/04_synthetic_panel/validation_matrix.md` — что validated / rejected
- `docs/research/phases/02_desk/insights.md` — темы боли
- `docs/research/phases/03_hypotheses/hypotheses.md` — первичные гипотезы
- `docs/research/phases/05_competitors/analysis.md` — что делают конкуренты

## Выход

Два файла в `docs/research/phases/06_triz_synthesis/`:

### 1. `contradictions.md`

```markdown
# Contradictions (TRIZ analysis)

## Contradiction C1
**Технический/продуктовый конфликт**:
Если мы делаем X (чтобы улучшить параметр A), то ухудшаем параметр B.

Например: "Если мы показываем полный граф всех требований (прозрачность), UX становится перегруженным (cognitive load)".

**Параметры**:
- Improving parameter: Transparency (Object of control)
- Worsening parameter: Ease of use (Object of operation)

**Source**: из H-N + quote T-M.

## C2: ...
```

Цель: **≥5 противоречий**.

### 2. `solution_directions.md`

```markdown
# Solution Directions (40 Inventive Principles + Reversal)

## For C1 (transparency vs cognitive load)

### Принцип 1: Segmentation
Разбить граф на sub-graphs по user-context / по фазе работы. Показывать только актуальный подграф.

### Принцип 15: Dynamics
Граф анимируется по фокусу (pan/zoom); не static-rendering.

### Принцип 17: Another dimension
Добавить Z-ось (приоритет/вес) — часть требований "дальше" в 3D или через opacity/size.

### Reversal
Обратное: "Показывать только ОДНО требование за раз" — возможно, это достаточно для 80% случаев. Pivot to requirement-focused view?

### Verdict / ranking
- P1 (segmentation) — high value, low risk → candidate для MVP
- P15 (dynamics) — high value, med risk (перфоманс) → v2
- P17 (another dimension) — creative, high risk → скорее всего отбросить
- Reversal (single view) — interesting, requires re-validation Phase 4 in next iteration

## For C2: ...
```

## 40 принципов TRIZ — референс для применения

**Группа I (изменение объекта)**:
1. Segmentation — дробить на части
2. Taking out — отделить вредное от полезного
3. Local quality — неравномерная структура
4. Asymmetry — нарушить симметрию
5. Merging — объединить однородное
6. Universality — многофункциональность
7. Nested — матрёшка
8. Anti-weight — компенсация
9. Preliminary anti-action — предусмотрение
10. Preliminary action — предварительное действие

**Группа II (динамика)**:
11. Beforehand cushioning — беда не беда
12. Equipotentiality — выравнивание
13. Inverse — наоборот
14. Spheroidality — криволинейность
15. Dynamics — динамизация
16. Partial/excessive action — чуть-чуть/с запасом
17. Another dimension — переход в новое измерение
18. Mechanical vibration — периодика
19. Periodic action — цикличность
20. Continuity of useful action — беспрерывность полезного

**Группа III (различные)**:
21. Skipping — проскок
22. Blessing in disguise — перевести вред в пользу
23. Feedback — обратная связь
24. Intermediary — посредник
25. Self-service — самообслуживание
26. Copying — копирование
27. Cheap short-lived — дешёвая недолговечность
28. Mechanics substitution — замена механики
29. Pneumatics/hydraulics — переход на другое состояние
30. Flexible shells — гибкость

**Группа IV (композиция материала)**:
31. Porous material — пористость
32. Color changes — цветовое выделение
33. Homogeneity — однородность
34. Discarding/recovering — отбрось и восстанови
35. Parameter changes — смена параметров
36. Phase transitions — фазовые переходы
37. Thermal expansion — тепловое расширение
38. Strong oxidants — ускорение через усиление
39. Inert atmosphere — инертная среда
40. Composite materials — композиция

## Reversal (отдельная секция)

Для **топ-3 противоречия** — примени Reversal:
- Что если **противоположное** утверждение истинно?
- Что если продукт должен делать **обратное** тому, что мы предполагаем?
- Что если пользователь хочет **не то**, что мы думаем?

Примеры reversal для графа требований:
- "Граф показывает связи" → reversal: "Граф скрывает неважное, показывает только критическое ядро".
- "Пользователь видит всё" → reversal: "Пользователь видит то, что ему нужно СЕЙЧАС по контексту".
- "Требования хранятся" → reversal: "Требования постоянно прорастают/умирают — lifecycle-first подход".

## Правила применения

1. Сначала **выдели чистое противоречие** (C1, C2, ...) — именно конфликт параметров, не просто боль.
2. Для каждого C — перебор 40 принципов + **поиск 3–5 релевантных**. Не все 40 применимы.
3. Для каждого релевантного — **конкретная интерпретация** под наш продукт, не абстракция.
4. **Ранжируй решения**: value (1-5) × risk (1-5) / effort (1-5).
5. Выделяй **candidates for MVP** (high value, low risk, low effort).

## После завершения

- Обновить CHECKPOINT.md: `Last completed phase: 06_triz_synthesis`.
- Thought_log: какие противоречия оказались продуктовыми (не техническими), какие reversals дали неожиданные идеи.
- Candidates for MVP → передача в Phase 9 creative-net как shortlist.
