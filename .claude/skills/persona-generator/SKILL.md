---
name: persona-generator
description: Use at Phase 4 of discovery to generate 15-20 diverse synthetic personas covering sample space of potential users. Ensures diversity across experience level, context, anti-persona inclusion to prevent confirmation bias.
---

# Persona Generator (Phase 4.a)

Генерация **разнообразного** набора синтетических персон для последующего JTBD-интервью. Цель — не красивые портреты, а **sample space coverage** для валидации гипотез.

## Вход

- `docs/research/phases/01_context_clean/problem_statement.md` — кто страдает (hypothesis)
- `docs/research/phases/02_desk/voice_of_customer.md` — реальные паттерны пользователей
- `docs/research/phases/02_desk/insights.md` — темы боли
- `docs/research/facts/market_size.md` — размер сегментов, WTP
- `docs/research/phases/03_hypotheses/hypotheses.md` — что проверяем

## Выход

`docs/research/phases/04_synthetic_panel/personas.md`:

```markdown
# Synthetic Personas (Phase 4.a)

## P01 — <Name>, <Role>
- **Сегмент**: solo vibe-coder
- **Experience**: 3 года фрилансинга, 1 год с AI-ассистентами
- **Контекст**: React + Node, 3–5 активных проектов, чаще solo
- **Tools**: Claude Code, Cursor, Notion, GitHub
- **Боли** (из voice_of_customer themes): scope creep, лишние фичи от AI
- **Goals**: защита маржи, быстрая доставка
- **Constraints**: budget $0–50/mo, нет времени на сложные tools
- **Типичный день**: 6 часов кодинга, 2 часа коммуникации с клиентами
- **Anti-profile**: НЕ делает enterprise, НЕ работает в команде >5 чел
- **Testable поведения** (для интервью):
  - "Как ты фиксируешь scope перед стартом?" → ожидаем range
  - "Видел бы ты требования в графе — что бы изменилось?"

## P02 — ...
```

## Матрица разнообразия (обязательна!)

Персоны должны покрывать **8 осей**. Каждая персона выставляется по каждой оси.

| Ось | Диапазон |
|-----|----------|
| Experience | junior (0–2y) / mid (3–7y) / senior (8+y) |
| Tech stack | web-fullstack / mobile / backend-only / no-code |
| Size | solo / team 2–5 / team 6–20 / team 20+ |
| AI-ratio в проекте | <30% / 30–70% / 70–95% / 95%+ |
| Client-type | direct freelance / agency / startup employee / indie maker |
| Geo | US / EU / CIS / APAC |
| WTP | <300 RUB / 300–2000 / 2000–5000 / 5000+ RUB/мо |
| Requirements-maturity | "в голове" / Google Doc / Notion / Jira / specialized tool |

**Правило**: ≥15 персон, каждая ось должна иметь ≥3 различных значения среди всех персон.

## Обязательные типы персон

1. **Primary hypothesis persona** (≥5) — solo vibe-coder по raw_idea.
2. **Secondary** (≥3) — team lead, non-tech founder.
3. **Anti-persona** (≥2) — намеренно **не-целевой** пользователь (например, enterprise architect, ML-researcher). Нужен для filter: если наша идея resonирует с anti-persona — значит ядро слишком размыто.
4. **Outliers** (≥2) — необычные комбинации (например, non-tech founder с опытом инженера-архитектора). Для surfacing неочевидных инсайтов.

## Генерация: шаги

1. Начни с воспроизведения **4 персон tworeqs** (Alex, Jordan, non-tech founder, AI-dev) — это reference для tworeqs-derived assumptions.
2. Расширь до 15+ персон, заполняя пробелы в матрице разнообразия.
3. Для каждой персоны **опирайся на voice_of_customer** — цитаты дают лексику, болевые точки, workarounds.
4. Anti-persona — обязательно. Без неё будет confirmation bias.

## Testable поведения

Для каждой персоны пропиши **2–3 testable поведения** — это будут вопросы Phase 4.b synthetic interview. Формат: "Как ты делаешь X?" (открытый), "Видел бы ты Y — что бы изменилось?" (сравнительный).

Поведения должны быть привязаны к **гипотезам H1-Hn** (из hypotheses.md). Если гипотеза H-N не покрыта ни одним persona behavior → расширить персону.

## После завершения

- Обновить `CHECKPOINT.md`: `Last completed phase: 04_synthetic_panel_personas` (промежуточная).
- Дальше — `synthetic-interview` skill (Phase 4.b).
- ADR если выбор сегментов отличается от tworeqs baseline.
