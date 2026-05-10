# megaProduct — Requirement Graph

## Что это

Проект discovery и MVP для сервиса хранения и визуализации требований. Основная гипотеза H1: **graph-first интерфейс** (как Obsidian) лучше классического list-first для управления требованиями в AI-development.

**H1 — это гипотеза, не данность.** Проверяется в Phase 4 (Synthetic Panel). Если rejected — парадигма UI пересматривается с открытием ADR.

## Стратегия

Гибрид с существующим `_Products/tworeqs/` (Requirement OS концепт):
- **Факты** (market, competitors, open-data) — перенесены в `docs/research/facts/`, readonly baseline.
- **Выводы** (problems, personas, JTBD) — делаем заново через 11-фазный discovery.
- См. `docs/adr/ADR-001-hybrid-strategy.md` для обоснования.

## Структура проекта

```
megaProduct/
├── apps/                      # код приложений
│   ├── api/                   # Fastify 5 + Prisma 6 + Zod
│   └── web/                   # React 19 + Vite + Tailwind 4 + cytoscape
├── packages/
│   └── shared/                # Zod схемы, status+edge enums (single source of truth)
├── docs/
│   ├── product/               # raw_idea.md, definition_of_requirement.md (readonly)
│   ├── research/
│   │   ├── facts/             # market_size, competitors baseline (readonly)
│   │   ├── phases/            # артефакты фаз discovery (01..12_ux_review)
│   │   └── archive/           # старые прогоны (run2, run3, consolidation)
│   ├── adr/                   # ADR-NNN — architecture / product decisions
│   ├── rfcs/                  # технические RFC до имплементации
│   ├── specs/                 # продуктовые specs (product + business only)
│   ├── plans/                 # implementation plans (tech detail, step-by-step)
│   ├── design/                # визуальные артефакты (pencil mockups, wireframes)
│   └── operations/            # операционные summary (FINAL, META, REFACTOR)
├── logs/
│   └── thought_log.md         # running narrative, хронологический
├── .claude/
│   ├── skills/                # процессные skills (см. ниже)
│   └── agents/                # специализированные subagent-ы
├── CLAUDE.md                  # этот файл (project rules)
├── CHECKPOINT.md              # текущее состояние автопилота
└── README.md                  # вход для нового разработчика
```

## Источники (порядок чтения при старте сессии)

1. `CHECKPOINT.md` — текущее состояние автопилота (ОБЯЗАТЕЛЬНО первым)
2. `docs/adr/ADR-*.md` — последние 3 решения
3. `logs/thought_log.md` — последние 30 строк (мышление, не решения)
4. `docs/product/raw_idea.md` — immutable оригинал замысла
5. `docs/product/definition_of_requirement.md` — что считаем требованием
6. `docs/research/facts/` — readonly baseline из tworeqs
7. `docs/research/phases/` — артефакты текущих/завершённых фаз
8. `docs/design/` — визуальные мокапы и референсы

## Skills (`.claude/skills/`)

### Process / execution (active)
- **`context-hydrate`** — старт сессии: CHECKPOINT + 3 ADR + thought_log → 1-экран summary
- **`project-health-check`** — "где мы": git/tests/thought_log snapshot
- **`product-intake`** — триаж новой идеи: brainstorm → spec → plan
- **`dev-workflow`** — TDD loop для имплементации specs (pnpm/vitest/tsc)
- **`sprint-execution`** — active sprint watcher (iteration_plan + risk_register + kill-switches)
- **`pre-commit-verify`** — gate перед `git commit`, lint + scoped tests + UI-verify reminder
- **`docs-maintenance`** — CHECKPOINT/thought_log/ADR format enforcement

### Misc
- `decision-logging` — ADR helper

