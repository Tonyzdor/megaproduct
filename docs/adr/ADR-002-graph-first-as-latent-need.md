# ADR-002: Graph-first трактуется как latent need, валидация через мокап-preference в Phase 4

**Date**: 2026-04-15
**Phase**: Phase 2 → Phase 3 transition
**Status**: Accepted

## Context

Desk research (Phase 2) собрал 42 verbatim-цитаты с URL. Анализ по 5 темам:

- **T1 (Scope drift)**: 12 цитат — strong pain, consistent pattern "add button → 5 pages".
- **T2 (Context loss)**: 10 цитат — strong, workarounds уже сформировались (OpenSpec, Specd, Traycer).
- **T3 (Graph visualization)**: **2 цитаты** — прямых запросов "хочу граф" НЕТ. Только adjacent signal: один пользователь vibe-coded собственный "Obsidian-style agentic graph workspace" (Q22).
- **T4 (Freelancer scope creep)**: 3 цитаты — gap, verbatim от AI-coding фрилансеров thin.
- **T5 (Integrations)**: 9 цитат — strong, emerging pattern "hooks > prompts", "Linear как bridge".

**Противоречие**: исходная идея пользователя строится на **graph-first** парадигме, но реальные пользователи **не артикулируют** это желание прямо в текстах.

**Surprises** из insights:
- S1: Hooks-based enforcement — emerging pattern, люди потеряли веру в prompt-rules.
- S2: Linear/Jira уже используются как **de-facto** requirements bridge (противоречит tworeqs-assumption).
- S4: Hard scope caps (3-3-5 rule, "max 5 features") — появляющаяся product-design norm.
- S5: AI increases decision load — cheap generation ↑ alignment cost.

## Options considered

1. **Reject H1 сразу, pivot на list-first + enforcement layer.**
   - Pros: быстрый трекшн, идём за явным спросом.
   - Cons: теряем исходную идею пользователя, которая может быть latent need — DIY Obsidian-clone показывает, что когда человек чувствует боль достаточно глубоко, он строит граф сам.

2. **Keep H1 как есть, тестировать прямым вопросом "хотите граф?" в Phase 4.**
   - Pros: простая валидация.
   - Cons: люди не могут хотеть того, что не видели. Leading question → false positive. Получим ответ "да, было бы круто" без реального поведенческого сигнала.

3. **Keep H1, но reformulate как latent need + hard-pass validation через мокап-preference.**
   - Pros: честная валидация. Показываем 3 мокапа UI (list / tree / graph) через AskUserQuestion preview или описание. Measure preference под equal conditions.
   - Cons: больше работы на Phase 4.

## Decision

**Выбран вариант 3.**

H1 переформулируется:
> "Для AI-vibe-coders при equal functional parity, graph-based визуализация зависимостей требований предпочтительнее list/tree-based для задач scope-control и cross-project context-recovery."

**Pass criterion**: в Phase 4 synthetic panel, при показе 3 мокапов (list / tree / graph) с идентичным функционалом:
- ≥50% персон выбирают graph как primary view → H1 validated, graph-first MVP.
- 30–49% → H1 inconclusive, graph как secondary view, list-first MVP.
- <30% → H1 rejected, graph вырезается из MVP, откладывается в v2+.

## Rationale

- **DIY-сигнал Q22 — реальный**: когда люди ищут способ визуализировать зависимости, они строят граф сами. Значит, need существует, но не articulated.
- **Leading questions не сработают**: классический discovery-риск. "Нравится ли вам графовая визуализация?" → все скажут да. Надо preference в рамках choice, не one-shot approval.
- **Desk не может найти то, чего никто не видел**: users не могут попросить feature, которая не существует в mainstream. Это именно тот случай, когда synthetic panel с мокапом — правильная методика (see Lean UX "Wizard of Oz").
- **S2 (Linear-bridge) и S4 (hard caps) — equally важные findings**: MVP scope может в итоге включать не только graph, но и enforcement-layer + structured import из Linear. Это решится на Phase 7 GATE по результатам Phase 4.

## Consequences

1. Phase 3 (Hypotheses) должна:
   - Переформулировать H1 согласно новой формулировке выше.
   - Добавить H новых (≥3) на основе surprises S1, S2, S4: "enforcement-layer важнее списка", "Linear-bridge — primary integration candidate", "hard scope caps — built-in feature, не optional".
2. Phase 4 (Synthetic Panel) должна:
   - Включить persona-группу **freelancers with AI-coding experience** для закрытия T4-gap.
   - Использовать мокап-preference методику для H1 (три варианта UI, не leading question).
   - Проверить H про enforcement-layer и Linear-bridge.
3. Phase 5 (Competitors) должна:
   - Специально искать **graph-based newcomers** после марта 2026 (ниша может быть уже занята или недавно заполнена).
   - Исследовать **hooks / enforcement-layer ecosystem** (Claude Code hooks, Cursor rules-enforcement).
4. Если Phase 4 rejects H1 → открыть ADR-00X про UI-pivot, реструктурировать Phase 8 (Data Model) и Phase 9 (Creative Net) под list-first.

## Related

- Desk artifacts: `docs/research/phases/02_desk/voice_of_customer.md`, `insights.md`
- Surprises: S1, S2, S4 in insights.md
- H1 formulation: `docs/research/phases/03_hypotheses/hypotheses.md` (будет создан в Phase 3)
- Baseline assumption: A1, A2, A3 in `docs/research/phases/01_context_clean/assumptions.md`
