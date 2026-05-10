---
name: creative-net
description: Use at Phase 9 to simulate a cross-functional debate between synthetic domain experts (CPO, CMO, CTO, UX, Dev, Target-User, Skeptic) on product scope, positioning, and open UX questions. Produces ranked decisions with rationale.
---

# Creative Net (Phase 9)

Ensemble cross-functional debate. Цель — уместить разнообразие perspectives, catch blind spots, ranking tradeoffs.

## Вход

- `docs/research/phases/07_scope_selection/mvp_scope.md` + `non_goals.md`
- `docs/research/phases/08_data_model/*` — constraints
- `docs/research/phases/06.5_premortem/mitigations.md`
- `docs/research/phases/04_synthetic_panel/validation_matrix.md`

## Состав совета (7 персон)

1. **CPO** — Chief Product Officer. Focus: product strategy, PMF, roadmap, scope discipline.
2. **CMO** — Chief Marketing Officer. Focus: positioning, messaging, tagline, GTM channels, competitive diff.
3. **CTO** — Chief Technical Officer. Focus: architecture, scalability, tech debt, feasibility reality-check.
4. **UX** — Designer / Researcher. Focus: user flows, cognitive load, interaction patterns.
5. **Dev** — Staff Engineer. Focus: implementation realism, dev experience, boring-tech value.
6. **Target User** — один из personas primary segment (e.g., P01 Alex solo vibe-coder). Grounding в реальности.
7. **Skeptic** — anti-advocate. Focus: поиск слабостей, wrong assumptions, unsaid risks.

## Формат debate

Для каждого **topic**:
1. **Opening** — кто инициирует (обычно CPO)
2. **Round 1**: каждый expert высказывает позицию (1-2 параграфа)
3. **Round 2**: cross-critique — кто с кем несогласен, почему
4. **Synthesis**: summary + decision (либо consensus, либо documented dissent)

## Topics (must address в Phase 9 Run 1)

### Topic A: Primary tagline choice
Из `mvp_scope.md`:
1. "Lock your scope. Your AI assistant honors it."
2. "Requirements graph that AI can't violate."
3. "Stop vibe-coding chaos. Define what's in, block what's not."

Debate: CMO leads, все weigh in, Skeptic challenges resonance.

### Topic B: Hard cap UX
- Visible badge vs hidden until near limit?
- Force trade-off modal vs inline?

Debate: UX leads, CPO + Dev weigh feasibility, Target User reacts.

### Topic C: AiSuggestion default status
- Pending (requires user-review) vs draft (user decides later)?

Debate: CPO + Dev + Skeptic — what causes less friction.

### Topic D: Onboarding flow
- Demo project immediate vs guided questionnaire first?

Debate: UX + CMO + Target User.

### Topic E: Hook-config gen — beta or hide?
- Show prominently as key feature vs bury as advanced?

Debate: CPO + CMO + Dev.

### Topic F: Mobile strategy
- Mobile-capable view vs desktop-only?

Debate: UX + CTO + Target User.

### Topic G: Open question from data model — version history UX
- Show always (timeline visible) vs opt-in per-req?

Debate: UX + Dev + Target User.

## Выход

`docs/research/phases/09_creative_net/feature_ideas.md` + `critique.md` + `ranked_list.md`.

### feature_ideas.md
Для each topic — Opening statement + Round 1 positions (7 voices) + decision.

### critique.md
Extracted cross-critiques and unresolved dissents. Highlight where expert perspectives diverge и как решили.

### ranked_list.md
Final ranked list of feature additions, refinements, or revises to MVP scope.

```markdown
| Priority | Change | Source topic | Impact |
|----------|--------|--------------|--------|
| 1 | Tagline: X | Topic A | Marketing cornerstone |
| 2 | Hard cap visible badge (80% threshold) | Topic B | UX clarity |
| ... |
```

## Rules

- **В характере**: each voice должен звучать different. CPO — strategic; Dev — grounded; Skeptic — confrontational.
- **Конкретика**: no vague "it should be good UX". Specific proposals с rationale.
- **Disagreements OK**: если consensus не достигнут — document as "dissent", переходит в Phase 10 PRD как open item.
- **No persona gaslighting**: если Dev говорит "infeasible", CPO не может override без concrete tech rationale.

## После завершения

- Обновить CHECKPOINT.md.
- Thought_log: какие debate были most productive, какие unexpected consensus/dissent.
- ADR если был critical decision (e.g., drop feature due to Dev + Skeptic agreement).
- Переход к Phase 10 PRD — `ranked_list.md` — как input feature refinements.
