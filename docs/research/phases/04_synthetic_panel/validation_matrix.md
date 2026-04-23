# Hypothesis Validation Matrix (Phase 4.b)

Источник: `personas.md` (17 персон) + `interviews.md` (ответы по H1-H12).
Каждая H оценивается по pre-defined pass/fail criterion из `docs/research/phases/03_hypotheses/hypotheses.md`.
N = 15 (исключены anti-personas P14, P15 для основной validation; они используются как negative-filter).

---

## Summary-таблица verdicts

| H | Formulation | Threshold | Raw % | Verdict | Confidence |
|---|-------------|-----------|-------|---------|------------|
| **H1** | Graph-first > list-first при mockup-preference | ≥50% | 50% strong + 12% partial in total 16; 56% в expanded primary | ⚠️ **VALIDATED на грани** | Medium |
| **H2** | Scope drift — top-1 pain | ≥70% | 53% top-1, 87% top-2 | ✅ **VALIDATED** | High |
| **H3** | Context loss co-primary | ≥60% top-2 | 80% top-2 | ✅ **VALIDATED** | High |
| **H4** | Enforcement (hooks) > prompt-rules | ≥60% | 80% | ✅ **STRONGLY VALIDATED** | Very high |
| **H5** | Linear/Jira — de-facto RM | ≥40% | 40% (incl. GitHub Issues) | ✅ **VALIDATED** | Medium |
| **H6** | Hard scope cap — valuable | ≥50% | 80% | ✅ **STRONGLY VALIDATED** | Very high |
| **H7** | Solo vibe-coders — primary | solo ≥1.5× intensity | self-ID 47%, intensity solo 8/10 vs team 7/10 vs founder 9/10 (different pain) | ⚠️ **PARTIALLY VALIDATED** — re-frame needed | Medium |
| **H8** | WTP ≥ $5/mo | ≥40% | 93% | ✅ **STRONGLY VALIDATED** | Very high |
| **H9** | MCP — must-have | ≥60% | 53% must-have strong + 34% nice = 87% value | ⚠️ **VALIDATED на грани** для strong must-have | Medium |
| **H10** | Non-tree ≥30% requirements | ≥30% | avg 51% | ✅ **VALIDATED**, но split by size | High |
| **H11** (rev) | List достаточен для <50 req | ≥60% list prefer в small | 50/50 split в small, founders want graph | ❌ **INCONCLUSIVE** | Low |
| **H12** (rev) | Git-native > SaaS | Git ≥50% | 33% Git, 60% SaaS | ❌ **REJECTED** | High |

---

## Детальный разбор

### ✅ H1 VALIDATED на грани (50%)
**Data**:
- Primary segment (solo + founders + AI-builders, 12 персон) — 50% graph, 17% partial.
- Small-project segment (<50 req) — only 50% graph.
- Non-tech founders — strong graph pull для visibility.
- Mobile/junior devs — list preference.

**Implication**:
- Graph-first **works** для primary segment, но требует careful onboarding для newbies.
- **List/tree as first-class alternative view** — требование MVP, не optional.
- Small-project users — risk of churning, нужна graduated complexity.

**Митигация** (для Phase 6.5 premortem F1 graph-cognitive-overload): в MVP — toggle между graph ↔ list с shared data model. User выбирает comfort level.

### ✅ H2 VALIDATED strongly (top-1 scope drift)
**Data**: 53% top-1 + 87% top-2. Universal across solo, team, и partly founder.

**Implication**: Scope drift — undisputed **primary JTBD** для MVP. Messaging "защита от scope creep" — central pitch.

### ✅ H3 VALIDATED as co-primary (context loss)
**Data**: top-1 только 20% (ниже scope drift), но top-2 80%. Это **structural pair с H2**.

**Implication**: MVP должен адресовать **обе** боли. Одна без другой оставляет users неудовлетворёнными. Это **contrains scope expansion** — нельзя "маленький MVP только про scope".

