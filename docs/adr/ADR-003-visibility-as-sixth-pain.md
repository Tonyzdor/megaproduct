# ADR-003: "Visibility" — шестая pain-категория для non-tech founders

**Date**: 2026-04-15
**Phase**: Phase 4 → Phase 5 transition
**Status**: Accepted

## Context

В Phase 4 synthetic panel выявлено важное открытие (NI-1 в `validation_matrix.md`):

Non-tech founders (P10 Sofia, P11 Ethan) артикулируют **"visibility"** как top-1 pain, а не scope drift или context loss. Цитаты в характере:
- P10: "I can't see what my freelancer is building"
- P11: "I want a picture of what my freelancer is doing"

Это **не входит** в исходный 4-pain frame:
1. Scope creep (из tworeqs)
2. AI amnesia (context loss)
3. Fragmentation (tool scatter)
4. Ambiguity tax (spec unclarity)

Пятая pain "visibility" — распределена между T4 desk theme (freelancer scope creep) и tworeqs персоной "non-technical founder" (Digital Auditor feature), но **не сформулирована как отдельная JTBD**.

## Options considered

1. **Игнорировать visibility — остаться в 4-pain frame.**
   - Pros: меньше scope для MVP.
   - Cons: теряем high-intensity сегмент (founders intensity 9/10 vs solo 8/10).

2. **Добавить "visibility" как 5-й pain в main frame, включить в все последующие фазы.**
   - Pros: полная картина.
   - Cons: risk scope creep; visibility требует другого UI (read-only view для клиента), не совместим с scope-drift protection MVP.

3. **Признать visibility как **отдельный product direction** для founder segment — отложить к v2 MVP для founders. Но сохранить hooks в primary MVP: **Guest Link** feature (visibility мост для founders).**
   - Pros: фокус MVP сохраняется, founders не теряются, Guest Link — простая feature, echo tworeqs GTM wave 3.
   - Cons: не полное решение founder pain, только превью.

## Decision

**Выбран вариант 3.**

- Primary MVP: solo vibe-coders, primary pain = scope drift (H2) + context loss (H3).
- **Guest Link feature** включён в MVP must-have как minimum-viable visibility bridge для founders. Это read-only public link, показывающий scope проекта.
- Полноценный founder-product (Digital Auditor в tworeqs terms) — v2 milestone, не в MVP.

## Rationale

- **Pain intensity** founders (9/10) выше solo (8/10), но **pain type** принципиально другой. Single MVP не может качественно решать две разных JTBD.
- Phase 7 принцип "1 сегмент + 1–3 джобы" требует фокуса. Founders + solo — два сегмента.
- Guest Link — низкостоимостная feature: read-only view + share URL. Генерируется автоматически из MVP-графа requirements.
- Echoes tworeqs GTM wave 3 (non-tech founders → Digital Auditor) — не новый pivot, а delayed expansion.
- Desk T4 (freelancer scope creep) имел 3 цитаты — тонкий signal для primary, но достаточный для Guest Link как convenience.

## Consequences

1. Phase 7 GATE: не предлагать founder-centric scope. Предлагать solo с Guest Link.
2. Phase 9 Creative Net: Guest Link как separate feature discussion (5–10 минут usage для founders, not core flow).
3. Phase 10 PRD must include:
   - Primary JTBD: scope drift + context loss (solo)
   - Minor JTBD: visibility (via Guest Link, не standalone product flow)
   - Non-goals explicit: "MVP does not include founder-specific onboarding / dashboard".
4. v2 roadmap (не MVP): full Founder Translation Mode, Digital Auditor pitching.

## Related

- Phase 4 interviews: `docs/research/phases/04_synthetic_panel/interviews.md` Forces of Progress section
- Validation matrix NI-1: `validation_matrix.md`
- tworeqs reference: `_Products/tworeqs/prd.md` (Founder Translation Mode, Guest Link)
- H7 verdict: partially validated, rationale in this ADR
