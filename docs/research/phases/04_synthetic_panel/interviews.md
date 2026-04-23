# Synthetic Interviews (Phase 4.b)

Прогнали 17 персон (`personas.md`) через JTBD forces-of-progress + hypothesis-specific questions (H1-H12). Ответы **в характере персоны**, с лексикой из `voice_of_customer.md` где возможно.

Формат: сгруппировано по гипотезам, чтобы видеть паттерны.

---

## H1: Mockup Preference — list / tree / graph

**Показываем 3 мокапа equal functional parity**.

| P | Выбор | Ключевая фраза в характере |
|---|-------|------------------------------|
| P01 Alex | **graph** | "I want to see what blocks what. Current Notion — flat mess." |
| P02 Jordan | **tree** для self, graph для client | "Для меня tree проще scan. Но клиенту я бы показал graph — это wow для демки." |
| P03 Sam | **list** | "Не, граф — слишком много для меня. Я хочу checklist — что делать дальше." |
| P04 Kim | **graph** | "Dependencies — вот что меня мучает с juniors. Граф — дисциплина." |
| P05 Diego | **list** | "Mobile проекты не бывают 50+ requirements. List + Figma — мне хватает." |
| P06 Maya | **graph** | "Team-level связи не видны в Linear. Graph бы сразу показал orphaned tasks." |
| P07 Carlos | **tree** | "Compliance audit ожидает hierarchy. Graph слишком loose для аудиторов." |
| P08 Luna | **graph** | "PM приносит flat PRD. Graph заставит нас явно link requirements to other requirements." |
| P09 Raj | **list** | "Простой чеклист for contractors. Graph — overkill без дополнительного обучения." |
| P10 Sofia | **graph** | "Я видела Obsidian когда-то — wow. Если что-то такое для моего продукта — yes." |
| P11 Ethan | **graph** | "I want a picture of what my freelancer is doing. Not a spreadsheet. Maybe a graph works." |
| P12 Yuki | **graph (strong)** | "Я уже строю свой Obsidian для design docs. Если есть готовое — забыл бы свой." |
| P13 Finn | **graph** (for handoff), list (personal work) | "Handoff к engineering — graph спасает. Own prototyping — list." |
| P14 Heinrich | **tree** | "DOORS has hierarchy. Your graph — unformalised. Not for enterprise." |
| P15 Dr. Nora | **n/a** | "Я не вижу применения для своего workflow." |
| P16 Aria | **graph (strong)** | "I actually draw Mermaid diagrams by hand. Graph is obvious for me — but I'm weird." |
| P17 Kai | **list** | "Cross-stack я хочу видеть последовательно. Graph путает на mixed patterns." |

**Подсчёт**:
- Primary graph: P01, P04, P06, P08, P10, P11, P12, P16 = **8**
- Graph для part of workflow (handoff, demo): P02, P13 = 2 partial
- Tree: P07, P14 = 2
- List: P03, P05, P09, P17 = 4
- N/a: P15 = 1

**Из 16 tested (P15 excluded)**: graph strong = 8 (50%), graph partial = 2 (12.5%), tree/list = 6 (37.5%).

Внутри primary segment (solo vibe-coders P01-P05 + P10-P11 + P12-P13 + P16-P17 = 12 персон):
- Graph strong: P01, P04, P10, P11, P12, P16 = 6/12 = **50%**
- Partial: P02, P13 = 2/12 = 17%
- Rejected: P03, P05, P17 = 3/12 = 25%
- N/a: P09 counted here too = actually P09 is team context; cleaning: P01-P05 (5 solos): 2 graph, 1 partial, 2 list → 40% graph preference.

**Expanded primary (include P10 non-tech founder, P12 AI-builder, P16 ex-eng founder, P17 game dev)** = 9 персон → 5 graph / 1 partial / 3 list = **56%**.

---

## H2 + H3: Pain Ranking (scope drift / context loss / integration / pricing)