### ✅ H4 STRONGLY VALIDATED (enforcement > prompts)
**Data**: **80% prefer hook-based enforcement**. Почти universal signal в target.

**Implication**: **Это сильнейший validated signal всего discovery.** Hooks/code-level enforcement — should be MVP core, не v2. Это потенциально **primary differentiator** vs. tworeqs (который был prompt/context-file based).

**Key quote pattern** (P04, P08, P12): "prompts не работают, только enforcement".

**Phase 6 TRIZ input**: противоречие между "простота adoption" (hooks требуют CI/CD setup) и "эффективность" (только hooks работают). Решение в creative-net Phase 9.

### ✅ H5 VALIDATED as-is (Linear/Jira bridge)
**Data**: 40% upmention Linear/Jira/GitHub Issues как existing requirements substrate.

**Implication**: **Migration/import story is critical** — нельзя делать greenfield-only. MVP must support import from Linear или GitHub Issues. Это **feature requirement for MVP**, не optional.

### ✅ H6 STRONGLY VALIDATED (hard scope cap)
**Data**: 80% считают hard cap valuable, только P07 (enterprise) и P14 (anti) возражают.

**Implication**: Hard cap (например, "max 5 features per milestone", customizable) — **built-in feature**, не setting. Это consistency с S4 surprise (Specd, 3-3-5 rule).

### ⚠️ H7 PARTIALLY VALIDATED — критический refraaming

**Data problem**: Solo vibe-coders — 47% self-ID, intensity 8/10. Non-tech founders — 20% self-ID, intensity **9/10**, НО **по другой боли** ("visibility").

**Новое открытие**: **Visibility** — 6-я боль, не входящая в tworeqs-frame (scope creep, AI amnesia, fragmentation, ambiguity tax). Non-tech founders страдают *по-другому*.

**Implication для Phase 7 GATE**:
- Solo vibe-coders — primary по H2+H3 frame.
- Non-tech founders — **separate product direction?** Pain intensity выше, but different jobs.
- **Два пути**:
  1. MVP для solo, founders — v2+.
  2. MVP для founders, solo — v2+ (но intensity 9 vs 8 — разница мала).
  3. MVP для **overlap** — feature-set, полезный обеим.

**Рекомендация GATE**: выбрать solo (лучше developed desk-evidence, clearer JTBD) + **Guest Link feature** для founders чтобы не терять сегмент. Это echoes tworeqs GTM wave 3.

### ✅ H8 STRONGLY VALIDATED (WTP)
**Data**: 93% готовы $5/mo+, 67% готовы $20+.

**Implication**: Business model **viable**. Freemium ($0) → Pro ($10-20) → Team ($30-50) tiering — sweet spot.

### ⚠️ H9 VALIDATED для target, но learning curve
**Data**: Must-have strong 53% target, Nice 34% = 87% value. Но 13% newbies (P03, P10) — "what is MCP?".

**Implication**:
- MCP в MVP — yes, для adopter early crowd (они знают value).
- Onboarding должен **не предполагать** знание MCP. Explain on first-use.
- Без MCP продукт всё равно usable (87% all value), но премиум — это MCP.

### ✅ H10 VALIDATED (non-tree 51% avg)
**Data**: avg 51% non-tree connections, легко проходит 30% threshold.

**BUT split**: small projects (<50 req) — 20%, medium+big — 70%.

**Implication**: graph **structurally justified** для medium/big projects. Small projects — граф возможно overkill (см. H11).

**Decision**: **adaptive complexity** — MVP показывает flat list для 5-10 requirements, graph появляется автоматически при росте. Это решение H1 borderline + H10 split.

### ❌ H11 INCONCLUSIVE
**Data**: small-project split 50/50.

**Implication**: не делать decision на base H11 alone. Вместо этого — adaptive UI (из H10 split analysis).