### Archived (`.claude/skills-archive/`)
Discovery skills для закрытых фаз 1, 3, 4, 6, 6.5, 8, 9: `context-cleanup`, `hypothesis-generation`, `persona-generator`, `synthetic-interview`, `triz-synthesis`, `creative-toolkit`, `premortem`, `data-model-design`, `creative-net`. Восстановить в loader: `git mv .claude/skills-archive/<name> .claude/skills/<name>` при новой discovery-итерации.

## Agents (`.claude/agents/`)

### Review agents (новые, 2026-04)
- **`api-reviewer`** — Fastify 5 + Zod + Prisma 6 code review (`apps/api/**`)
- **`web-reviewer`** — React 19 + tanstack-query + a11y code review (`apps/web/**`)

### Research agents (существующие)
- `desk-researcher` (Phase 2) · `social-anthropologist` (Phase 2/4 deep-dive) · `competitor-analyzer` (Phase 5) · `tech-feasibility-checker` (Phase 7.5)

## Workflow (автопилот — главный Claude = orchestrator)

1. **Старт сессии**: прочитать CHECKPOINT.md → последние 3 ADR → последние 30 строк thought_log.md. (Skill `context-hydrate` автоматизирует.)
2. **Перед фазой N**: убедиться, что артефакт фазы N-1 существует, заполнен, не пуст. Иначе re-run N-1.
3. **Запуск фазы N**: либо skill (для творческих техник — TRIZ, JTBD, персоны), либо Agent tool с subagent (для длинных исследований — desk-research, competitor-analysis).
4. **После фазы**:
   - Обновить CHECKPOINT.md (новая `Last completed phase`, обновлённый `Next phase`).
   - Если было non-trivial решение → создать `docs/adr/ADR-NNN.md`.
   - Append 5–10 строк в `logs/thought_log.md`: что решили, почему, что удивило, что неясно.
5. **Переход N → N+1**: автоматически, кроме gate-фаз.

## Sprint execution (после Phase 12)

Когда продукт вышел в MVP и идут Sprint A/B/C:

1. **Утро**: skill `sprint-execution` → daily standup (что вчера / что сегодня / риски)
2. **Имплементация**: skill `dev-workflow` → TDD loop на активный spec
3. **Перед commit**: skill `pre-commit-verify` → lint + scoped tests + UI-verify reminder
4. **Code review**: agent `api-reviewer` или `web-reviewer` перед merge
5. **После дня**: update CHECKPOINT + thought_log entry

Sprint specs живут в `docs/research/phases/12_ux_review/sprint_a_specs/` (исторически, поскольку они — outcome Phase 12.7). Новые independent specs → `docs/specs/`.

## Sprint Day Cadence

| Триггер | Действие | Skill / Tool |
|---|---|---|
| Старт сессии | Hydrate state | `context-hydrate` |
| Утро Sprint Day | Standup (вчера / сегодня / риски) | `sprint-execution` |
| Перед Edit/Write на task | Прочитать spec | n/a |
| Имплементация | TDD loop | `dev-workflow` |
| Перед commit | lint + scoped tests + UI verify | `pre-commit-verify` |
| Перед merge | Code review | `api-reviewer` / `web-reviewer` |
| Конец дня | CHECKPOINT + thought_log | `docs-maintenance` |

**Hard rule (UI tasks T3/T8/T11/T12)**: claim "task done" возможен только после Playwright verification на dogfood-данных — screenshot или ссылка на trace в commit message. См. ADR-010 §E / R-19.

## Гейты (обязательные остановки)

| Gate | Условие | Действие |
|------|---------|----------|
| Phase 2 → 3 | Anti-hallucination check | 0 цитат без URL или не verbatim → re-run Phase 2 |
| Phase 7 → 7.5 | Выбор scope | **Ждать пользователя** (AskUserQuestion): 1 сегмент + 1–3 джобы |
| Phase 9 → 10 | Self-critique PRD | orchestrator проверяет: нет фич сверх scope, есть non-goals + success metrics + migration story |
| Sprint A Day 3 | T3 + T8 + A.9 ship | non-negotiable per ADR-010 §E; else trigger R-19 escalation |
| Sprint A exit | Aria regression в dogfood | → ADR-012 draft, escalate |
| Sprint Day claim done | UI verification recorded? | else → re-run `dev-workflow` + `pre-commit-verify` |

