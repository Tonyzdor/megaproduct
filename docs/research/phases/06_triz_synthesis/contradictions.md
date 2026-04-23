# TRIZ Contradictions (Phase 6)

Источник: Phase 4 validation_matrix + Phase 2 desk insights + Phase 1 assumptions.

Противоречие в TRIZ = улучшение одного параметра ухудшает другой, и оба параметра critical.

---

## C1: Enforcement строгость ⟷ Adoption simplicity

**Improving**: **Scope control effectiveness** (H4 80% signal — hooks действительно работают).
**Worsening**: **Adoption ease** — hooks требуют CI/CD setup, умения конфигурировать, техническую грамотность.

**Severity**: высокая. H4 — наш сильнейший signal, но P03 (junior) и P10 (non-tech) прямо упоминают "what is hook?". Adoption barrier реален.

**Source**: H4 verdict + P03/P10 quotes + S1 Hooks-trend.

---

## C2: Graph power ⟷ Small-project usability

**Improving**: **Visualization of dependencies** (H1 50% primary segment + H10 non-tree 51%).
**Worsening**: **Cognitive load for small projects** (<50 req = 20% non-tree → graph излишен; P03/P05/P17 list-prefer).

**Severity**: средняя. Решено частично в ADR-004 (adaptive UI), но TRIZ может предложить дополнительные механики.

**Source**: H1 50% + H10 split + ADR-004.

---

## C3: Scope discipline (hard cap) ⟷ Project flexibility

**Improving**: **Scope drift prevention** (H6 80% — hard cap ценится).
**Worsening**: **Real project adaptability** (requirements evolve, 5 может become 10 legitimately; P07 enterprise case).

**Severity**: средняя. "Hardcoded max 5" звучит как Specd, но это может казаться artificially limiting.

**Source**: H6 80% + P07 enterprise objection + S4 Specd pattern.

---

## C4: Spec-in-service (SaaS) ⟷ Code-proximity (Git-native)

**Improving**: **Collaboration, sharing, UX** (H12 SaaS 60%).
**Worsening**: **Single source of truth with code** (Git-native для power users, ReqView-adjacent).

**Severity**: средняя. H12 reject Git-primary, но hybrid pattern emerging.

**Source**: H12 verdict + P01/P04/P08 hybrid preference.

---

## C5: AI-native must-have (MCP, hooks) ⟷ Newbie approachability

**Improving**: **Power-user workflow integration** (H9 53% must-have MCP).
**Worsening**: **Newbie adoption** (P03 Sam, P10 Sofia: "what is MCP/hook?").

**Severity**: высокая. Разрывает ecosystem adoption.

**Source**: H9 53% + NI-4 (MCP onboarding gap).

---

## C6: Visibility for founders ⟷ Depth for developers

**Improving**: **Founder-facing clarity** (NI-1 visibility pain — P10, P11 intensity 9/10).
**Worsening**: **Developer-grade detail/control** (hooks, edge cases, edit power).

**Severity**: средняя. Решено частично в ADR-003 (Guest Link), но может быть глубже.

**Source**: NI-1 + ADR-003 + H7 segment split.

---

## C7 (meta): AI cheapness ⟷ Alignment expense (S5 surprise)

**Improving**: **Generation speed** (AI cheap → много options).
**Worsening**: **Decision load** (больше options = больше debate, churn).

**Severity**: низкая для product-feature, высокая для product-strategy. Это мета-противоречие, описывающее why нашего продукта вообще нужен.

**Source**: S5 quote Q19 "AI makes it cheap to create 3 versions... increases decision load".