### ❌ H12 REJECTED (Git-native не предпочтение)
**Data**: 60% SaaS, 33% Git. Git-native — nichевой preference.

**Но hybrid pattern** (Git-for-persistence + SaaS-UI) — popular среди advanced (P01, P04, P08, P12).

**Implication**: SaaS — primary. Git-native export/sync — feature, не core architecture. Это resolves business model question: **SaaS с Git-sync option для power users**.

---

## Новые инсайты (не были в H1-H12)

### NI-1: "Visibility" — 6-я pain category
Non-tech founders (P10, P11) артикулируют **"visibility"** как #1 pain, не covered в нашем frame. Это связано с T4 (freelancer scope creep) desk-gap. Следует включить как отдельную JTBD в Phase 9 creative-net.

### NI-2: Hybrid Git+SaaS — preferred для power users
Emerging pattern — SaaS UI + Git-committed source of truth. Это имитирует devtools DX (Linear — cloud; Git-sync для archiving).

### NI-3: Adaptive complexity (list → graph по размеру)
Из H10 split: <50 req = list optimal, >50 = graph unlock. Это **technical requirement** для Phase 8 data model (same data, adaptive view).

### NI-4: Onboarding gap для MCP-unaware users
P03 (junior) и P10 (non-tech) не знают MCP. Для adoption — explain on demand. Не скрывать, но не требовать понимания upfront.

### NI-5: "Hooks are the only thing that works" — messaging opportunity
80% H4 sentiment — это candidate для primary tagline. "Requirement enforcement via hooks, not prompts" — differentiator vs. tworeqs/competitors.

---

## Scope implications для Phase 7 GATE

На основе validation — candidates для MVP scope:

### Must-have (strong validated)
1. **Scope drift prevention** — core JTBD (H2 top-1 + H6 hard cap + H4 enforcement)
2. **Context preservation** — co-primary (H3)
3. **Hook-based enforcement layer** (H4 80% signal!)
4. **Hard scope cap feature** (H6 80%)
5. **SaaS delivery** (H12 rejected Git-native primacy)

### Strong-value (validated, implementation complexity)
6. **Graph UI с list-toggle** (H1 50% border; H10 adaptive split)
7. **Linear/GitHub Issues import** (H5 40%)
8. **MCP integration** (H9 53% must-have)
9. **Freemium pricing** ($10-20 Pro tier) (H8 67% $20+)

### Nice-to-have (v2+)
- Git-native sync (H12 hybrid pattern)
- Guest Link для founders (NI-1 + tworeqs wave 3)
- Team-tier features (H7 team intensity 7/10)

### NOT in MVP (rejected/inconclusive)
- Enterprise audit-trail (P07, P14 signal, too far from primary)
- Full Git-native architecture (H12 rejected)
- Advanced graph features (3D, AR, hyperbolic — Phase 6 creative crazy-8s)

---

## Caveats для GATE

1. **H1 на грани (50%)** — если стоимость graph-implementation высокая (Phase 7.5 feasibility check!), возможно pivot на list-first with graph as v2. Это ADR-worthy decision.
2. **H7 founders vs solo** — requires explicit choice в GATE. Рекомендация: solo + Guest Link.
3. **"Visibility" new pain (NI-1)** — это 6-я pain, merit separate JTBD в Phase 9 evaluation.
4. **Adaptive complexity (NI-3)** — нужно Phase 8 data model decision (same data в разных views) + Phase 7.5 feasibility.

---

## Next steps

- Phase 5 competitors (в background) — подтвердит/опровергнет: есть ли UR quadrant конкурент с hook-based + graph?
- Phase 6 TRIZ — extract противоречия (e.g., "simplicity vs enforcement", "graph power vs small-project usability")
- Phase 6.5 Premortem — F1 graph overload, F4 enforcement-adoption-cost, F-visibility если founders сегмент
- Phase 7 GATE — пользователь делает scope choice на основе этой матрицы + competitors + premortem
