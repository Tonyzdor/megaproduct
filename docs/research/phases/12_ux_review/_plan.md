# Phase 12 — UX Review + PMF Check

> **ADR**: `docs/adr/ADR-007-ux-pmf-research.md`
> **Started**: 2026-04-17
> **Mode**: Full autopilot with single gate at 12.2

## Goals

1. Synthetic UX evaluation всех экранов продукта через 20 personas Round 1.
2. Independent market scan (50+ competitors) — повторная категоризация.
3. PMF verdict (Sean Ellis + NPS proxy) — go/no-go для launch.
4. Ranked iteration plan перед внешним launch.

## Sub-phases

### 12.0 Stimulus production

**Output**: `stimulus/screenshots/` + `stimulus/alternatives/`

- 7 экранов as-is через Playwright:
  - `landing.png` — Landing (unauth state)
  - `projects.png` — список проектов
  - `project_detail_list.png` — ProjectDetail, list view
  - `project_detail_graph.png` — ProjectDetail, graph view
  - `requirement_detail.png` — раскрытое требование
  - `milestone_lock_kebab.png` — chip + открытое kebab-menu
  - `shared_project.png` — guest-view
- HTML-мокапы альтернатив (по 2-3 на экран):
  - ProjectDetail: `alt_projectdetail_A_dense_table.html`, `alt_projectdetail_B_kanban.html`, `alt_projectdetail_C_graph_primary.html`
  - GraphView: `alt_graphview_A_hierarchical.html`, `alt_graphview_B_swimlane.html`

### 12.1 Competitor landscape (in background)

**Output**: `competitors/full_list.md`, `competitors/shortlist.md`, `competitors/concept_cards/*.md`

Delegated to `competitor-analyzer` subagent. Scope — расширение baseline + Phase 5 до 50+, пересборка категоризации с нуля, глубокий drill-down по shortlist (8-12), neutral concept cards.

### 12.2 GATE — approve for interview

**Touch user**: показать stimulus pack + competitor shortlist + interview guide.
User decision: approve / adjust competitors / tweak alternatives / tweak interview.

### 12.3 Synthetic interviews

**Output**: `interviews/persona_XX.md` × 20

Structure per persona (~25 questions):
- **Part 1 — 5-second impression** (3 open): first reaction on Landing, on ProjectDetail, on GraphView.
- **Part 2 — Task walkthrough** (3 task-based think-aloud): create requirement; find blocked; share with stakeholder.
- **Part 3 — Deep open-ended** (9 open): что непонятно; чего не хватает; в каких моментах боишься ошибиться; что удивляет; сравнение с текущим способом работы; как бы назвали продукт; кому бы рекомендовали; чего ждёшь от product следующие 6 мес; если бы платить — сколько.
- **Part 4 — Likert/MC** (5 structured):
  1. Sean Ellis proxy: "How would you feel if you could no longer use this tool?" (Very disappointed / Somewhat / Not / Wouldn't use)
  2. NPS: "Would you recommend to a colleague?" (0–10)
  3. "Which view you'd use most?" (List / Graph / Both equally / Neither)
  4. "Biggest friction right now?" (MCQ based on themes)
  5. "Which alternative layout preferred?" (A/B/C + "current is fine")
- **Part 5 — Competitors** (5 open): neutral concept cards → "how is this different from X", "would you use X instead", "what does X do better", "what does our product do better", "which wins overall".

### 12.4 Synthesis

**Output**: `synthesis/themes.md`, `synthesis/hypotheses.md`, `synthesis/pmf_verdict.md`

- Тематический кластеринг open-ended answers (minimum 5 themes).
- Pattern-matching с Round 1 verbatim quotes — "что изменилось".
- Ranked hypothesis set (minimum 5 новых).
- PMF verdict: Sean Ellis %, NPS score, qualitative sentiment.

### 12.5 Market deep-dive

**Output**: `market_deep_dive/<hypothesis-slug>.md` — по файлу на гипотезу

- Для каждой новой гипотезы из 12.4 — целевой WebSearch + WebFetch evidence.
- Может engage desk-researcher или social-anthropologist subagent для deep dive.

### 12.6 Iteration plan

**Output**: `iteration_plan.md` + ADR (ADR-008 или выше)

- Rank list фиксов/фич по (impact × effort).
- Clear launch-vs-iterate decision.
- New discovery needs (что нужно проверить с настоящими пользователями перед launch).

## Checkpoint discipline

После каждой sub-phase:
- Update `CHECKPOINT.md` (Last completed sub-phase + next).
- Append 5-10 lines to `logs/thought_log.md`.
- If non-trivial decision — new ADR.

## Abort conditions

- **12.0**: если dev-server не стартует — hard-fail (blocking).
- **12.1**: если competitor-analyzer вернулся с <30 игроками — re-run.
- **12.3**: если SH Ellis < 10% на первых 5 personas — aborting и эскалация user.
- **12.4**: если PMF no-fit (<20%) — iteration_plan должен включать pivot section.