## 11 фаз discovery (обзор)

| # | Фаза | Где |
|---|------|-----|
| 1 | Context Clean | `docs/research/phases/01_context_clean/` |
| 2 | Desk Research | `docs/research/phases/02_desk/` |
| 3 | Hypotheses | `docs/research/phases/03_hypotheses/` |
| 4 | Synthetic Panel | `docs/research/phases/04_synthetic_panel/` |
| 5 | Competitors | `docs/research/phases/05_competitors/` |
| 6 | TRIZ Synthesis | `docs/research/phases/06_triz_synthesis/` |
| 6.5 | Premortem | `docs/research/phases/06.5_premortem/` |
| 7 | **Scope Selection** ⚠ GATE | `docs/research/phases/07_scope_selection/` |
| 7.5 | Tech Feasibility | `docs/research/phases/07.5_tech_feasibility/` |
| 8 | Data Model | `docs/research/phases/08_data_model/` |
| 9 | Creative Net | `docs/research/phases/09_creative_net/` |
| 10 | PRD | `docs/research/phases/10_prd/` |
| 12 | UX Review + Sprint A/B/C | `docs/research/phases/12_ux_review/` |

Детали каждой фазы — в `/Users/tonyzdor/.claude/plans/reactive-wandering-sun.md`.

## Правила

- **Язык**: общение — русский; код, термины, идентификаторы, spec — английский.
- **Без спекуляций**: не добавлять features/идеи, не описанные в scope текущей фазы.
- **Компактность**: 5 строк лучше 50. Длинные артефакты — красный флаг.
- **Readonly**: `docs/research/facts/`, `docs/product/raw_idea.md`. `tworeqs/` и `product researcher/` — readonly вне этого проекта.
- **Противоречия с `docs/research/facts/`**: выносить в `docs/research/phases/02_desk/` с пометкой "supersedes docs/research/facts/X".
- **Non-trivial решение → ADR**. Сомневаешься — пиши ADR.
- **Hard rule anti-hallucination**: цитата в `voice_of_customer.md` без URL или не verbatim — выбрасывается.
- **Spec vs Plan**: `docs/specs/` = продукт + бизнес (без технических деталей). Архитектура — в `docs/plans/` или `docs/adr/`.

## Критические файлы для справки

- План discovery: `/Users/tonyzdor/.claude/plans/reactive-wandering-sun.md`
- Источник фактов: `/Users/tonyzdor/_Products/tworeqs/market.md`
- Anti-reference: `/Users/tonyzdor/_Products/tworeqs/prd.md`
- Методология агентов: `/Users/tonyzdor/_Products/product researcher/productstart.md`
- Hooks proposal: `docs/claude-code-hooks-proposal.md` (требует ручной активации)

## Tech stack (2026-04)

- **Runtime**: TypeScript 5.7, Node 20, pnpm 9.15
- **API**: Fastify 5 · Prisma 6 · Zod · Vitest 2 · SQLite (dogfood) / Postgres (prod)
- **Web**: React 19 · Vite · Tailwind 4 · @tanstack/react-query 5 · cytoscape · zustand · Vitest 2
- **Lint**: `tsc --noEmit` only (no ESLint/Prettier — см. ADR если будут добавлены)

## Что НЕ делаем

- Продуктовый код — до approve PRD. (Исключение: throwaway research-код в Phase 7.5.)
- Создание всех skills заранее — только нужные текущей фазе.
- Валидация graph-first как данности — только через H1.
- Правка `tworeqs/`, `product researcher/` — readonly.
- Копирование выводов из `tworeqs/prd.md` — только facts из market.md.
- Добавление ESLint/Prettier/новых зависимостей без ADR.
- Имплементация беспрочного скоупа (YAGNI).
