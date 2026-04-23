# Problem Statement (Phase 1)

## Проблема (одним предложением)

При AI-вайб-кодинге требования к продукту неконтролируемо дрейфуют, раздуваются и теряют связанность, делая невозможным достоверное управление scope разработки.

## Verbatim-ядро из raw_idea.md

- "При активном вайб-кодинге требования чаще всего раздуваются".
- "В требованиях начинают появляться какие-то вещи, которых пользователей пользователи не просил делать".
- "В целом требованиями получается управлять не очень хорошо, не очень консистентно".
- "Требования все друг с другом связаны... Это не как бы древесная структура — это как раз в большей степени именно графовая структура".
- "Я хочу, чтобы мы пользовательские требования визуализировали в виде графа".

## Кто страдает (гипотеза из raw_idea, требует валидации в Phase 4)

1. **Solo vibe-coders** (primary) — разработчики-одиночки, активно использующие AI-ассистенты (Claude Code, Cursor, Windsurf). Упоминается пользователем как ключевой сегмент ("пользователи, которые занимаются там веб-кодингом").
2. **Команды малые** (secondary) — расширение по мере масштабирования.
3. **Non-tech founders** (потенциально) — упомянуто как "и другим людям более простым образом хранить и управлять требованиями".

## Ключевые слова (для Phase 2 desk-research)

`vibe coding`, `requirement drift`, `scope creep AI`, `requirements management`, `AI coding assistant`, `Claude Code forget`, `Cursor scope`, `requirement visualization`, `graph requirements`, `Obsidian requirements`, `spec-driven development`, `AI amnesia`, `.context folder`, `MCP requirements`, `CLAUDE.md drift`, `functionality flickering`, `requirements graph`, `freelancer scope creep AI`, `founder requirements audit`, `AI-generated code management`.

## Контекст

По словам пользователя, основная причина проблемы — сама природа AI-кодинга: агенты быстро генерируют код, но:
- добавляют фичи, которых не просили;
- теряют контекст между сессиями;
- требования в голове/документах рассинхронизированы с кодом;
- взаимосвязи между требованиями нелинейны ("не дерево, а граф").

Предлагаемое решение: **визуализировать требования как граф**, по аналогии с Obsidian-графом заметок, дополнить API и MCP для интеграции с другими системами разработки.

## Целевой результат discovery

- PRD graph-first requirement-management продукта.
- Scope предельно простой: 1 сегмент + 1–3 JTBD для MVP.
- Валидация ключевой гипотезы H1: граф лучше списка/дерева для требований.
- Пакет документов: problem → personas → JTBD → user stories → acceptance criteria → non-goals → success metrics → migration story.

## Definition-связь

Согласно `docs/product/definition_of_requirement.md`, требование — атомарное, проверяемое, с id/owner/status/AC/связями. Граф узлов требований с типизированными edge-ами (depends-on, blocks, parent-of, relates-to, conflicts-with, refines) — это структурный каркас будущего продукта.
