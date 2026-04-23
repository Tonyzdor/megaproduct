# Конкуренты — baseline

> **⚠ Baseline из `_Products/tworeqs/market.md` (март 2026).** Данные могут устареть — актуализировать в Phase 2 (Desk Research).
> **Readonly для discovery-процесса.** Любое противоречие с desk-данными выносится в `docs/research/phases/02_desk/`.

## Таблица конкурентов

| Инструмент | Позиционирование | Слабость для нас |
|------------|-----------------|------------------|
| **Jira** (Atlassian, $5.76B rev) | Issue tracking, DevOps standard | Нет версионности, нет MCP, сложный, дорогой |
| **Linear** ($100M ARR) | Issue tracking для инженеров | Ноль RM-фич, нет AI-контекста |
| **Notion** ($600M ARR) | Универсальная база знаний | Деградация при 5K+ записей, нет approval, нет версионности |
| **ClickUp** ($300M rev) | All-in-one PM | Медленный UI, нет RM логики |
| **Monday.com** ($1.23B rev) | Visual PM | Обобщённые items, нет RM |
| **Aha!** ($45–100M, bootstrap) | Product roadmaps | Устаревший UI, $74+/user/mo |
| **ProductBoard** ($71.8M rev) | Feedback + roadmap | Нет версионности, AI в бета |
| **Jama Connect** ($75M+ ARR) | Рыночный лидер RM, 1800+ клиентов | Устаревший UI, $150–250/user/mo, монолит, нет AI |
| **IBM DOORS** ($50–100M) | Legacy, gov/aero/defense | UI из 2000s, $820/user/mo |
| **Visure** ($10–30M) | AI-powered RM, safety-critical | Нишевый (авто/аэро), дорогой |
| **CodeBeamer** (PTC, $20–40M) | Automotive, integrations | Dated UI, PTC lock-in |
| **Tessl** ($125M raised) | Spec Registry для AI агентов | Бета, непрозрачное ценообразование, нет UI для соло |
| **Amazon Kiro** (AWS) | Spec-Driven IDE | Медленный, только Claude, дорого, привязка к IDE |
| **ChatPRD** (100K+ users) | AI Copilot для PM | Только генерация, нет версионирования, нет governance |
| **ReqView** ($2–5M, bootstrap) | Git-native lightweight RM | Нет AI, нет облака |

## Позиционирование (из tworeqs-концепта, для переоценки)

tworeqs позиционировался как: "канонический источник истины одновременно для людей и AI-агентов — через `.context/`, MCP и governance layer". Ниша: AI-native + developer-friendly + affordable.

**В megaProduct** это позиционирование может измениться в зависимости от валидации H1 (graph-first). Если H1 validated — ниша уточнится до "graph-based governance для AI dev".

## GTM-волны (baseline из tworeqs)

1. **AI-разработчики (grassroots)** — r/vibecoding, HN, GitHub, Product Hunt. Позиция: "Governance layer for vibe coding".
2. **Фрилансеры (viral PLG)** — Upwork, Fiverr, Guest Link-механика. Позиция: "Get Paid Fairly — Scope Creep Protection".
3. **Нетехнические основатели (high LTV)** — Indie Hackers, AngelList, YC. Позиция: "Digital Auditor".

## Что важно проверить/обновить в Phase 2 и Phase 5

- Появились ли новые конкуренты с **graph-based** подходом к требованиям?
- Обновились ли pricing / ARR у существующих?
- Какие конкуренты уже внедрили MCP (апр 2026)?
- Есть ли прямые graph-based competitors для Obsidian-подобных requirement tools?
- Что произошло с Tessl, Kiro за 2 месяца (март → апрель 2026)?

## Gap для нас (предварительно, до Phase 5)

- Все классические RM-тулы не AI-native.
- AI-native тулы (Tessl, Kiro) ориентированы на команды/IDE, не на solo-vibe-coder.
- **Никто** не использует graph-first подход к требованиям (у всех tree/list/table). Это одновременно возможность и красный флаг — может быть причина, почему никто не делает.
