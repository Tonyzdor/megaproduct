# ADR-001: Гибридная стратегия tworeqs → megaProduct

**Date**: 2026-04-15
**Phase**: Phase 0 Bootstrap
**Status**: Accepted

## Context

В `_Products/tworeqs/` уже существует проработанный концепт продукта "Requirement OS":
- 4 продуктовые проблемы (scope creep, AI amnesia, fragmentation, ambiguity tax)
- 4 персоны (solo vibe-coder, team lead, non-tech founder, AI-разработчик)
- `market.md` с 15+ конкурентами, размером рынка, WTP, GTM-стратегией в 3 волны
- детальные JTBD по секциям (LLM Engine, Context Engine, Scope Guard, MCP Integration)
- `glossary.md`, `CLAUDE.md` со spec-driven workflow

В `_Products/product researcher/` есть ТЗ на n8n-пайплайн discovery из 6 агентов.

Пользователь пришёл с запросом построить "сервис для хранения и визуализации требований в виде графа". Это концептуально совпадает с tworeqs, но с **иной UI-парадигмой**: tworeqs задуман как Document/List/Review Mode (классика), а пользователь хочет graph-first (как Obsidian).

## Options considered

1. **Эволюция tworeqs → megaProduct**: перенести всё (problems, personas, JTBD, market) в megaProduct, пересмотреть UI-парадигму на graph-first, но не повторять discovery.
2. **Чистый лист в megaProduct**: игнорировать tworeqs, полностью новый discovery.
3. **Гибрид: факты переносим, выводы переделываем**: баланс между "не терять работу" и "дать свежий взгляд".

## Decision

**Выбран вариант 3: гибрид.**

- Факты из tworeqs (market.md: конкуренты, размер рынка, волна вайбкодинга, WTP-диапазоны) → `megaProduct/docs/research/facts/` (readonly baseline).
- Выводы из tworeqs (4 проблемы, 4 персоны, JTBD) → **не копируем**. Пересобираем заново через 11-фазный discovery.
- `tworeqs/prd.md` — anti-reference: НЕ используем его выводы.
- `product researcher/productstart.md` — методологический референс для построения нашей 11-фазной цепочки.

## Rationale

- **Факты устаревают быстро, но быстрее всего — pricing/фаундинг, не волна или размер рынка.** Базовые цифры (r/vibecoding, YC%) — всё ещё полезный baseline.
- **Выводы tworeqs построены под Document/List/Review-парадигму.** Если новая парадигма graph-first — выводы нужно перепроверить, потому что некоторые проблемы/персоны могли быть артефактом той UI-концепции.
- **Дубликат работы → риск "выученной беспомощности" команды.** Если всё уже есть — соблазн пропустить discovery. Гибрид заставляет переосмыслить, но не с нуля.
- **Graph-first — не факт, а гипотеза H1.** Её валидация в Phase 4 может привести к откату на list-first — тогда часть tworeqs-выводов можно будет использовать напрямую.

## Consequences

- Создана структура `megaProduct/` с `docs/research/facts/` (baseline) и `docs/research/phases/` (новый discovery).
- tworeqs и product researcher помечены как readonly в CLAUDE.md.
- Phase 2 (Desk Research) обязана **обновить** факты из docs/research/facts/, а не слепо принять.
- Phase 3 (Hypotheses) обязана включить H1 "graph-first лучше list-first" как testable-гипотезу.
- Если Phase 4 отклонит H1 → открыть ADR-XXX с пересмотром UI-парадигмы, возможно частично импортировать tworeqs-решения.

## Related

- Raw idea: `docs/product/raw_idea.md`
- Source facts: `docs/research/facts/competitors_baseline.md`, `docs/research/facts/market_size.md`
- Methodology reference: `/Users/tonyzdor/_Products/product researcher/productstart.md`
- Anti-reference: `/Users/tonyzdor/_Products/tworeqs/prd.md`