| P | Top-1 | Top-2 | Top-3 |
|---|-------|-------|-------|
| P01 | Scope drift | Context loss | Integration |
| P02 | Scope drift | Context loss (client tied) | Pricing (clients don't get it) |
| P03 | Context loss | Scope drift | - |
| P04 | Scope drift | Integration (rules-ignored) | Context loss |
| P05 | Context loss | Scope drift | - |
| P06 | Scope drift | Integration | Context loss |
| P07 | Integration (audit) | Scope drift | - |
| P08 | Scope drift | Context loss | - |
| P09 | Scope drift | Integration | - |
| P10 | Visibility (нет в списке) | Scope drift | - |
| P11 | Visibility | Scope drift | - |
| P12 | Integration | Context loss | Scope drift |
| P13 | Scope drift | Context loss | - |
| P14 | - (не target) | - | - |
| P15 | - (не target) | - | - |
| P16 | Scope drift | Context loss | - |
| P17 | Context loss (cross-stack) | Scope drift | - |

**Подсчёт** (target 15 excluding P14, P15):
- **Scope drift top-1**: P01, P02, P04, P06, P08, P09, P13, P16 = 8/15 = 53%
- **Scope drift in top-2**: + P03, P05, P10, P11, P17 = 13/15 = 87%
- **Context loss top-1**: P03, P05, P17 = 3/15 = 20%
- **Context loss in top-2**: + все остальные кто упомянул = 12/15 = 80%
- **Integration top-1**: P07, P12 = 2/15 = 13%
- **Visibility (not in original list!)**: P10, P11 новая категория

**Observation**: non-tech founders (P10, P11) ввели **новую категорию "visibility"** — это сигнал, что our 4 predefined pains недостаточны для этого сегмента.

---

## H4: Enforcement vs prompt-rules

Показываем mockup: "вариант A — CLAUDE.md с правилами, вариант B — CI/CD hook, блокирующий PR с нарушениями scope".

| P | Preference | Комментарий |
|---|-----------|-------------|
| P01 | **Hook** | "Я уже 200 строк в CLAUDE.md написал — ignores как в той dev.to статье." |
| P02 | **Hook** | "Клиенту проще показать failed hook, чем parsed CLAUDE.md." |
| P03 | CLAUDE.md (simple) | "Hook мне пока сложно настроить." |
| P04 | **Hook (strong)** | "Единственное что работает. Prompts — пустой воздух." |
| P05 | Either | "Depends on setup." |
| P06 | **Hook** | "Для team — mandatory CI." |
| P07 | **Both tiered** | "Prompts для dev sandbox, hooks для production." |
| P08 | **Hook** | "PM не знает как прочитать CLAUDE.md, но видит когда PR blocked." |
| P09 | **Hook** | "Contractor discipline impossible без enforcement." |
| P10 | N/a (не понимает) | "I don't know what a hook is." |
| P11 | Hook after explanation | "If it stops money being wasted, yes." |
| P12 | **Hook (strong)** | "Hooks — only real solution I trust." |
| P13 | **Hook** | "Integration-level block > prompts every time." |
| P14 | N/a | (не target) |
| P15 | N/a | (не target) |
| P16 | **Hook** | "I was engineer — I trust automation over trust." |
| P17 | **Hook** | "Cross-stack enforcement only works as code." |

**Подсчёт**: Hook-preferred (strong+mild): P01, P02, P04, P06, P07, P08, P09, P11, P12, P13, P16, P17 = **12/15** = **80%**.

CLAUDE.md/prompts-preferred: P03 = 1, P05 neutral, P10 n/a. = низко.

---

## H5: Linear/Jira as de-facto RM tool

| P | Upmention? | Context |
|---|-----------|---------|
| P01 | Linear — tried, dropped | "Linear overkill для solo." |
| P02 | - | Google Docs от клиентов. |
| P03 | - | "В голове" |
| P04 | **Linear — primary** | "Issues = requirements в нашей практике." |
| P06 | **Linear + MCP** | "Именно через MCP bridge." (S2 pattern) |
| P07 | **Jira** | "Enterprise audit-trail." |
| P08 | **Linear** | "With Claude Code MCP." |
| P09 | Google Sheets + markdown | - |
| P10 | Notion | - |
| P11 | Slack (!) | (не структурирован) |
| P12 | **GitHub Issues** | "Primary RM." |
| P13 | **Linear** | "Standard для devtools." |
| P14 | Jama, DOORS | (не target) |
| P15 | LaTeX | (не target) |
| P16 | Notion + Mermaid | - |
| P17 | Trello | - |

**Подсчёт** (target 15): явно Linear/Jira: P04, P06, P07, P08, P13 = **5/15** = 33%. GitHub Issues: P12 = +1 = **6/15** = **40%**.

---

## H6: Hard scope cap (max N features) — valuable or barrier?

| P | Reaction |
|---|----------|
| P01 | **Valuable** — "scope creep-proof" |
| P02 | Valuable для client-facing, barrier для own |
| P03 | Valuable (force discipline) |
| P04 | Valuable (teach juniors) |
| P05 | Neutral — "don't mind either way" |
| P06 | Valuable at team level |
| P07 | Barrier — "enterprise has real 100+ requirements" |
| P08 | Valuable — "PM can't override" |
| P09 | Valuable for contractors |
| P10 | Valuable — "protect me from myself" |
| P11 | Valuable — "I tend to add too much" |
| P12 | Valuable |
| P13 | Valuable for handoff |
| P14 | Barrier |
| P15 | N/a |
| P16 | Valuable |
| P17 | Valuable (especially cross-stack) |

**Подсчёт**: Valuable — 12/15 (80%). Barrier — P07, P14 (13%).

---

## H7: Primary segment — solo vibe-coders?

Вопрос: "Ты идентифицируешь как solo vibe-coder / team / founder / other?"

- Self-ID solo: P01, P02, P03, P05, P09 (solo-leaning), P12, P17 = 7/15 = 47%
- Team: P04 (mentor), P06, P07, P08 = 4/15 = 27%
- Founder (non-tech): P10, P11, P16 = 3/15 = 20%
- AI specialist: P12, P13 (overlaps) = technical, solo-flavor

**Intensity of pain** (subjective rating 1-10):
- Solo: avg 8/10 (most vocal, detailed complaints)
- Team: avg 7/10 (workarounds already established)
- Founder: avg 9/10 (но pain is "visibility", не "scope drift")

**Verdict**: Solo — most intense pain **при нашем framing** (scope drift + context loss). Founders — high intensity, но по другой боли (visibility). Это важное открытие.

---

## H8: WTP scale

Показываем pricing options: Free / $5/mo / $10/mo / $20/mo / $50/mo.

| P | Acceptable price point |
|---|------------------------|
| P01 | $10-20 |
| P02 | $5-10 |
| P03 | Free only |
| P04 | $20-50 |
| P05 | $5-10 |
| P06 | $50+ (team tier) |
| P07 | $100+ (enterprise) |
| P08 | $30-50 |
| P09 | $20+ (team) |
| P10 | $30-50 |
| P11 | $50-100 |
| P12 | $10-20 (OSS bias) |
| P13 | $30 |
| P14 | N/a |
| P15 | Free OSS only |
| P16 | $40-80 |
| P17 | $10-20 |

**$5/mo+ готовность**: P01, P02, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P16, P17 = **14/15** = **93%**.

$20+ tier: P01, P04, P06, P07, P08, P09, P10, P11, P13, P16 = 10/15 = **67%**.

---

## H9: MCP as must-have?

| P | Must-have / Nice-to-have / Blocker |
|---|------------------------------------|
| P01 | Nice-to-have | "Cursor + CLAUDE.md работает." |
| P02 | Nice-to-have | - |
| P03 | N/a | "What is MCP?" (learning curve!) |
| P04 | **Must-have** | "I won't adopt without it." |
| P05 | Nice-to-have | - |
| P06 | **Must-have (team)** | - |
| P07 | Blocker | "Enterprise needs approved integrations only." |
| P08 | **Must-have** | "Our workflow requires." |
| P09 | Must-have for contractors | - |
| P10 | N/a | "I don't know tech integrations." |
| P11 | Nice-to-have | - |
| P12 | **Must-have (strong)** | "Без MCP — это yet another doc tool." |
| P13 | **Must-have** | - |
| P14 | N/a | - |
| P15 | Nice-to-have | - |
| P16 | Must-have | "Knows enough to value it." |
| P17 | Must-have | - |

**Подсчёт**: Must-have strong: P04, P06, P08, P12, P13, P16, P17, P09 = **8/15** = **53%**. + Nice-to-have: P01, P02, P05, P11, P15 = 5 = total 13/15 = 87% найти value.

**P03, P10 — n/a** = сигнал что newbies не понимают value — adoption barrier.

---

## H10: Non-tree dependencies в реальных проектах

Вопрос: "В твоём текущем проекте — возьми 5 требований, опиши их связи. Сколько из 5 имеют ≥2 non-hierarchical связи?"

| P | Non-tree % в 5 reqs |
|---|----------------------|
| P01 | 3/5 (60%) — "payment, auth, user profile всё связано" |
| P02 | 2/5 (40%) |
| P03 | 1/5 (20%) — малый проект |
| P04 | 4/5 (80%) — enterprise-like complexity |
| P05 | 1/5 (20%) — linear mobile flow |
| P06 | 3/5 (60%) |
| P07 | 5/5 (100%) — enterprise req'd |
| P08 | 3/5 (60%) |
| P09 | 2/5 (40%) |
| P10 | 1/5 (20%) — "I don't see connections yet" |
| P11 | 1/5 (20%) |
| P12 | 3/5 (60%) |
| P13 | 2/5 (40%) — prototypes simpler |
| P16 | 4/5 (80%) |
| P17 | 3/5 (60%) — cross-stack creates connections |

**Avg**: (3+2+1+4+1+3+5+3+2+1+1+3+2+4+3)/15 = 38/15 ≈ 2.53/5 = **51% non-tree**.

**Validated**: H10 passes threshold 30% легко.

Но **split by project complexity**: small projects (P03, P05, P10, P11) — 20% avg. Medium/big (P01, P04, P06, P07, P08, P16) — 70% avg.

---

## H11 (Reverse): List достаточен для <50 req

Cross-check: persona с project <50 req, их preference list vs graph (из H1 data).

- P03, P05, P09, P10, P11, P17 — все проекты <50 req.
- Из них graph preference: P10, P11 (non-tech, ищут visibility), P17 (partial)
- List preference: P03, P05, P09 — 3/6 = 50% list-prefer in small-project segment.

**Not clean cut**: small-project ≠ всегда list-preferred. Non-tech founders с <50 req всё ещё хотят graph (potent visibility). **H11 partial**.

---

## H12 (Reverse): Git-native vs SaaS vs local app

| P | Preference |
|---|-----------|
| P01 | Hybrid: Git for persistence, SaaS UI |
| P02 | SaaS (client-facing) |
| P03 | SaaS (easy) |
| P04 | **Git-native** — "I want it in repo" |
| P05 | Either |
| P06 | SaaS (team collab) |
| P07 | Self-hosted SaaS (enterprise) |
| P08 | **Git-native + SaaS sync** |
| P09 | SaaS |
| P10 | SaaS (don't know Git) |
| P11 | SaaS |
| P12 | **Git-native (strong)** — OSS values |
| P13 | SaaS |
| P14 | Self-hosted |
| P15 | Git-native |
| P16 | SaaS (despite eng background) |
| P17 | SaaS |

**Подсчёт** (target 15):
- SaaS-first: P02, P03, P06, P09, P10, P11, P13, P16, P17 = **9/15** = 60%
- Git-native or hybrid: P01, P04, P08, P12, P15 = **5/15** = 33%
- Either/self-hosted: P05, P07, P14 = 3/15

**H12 REJECTED** — SaaS preferred. Но **hybrid model** (Git для persistence + SaaS UI/collab) — популярный выбор. Это **value-pattern** для MVP.

---

## Forces of Progress — top insights

### P01 Alex
- Push: Cursor scope creep; уже 3 дня debugging того, что AI случайно сломал
- Pull: Tool который показывает "вот scope, AI не выйдет за пределы"
- Anxiety: Learning curve
- Habit: Notion + inline comments — **достаточный ещё?**

### P10 Sofia (non-tech)
- Push: "I can't see what my freelancer is building"
- Pull: Picture (visual) что происходит сейчас
- Anxiety: Being technically overwhelmed
- Habit: Asking dev directly in Slack

### P12 Yuki
- Push: Синхронизирует Obsidian ↔ GitHub вручную
- Pull: Готовое graph + AI-native RM
- Anxiety: Vendor lock-in
- Habit: DIY tooling

### P04 Kim
- Push: Juniors scope-drift через AI
- Pull: Teachable system
- Anxiety: Another thing to maintain
- Habit: Self-written spec files

**Observation**: Non-tech founders (P10, P11) vocalize **"visibility"** as top pain — not "scope drift" or "context loss". Это **5-я боль**, не покрытая в нашей исходной 4-pain frame. **Gap identified**.
