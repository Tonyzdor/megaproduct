# ADR-007: Phase 12 — Synthetic UX Research + PMF Check Before Launch

**Date**: 2026-04-17
**Phase**: Post-refactor, pre-launch iteration
**Status**: Accepted

## Context

После refactor-complete (ADR-006) продукт технически готов к dogfood/external launch. Но: реальной валидации UX не было. Round 1 discovery (Phase 1–10) валидировал *проблему* через desk research (42 verbatim quotes) и hypothesis panel на 20 synthetic personas. На UI-реализацию персоны тогда не смотрели — её не существовало.

User перед новым witness-тестом реальных юзеров хочет пройти synthetic UX review:
1. Проверить, попадаем ли мы в **product-market fit** (синтетически, с Sean Ellis + NPS proxy).
2. Найти UX-friction до того, как об неё споткнутся настоящие пользователи.
3. Получить независимый фидбэк по конкурентам — те ли мы враги выбрали.

User directive (дословно): «Я хочу проверить, попадаем ли мы в product market fit. То есть перед запуском понять то ли мы сделали или не то, если не то — то скорректировать».

Вторая важная установка: **прошлый competitor research был недостаточным**. Round 1 Phase 5 смотрел на рынок через призму наших гипотез. Теперь нужно независимое широкое сканирование: кто конкуренты, чем отличаются, как их воспринимают пользователи.

## Options Considered

### Option A — Real user testing

5–10 настоящих пользователей через usertesting.com / maze / personal network.

- Pros: настоящие реакции, не синтетические.
- Cons: дорого ($200–500); долго (1–2 недели рекрутинг + интервью); сейчас у нас нет лид-списка; ещё не было внешнего launch → нет audience.

### Option B — Synthetic UX review (selected)

20 personas из `docs/research/phases/04_synthetic_panel/` смотрят скриншоты + альтернативы + concept cards конкурентов. Глубокое интервью по ~25 вопросов каждый.

- Pros: быстро (часы, не недели); consistency со Round 1 — сравнение "что говорили тогда vs что видят сейчас"; бесплатно; охватывает разнообразие (20 personas × разные сегменты).
- Cons: synthetic, не настоящие реакции; но для UX-friction detection и PMF proxy-check это достаточный сигнал; user подтвердил приемлемость.

### Option C — Hybrid: synthetic first, then real users on high-signal items

- Pros: filtering.
- Cons: лишняя фаза для данного момента; настоящие пользователи будут в следующей итерации после launch.

## Decision

**Option B** — synthetic UX research + PMF check.

### Structure

**Phase 12 — UX Review + PMF Check** (directory: `docs/research/phases/12_ux_review/`)

```
12.0  Stimulus production — скриншоты as-is (7 экранов) + 2-3 альтернативы для ProjectDetail и GraphView (HTML-мокапы)
12.1  Competitor landscape (широкое, ~50+ игроков) → shortlist 8-12 → neutral concept cards
12.2  [GATE] Показать user: stimulus + competitor shortlist + interview guide → approve
12.3  Synthetic interviews — 20 personas × ~25 вопросов (15 open + 5 Likert/MC + 5 про конкурентов)
12.4  Synthesis — тематический анализ, hypothesis set, PMF verdict (Sean Ellis proxy + NPS proxy)
12.5  Market deep-dive по свежим гипотезам из интервью
12.6  Iteration plan + ADR-008 (или более)
```

### Methodology

- **Stimulus**: 7 экранов as-is через Playwright screenshots. Альтернативы — 2-3 HTML-мокапа для `ProjectDetail` (list vs graph-primary vs kanban) и `GraphView` (force-directed vs hierarchical vs swimlane). Альтернативы применяют TRIZ / inversion / SCAMPER для разнообразия, не произвольные вкусы.
- **Interview technique**: гибрид — 3 task-based think-aloud (создай требование, найди заблокированное, поделись с стейкхолдером) + открытый фидбэк по каждому экрану + 5 Likert (1-5) + 5 multiple-choice + 5 open про концепты конкурентов.
- **PMF proxy**: Sean Ellis «how disappointed would you be if this disappeared» + NPS «would you recommend to a colleague» — для всех 20 personas.
- **Competitor cards**: 1 абзац на каждого, нейтрально, без UI (user prompt: «интерфейсы наверное не нужно показывать, скорее рассказать концептуально»).

### Success criteria

- Phase 12.3 даёт ≥ 400 data points (20 × ~25 answers).
- Minimum 10 distinct user-reported friction issues (не повторы).
- Minimum 5 новых гипотез (не пересекающихся с Round 1).
- PMF verdict: Sean Ellis ≥ 40% "very disappointed" = fit; 20-40% = borderline; <20% = no-fit. NPS ≥ 30 = positive.
- Phase 12.5 адресует все 5+ новых гипотез с evidence.
- Phase 12.6 даёт rankированный backlog и clear launch-vs-iterate decision.

## Rationale

1. **Synthetic despite user saying "artificial, конечно"**: user явно acceptирует synthetic для этой фазы; real users — в следующей итерации.
2. **Competitor research first**: user специально подчеркнул, что без хорошего competitor brief вопросы про конкурентов в интервью будут мусором. Phase 12.1 предшествует 12.3.
3. **Gate 12.2**: user согласился — это единственный touch, чтобы он мог скорректировать shortlist. Дешёвая страховка против большой ошибки.
4. **25 вопросов на персону** (user-requested): больше, чем типичные 10-15, но user явно сказал «часть очень детально, очень глубоко… часть можно с вариантами ответов». 20 open-ended + 5 structured.
5. **Все экраны работы с требованиями** (user-scoped): auth/settings пропускаем.
6. **Альтернативы только для ProjectDetail и GraphView**: это screens самого большого UX-риска (graph-first = H1 central hypothesis). Остальные — только as-is.

## Consequences

1. **New directory**: `docs/research/phases/12_ux_review/` со subdirs: stimulus/screenshots, stimulus/alternatives, competitors/concept_cards, interviews, synthesis, market_deep_dive.
2. **Playwright screenshots**: автоматизированы, повторяемы.
3. **HTML mockups**: статические, не интерактивные, no React dependency — чистое самостоятельное .html per alternative.
4. **Persona interviews**: formatted as `persona_01_name.md` и т.п., 1 файл = 1 intervenant.
5. **Time budget**: ~12-18 часов автономной работы (user: «не в один заход»).
6. **Checkpoint-ы**: после 12.1, 12.3, 12.4 — CHECKPOINT.md обновление.
7. **Abort condition**: если PMF verdict = no-fit (Sean Ellis < 20%), iteration plan включает **pivot** section, не просто UX-polish.

## Related

- `docs/research/phases/04_synthetic_panel/` — Round 1 personas (20), которых используем повторно.
- `docs/research/facts/competitors_baseline.md` — март 2026 baseline (readonly).
- `docs/research/phases/05_competitors/analysis.md` — апрель 2026 Phase 5 analysis (25 игроков).
- `REFACTOR_SUMMARY.md` — текущий UI-state.
- `docs/operations/post-refactor-audit.md` — internal audit, дополнение к внешней валидации.
- ADR-002 — graph-first as latent need (центральная гипотеза для PMF re-check).

## User Assurance

User явно authorized full autonomy: «А давай сразу начинать все. Я согласен со всеми твоими вводными, с твоими правками… Делай просто по максимуму качественно».

Gate 12.2 — единственный touch. Остальное автопилот.
