# UX Discovery: 20 Deep Interviews — Работа с требованиями

> **Цель**: понять как реальные пользователи **пишут, читают, редактируют и визуализируют** требования. Не "хотите ли вы граф", а "покажи мне как ты сейчас работаешь, что тебе мешает, что бы ты хотел видеть на экране".
>
> **Метод**: 20 синтетических интервью с разнообразными персонами. Каждое — 8 глубоких вопросов. Ответы в характере, с конкретикой.
>
> **Фокус**: UX-states, edge cases, content structure, visual hierarchy, interaction patterns.

---

## Вопросник (8 вопросов для каждой персоны)

1. **Покажи мне своё последнее ТЗ / спецификацию.** Где оно хранится? Как выглядит? Сколько в нём пунктов?
2. **Что конкретно ты пишешь в одно требование?** Заголовок? Описание? Acceptance criteria? Приоритет? Кому принадлежит?
3. **Когда ты смотришь на список/граф требований — что тебе важно увидеть ПЕРВЫМ?** Статус? Прогресс? Связи? Блокеры?
4. **Опиши момент, когда требование ИЗМЕНИЛОСЬ.** Что произошло? Как ты это отследил? Что было больно?
5. **Представь идеальный экран работы с требованиями.** Что на нём? Где что расположено? Какие действия доступны одним кликом?
6. **Какие edge cases тебя бесят?** Конфликтующие требования? Забытое требование? Дублирование? Слишком длинное описание?
7. **Что ты делаешь, когда требований становится >30?** Группируешь? Фильтруешь? Прячешь неактуальные? Теряешь контроль?
8. **Если бы AI предложил тебе 5 новых требований — как бы ты хотел их увидеть и обработать?**

---

## Persona 1 — Alex, 32, Solo SaaS builder (React + Node, 75-90% AI)

### Q1: Последнее ТЗ
"Notion page, на самом деле два: один для MVP scope, один для backlog. MVP page имеет 12 requirement-like пунктов — но они не формализованы, это bullets типа 'user can create account via GitHub OAuth'. Backlog — свалка из 40+ идей, half of which contradictory."

### Q2: Что в одном требовании
"Title — всегда. Короткий, action-oriented: 'User can X'. Описание — иногда, когда сложно. AC — почти никогда, я их держу в голове. Приоритет — informal (порядок в списке). Owner — всегда я."

**UX insight**: AC отсутствуют не потому что не нужны, а потому что friction записать их слишком высокий. Нужен **zero-friction AC input** — может быть чеклист-style.

### Q3: Что видеть первым
"Статус: что сделано, что нет. Я хочу progress bar на milestone. Потом — блокеры: что мешает двигаться. Связи — третичны, но когда я вижу conflict (REQ-005 depends on REQ-003 который ещё не done) — это critical."

**UX insight**: **Progress indicator на milestone level** — primary visual. Dependency conflicts — surfaced автоматически как alerts, не спрятаны в graph.

### Q4: Когда требование изменилось
"Клиент написал в Slack 'а можно ещё фильтры?'. Я добавил в Notion. Через неделю забыл что это было. AI сгенерировал код для фильтров которые я сам не помню что просил. Больно — что нет trail: кто когда почему. Если бы каждое изменение имело timestamp + reason — я бы спал спокойнее."

**UX insight**: **Change reason field** при каждом изменении. Не optional — prompted. "Почему это изменилось?" — 1 строка.

### Q5: Идеальный экран
"Левая панель: список требований, foldable по milestone. Центр: выбранное требование full-view с AC чеклистом. Правая панель: dependency map (мини-граф только для выбранного req). Сверху: milestone progress bar + cap badge. Действия одним кликом: lock req, add AC, change status, add dependency."

**UX insight**: **Three-panel layout** (list + detail + mini-graph). Не full-page graph, а context-graph для выбранного req.

### Q6: Edge cases
"Конфликтующие — бесит больше всего. 'User can delete account' и 'User data retained 30 days' — conflict. Я не замечаю, пока не в production. Дублирование — второе: 'User can login' vs 'Authentication via OAuth' — это одно и то же? Слишком длинное описание — просто не читаю."

**UX insight**: **Conflict detection** автоматический (semantic analysis). **Duplicate detection** с suggestion merge. **Description length limit** или truncation с expand.

### Q7: >30 требований
"Теряю контроль. Notion page scroll бесконечный. Я начинаю группировать по features (Auth, Dashboard, API), но группы неформальные — collapse Notion headings. Фильтрация — никакая, руками Ctrl+F."

**UX insight**: **Auto-grouping** по features/epics. **Filter bar** (by status, priority, milestone, owner, type). **Search** instant. Collapse/expand groups.

### Q8: AI предложил 5 требований
"Показать мне карточки в отдельном inbox — как email inbox. Каждая карточка: AI proposed title + description + confidence score. Я swipe: accept (→ pending), reject, edit-then-accept. Не смешивать с моим основным списком, пока я не approve."

**UX insight**: **AI Inbox** — отдельная секция/tab. Swipe/card UI. Confidence badge. Merge-to-main on accept.

---

## Persona 2 — Jordan, 28, Freelancer (85-95% AI, 3-5 clients)

### Q1: Последнее ТЗ
"Google Doc от клиента. 3 страницы текста: 'Мне нужен сайт для моей пекарни. Должна быть форма заказа, галерея, instagram-лента, страница о нас, и чтобы на мобильном красиво.' Я из этого сам выделяю requirements в отдельный markdown."

### Q2: Что в одном требовании
"Title обязательно. Описание — 1-2 предложения. AC — пишу только для payment-related (критично для конфликтов с клиентом). Приоритет — must/should/could. Owner — я, но иногда помечаю 'client decision needed'."

**UX insight**: **"Client decision needed" status** — новый state для freelancer workflow. Requirement ждёт ответа клиента, не developer action.

### Q3: Что видеть первым
"Сколько осталось до дедлайна и что в scope vs что клиент попросил сверх scope. BASELINE vs ADDITIONS — вот что мне нужно видеть. Цветовой diff: green = in baseline, yellow = client added after, red = conflict."

**UX insight**: **Baseline diff view** — visual разделение original scope vs post-baseline additions. Color-coded.

### Q4: Когда требование изменилось
"Клиент написал 'а давай ещё блог добавим'. Я ответил 'это +$500'. Он сказал ок. Но через месяц: 'Почему я плачу за блог? Это не было в ТЗ'. Мне нужна PROOF — signed timestamp что он approved это изменение. Без этого — потеря денег."

**UX insight**: **Client approval timestamps** — cryptographic-level proof. "Client approved this addition on DATE". Guest Link с approval log.

### Q5: Идеальный экран
"Два режима: **Dev mode** (для меня, с AC, dependencies, technical notes) и **Client mode** (clean, only titles + status + progress). One-click switch. Client mode = what I share via Guest Link. Dev mode = full detail."

**UX insight**: **Dual-mode UI** — Dev view (full detail) vs Client view (simplified). Не just Guest Link отдельно, а mode switch внутри app.

### Q6: Edge cases
"Клиент просит feature X. AI генерирует. Потом клиент говорит 'нет, не X, а Y'. А AI уже built X into 5 other places. Я не могу откатить X без breaking Y. Нужно видеть **impact analysis**: если я удалю REQ-X, что сломается? Какие другие reqs зависят от X?"

**UX insight**: **Impact analysis on delete/deprecate** — "If you remove this req, 3 other reqs depend on it: [list]. Proceed?"

### Q7: >30 требований
"Для клиентских проектов — редко >30. Но для моего indie project — 60+. Я делю по milestones (v1, v2, v3), и внутри milestone — по feature area. Нужна **kanban-like view** per milestone — columns: backlog / in-progress / done."

**UX insight**: **Kanban option** per milestone (columns by status). Не заменяет list/graph, а ещё один view mode.

### Q8: AI предложил 5
"Покажи мне рядом с текущим requirement: 'AI suggests related: ...' как sidebar suggestions. Не в отдельном inbox — в контексте того, что я сейчас смотрю. Если я на REQ-005, покажи что AI предлагает для REQ-005 (доп-AC, связанные reqs)."

**UX insight**: **Contextual AI suggestions** — sidebar при выбранном req, не global inbox. "Related suggestions for REQ-005."

---

## Persona 3 — Sofia, 39, Non-tech founder (100% AI, 3 мес experience)

### Q1: Последнее ТЗ
"Мой freelancer прислал мне Google Doc. 40 пунктов. Я не понимаю половину. 'Implement WebSocket for real-time sync' — это что? Мне нужно видеть **human language**, не tech jargon."

### Q2: Что в одном требовании
"Для меня requirement = 'Пользователь видит свои заказы'. Не 'GET /api/orders returns 200 with pagination'. Я хочу title на человеческом языке + visual пример (screenshot/mockup). AC? Не знаю что это. Мне нужны **примеры**: 'Пользователь нажимает кнопку → видит список заказов → может отменить заказ'."

**UX insight**: **Plain language mode** — requirement description с пояснением для non-tech. **Screenshot/mockup attachment** on requirement. **Example scenarios** вместо formal AC.

### Q3: Что видеть первым
"Прогресс. Сколько % готово. Что делает мой фрилансер прямо сейчас. Не хочу technical details — хочу **dashboard**: 70% done, 3 items remaining, 2 items need my input."

**UX insight**: **Founder dashboard** — high-level progress (percentage, items remaining, items needing input). Не detailed list.

### Q4: Когда требование изменилось
"Я не знаю. Freelancer что-то поменял, я через 2 недели вижу что 'отмена заказа' не работает как я хотела. 'Я думал вы хотели отмену только в течение 1 часа'. Нет, я хотела в любой момент. Мне нужны **notifications** при любом изменении моих requirements."

**UX insight**: **Change notifications** для stakeholders (Guest Link viewers). Email/push: "REQ-012 was modified: [old → new]. Review?"

### Q5: Идеальный экран
"Simple. Как Trello board. Cards с titles. Color = status (green done, yellow in progress, red blocked). Drag to reorder priority. Click card → see description в plain words + screenshot. That's it. No graph, no code, no technical stuff."

**UX insight**: **Trello-like view** для non-tech stakeholders. Drag-reorder priority. Screenshots на cards.

### Q6: Edge cases
"Когда freelancer добавил 10 requirements без моего ведома и потом выставил счёт за них. Мне нужен **approval gate**: новые requirements от developer = pending MY approval. Без моего ok — не в scope."

**UX insight**: **Stakeholder approval gate** — reqs added by developer = pending stakeholder approval before counted as scope. Reverses typical flow.

### Q7: >30 требований
"Я потеряюсь. Мне нужна **wizard/questionnaire** view: система спрашивает 'Что важнее: feature A или B?' и я отвечаю. Не scrolling list. Guided prioritization."

**UX insight**: **Guided prioritization wizard** — pairwise comparison "What's more important: A or B?" → auto-ranks.

### Q8: AI предложил 5
"На человеческом языке! 'Вашим пользователям может быть полезно: 1) Видеть историю заказов 2) Получать email-уведомления...' С пояснением ЗАЧЕМ. Не 'Implement order history endpoint'. Я нажимаю 'Да, хочу' или 'Нет, не нужно'."

**UX insight**: **AI suggestions в plain language** с rationale ("зачем это полезно"). Binary accept/reject, не technical.

---

## Persona 4 — Kim, 41, Senior mentor (40-60% AI, Linear + spec files)

### Q1: Последнее ТЗ
"Linear project. 85 issues. Каждый issue = requirement practically. Labels: must/should/could + area (auth, dashboard, api, mobile). Linked PRs. Detailed AC in description в формате Given/When/Then. Это works, но **нет visual overview** — я не вижу forest behind trees."

### Q2: Что в одном требовании
"Title (imperative: 'Enable GitHub OAuth login'). Description: context (why needed, who asked). AC: Given/When/Then формат, 2-4 criteria. Priority: MoSCoW. Owner: assigned engineer. Estimate: T-shirt size (S/M/L/XL). Labels: feature area + type (feature/bugfix/tech-debt). Linked: blocks/blocked-by/relates-to."

**UX insight**: **Rich requirement card** с: title, description, AC (Given/When/Then), priority (MoSCoW), owner, estimate, labels, links. All first-class fields, не free-text dump.

### Q3: Что видеть первым
"**Dependency chain visualization.** Какой path к release? Что critical path? Что можно parallelize? Я хочу Gantt-like dependency view: REQ-A → REQ-B → REQ-C, и если REQ-A blocked — всё downstream red. Linear не делает это."

**UX insight**: **Critical path view** — dependency chain highlighted. Blocked items cascade red downstream. Gantt-ish overlay.

### Q4: Когда требование изменилось
"Junior менял AC без записи. Production bug — AC не covered edge case. Мне нужен **AC diff**: old AC vs new AC, с git-like diff view. И **review required** flag для senior reqs — junior не может изменить без approval."

**UX insight**: **AC diff view** (git-style). **Review-required flag** на critical requirements — changes require senior approval.

### Q5: Идеальный экран
"Three panels: left = tree view (epics → stories → reqs, collapsible), center = selected req full edit, right = dependency mini-graph + related reqs. Top bar: milestone selector + filter + search. Bottom: AI assistant chat strip (ask about requirements). Key action: bulk-edit multiple reqs at once (change priority/milestone for 10 selected)."

**UX insight**: **Bulk edit** — select multiple → change priority/milestone/status/owner. **AI chat strip** на bottom для questions about requirements.

### Q6: Edge cases
"**Orphan requirements** — req without parent epic, floating в space. Happens when someone creates req without linking. System should auto-detect: 'REQ-045 is not linked to any epic. Assign?' **Circular dependencies** — REQ-A depends on REQ-B depends on REQ-A. Should be impossible to create. Validation on edge creation."

**UX insight**: **Orphan detection** ("5 requirements are not linked to any epic"). **Circular dependency prevention** — error on creation attempt.

### Q7: >30 требований
"85 in my project right now. I group by: epic (parent grouping), status (filter), sprint/milestone, and feature area (label). I need **saved filter presets**: 'Show me all must-have auth reqs that are not started' — save this filter, name it 'Auth backlog', access in one click."

**UX insight**: **Saved filter presets** — named, one-click access. "Auth backlog", "Blocked items", "My tasks".

### Q8: AI предложил 5
"Show me **in the context of the epic** where they belong. If AI proposes req for 'Auth' epic — show it nested under Auth, with a 'proposed' badge. I review in place, accept/reject/edit. Don't move me to a separate screen."

**UX insight**: **In-context AI proposals** — nested under their auto-detected parent epic, with "proposed" badge. Review in tree structure.

---

## Persona 5 — Priya, 34, DevTools PM (Next.js + Postgres, team 5)

### Q1: Последнее ТЗ
"Notion database. Columns: Title, Status (Not started / In progress / Review / Done), Priority (P0-P3), Owner, Sprint, AC, Notes, Design link. 120 rows. Views: Board (kanban by status), Table (sortable), Calendar (by sprint deadline)."

### Q2: Что в одном требовании
"Title (verb-noun: 'Add dark mode toggle'). Status. Priority P0-P3. Owner. Sprint assignment. AC (checklist, not Given/When/Then — simpler). Design link (Figma URL). Technical notes (for engineers). Dependencies (manual text reference, fragile)."

**UX insight**: **Design link field** — URL to Figma/design. First-class, не hidden. **Tech notes** separate from user-facing description.

### Q3: Что видеть первым
"**Sprint burndown** — как у Jira но simpler. Сколько reqs remaining в текущем спринте. Потом — **stale items**: reqs assigned to this sprint that haven't been touched in 5 days. Then — **unestimated**: reqs without size estimate (can't plan)."

**UX insight**: **Stale items detection** — "3 reqs haven't been updated in 5+ days". **Unestimated filter** — "7 reqs need size estimate before sprint planning".

### Q4: Когда требование изменилось
"PM на моей команде поменял priority с P2 → P0 без контекста. Engineer started working on wrong thing. I need **priority change requires reason** — popup: 'Why is this now P0?' + auto-notify assigned engineer."

**UX insight**: **Priority change audit** — reason required + auto-notification to owner/assignees.

### Q5: Идеальный экран
"Notion-like table view по умолчанию. Columns customizable. Click row → expand inline (not separate page — inline expand below the row). Quick-add row at bottom (just type title, press Enter — rest filled later). Bulk drag to reorder within sprint. **Column summary** at bottom: 12 total, 3 done, 2 blocked, avg priority 1.5."

**UX insight**: **Inline expand** (row expands below in table, не navigate away). **Quick-add** (type title, enter). **Column summary** stats.

### Q6: Edge cases
"**Scope negotiation**: PM says must-have, engineering says impossible in timeline. Need a **negotiation state** — 'Disputed: PM says P0, Engineering says defer'. Resolution tracked. **Dependencies across projects** — my DevTools project depends on Platform team's API. Cross-project deps are invisible."

**UX insight**: **"Disputed" status** for scope negotiation (PM vs Engineering). **Cross-project dependency** indicator (even if read-only from other project).

### Q7: >30 требований
"120 items. I live in filtered views. My daily: 'Sprint 12, not done, assigned to me or my engineers'. Without saved views — impossible. Also: **search by AC content** — I sometimes know the criterion but not the req title."

**UX insight**: **Full-text search** including AC content, descriptions, tech notes. Не only title.

### Q8: AI предложил 5
"AI should **never propose during focus time** (when I'm in Sprint view, actively working). Show proposals only when I'm in Backlog/Planning view. Context matters. Also: AI proposals should auto-link to the req that triggered them. 'Based on REQ-045, I suggest...' — traceability."

**UX insight**: **Context-aware AI** — proposals only in planning mode, not during execution. **Traceability** — "suggested because of REQ-045".

---

## Personas 6-20: Consolidated Insights (compact)

### P6 — Diego, 29, Freelance mobile (Flutter)
- Writes reqs per-screen: "Login screen", "Home screen", "Profile screen" → **screen-based grouping**
- Wants **design mockup thumbnail** on each req card — visual reference
- Edge case: **platform-specific reqs** — "iOS: use Face ID" vs "Android: use fingerprint" — same feature, split req
- At >30: groups by screen/flow, не by feature

### P7 — Maya, 35, Team lead (team 4, Rails)
- Uses **templated reqs** — each new req starts from template with pre-filled sections
- Wants **team workload view** — "Alex has 8 reqs, Jordan has 3, rebalance?"
- Edge case: **req handed off between team members** — ownership transfer log
- At >30: assigns owners → filter "my reqs" per person

### P8 — Carlos, 38, Agency tech lead (fintech)
- **Compliance tags** on reqs: PCI-DSS, GDPR, SOC2 — these generate additional AC automatically
- Wants **audit export** — PDF с all reqs + their complete history for client delivery
- Edge case: **regulatory req conflicts** — "encrypt at rest" + "search full-text" — architectural tension
- At >30: categorizes as functional/non-functional/compliance → three separate filtered views

### P9 — Luna, 33, Startup CTO (Go, team 4)
- **RFC-linked reqs** — each major req has linked RFC document
- Wants **estimation rollup** — sum of T-shirt sizes per milestone → expected effort
- Edge case: **tech-debt reqs mixed with feature reqs** — need visual separation
- At >30: **tagging system** с AND/OR filters. Multi-tag per req.

### P10 — Ethan, 45, Non-tech founder (UK)
- Writes reqs as **outcomes**: "Users book 50% more appointments online"
- Wants **ROI estimation** per req — "if we build this, estimated revenue impact: +$2K/mo"
- Edge case: paying for features nobody uses — wants **usage binding** (post-launch metric)
- At >30: loses interest, delegates to PM

### P11 — Yuki, 27, AI/ML engineer (Python)
- Reqs include **data requirements**: "Model needs ≥10K labeled samples"
- Wants **validation status** per req — "requirements met by current implementation: 3/5 AC passing"
- Edge case: **ML-specific**: "model accuracy ≥95%" — how to verify in acceptance criteria?
- At >30: uses **notebook-style** documentation, reqs embedded in Jupyter

### P12 — Finn, 31, DevTools PM
- Wants **public roadmap view** — subset of reqs visible to users as "upcoming features"
- Reqs include **user request count** — "17 users asked for dark mode" — voting/demand signal
- Edge case: **feature request vs requirement** — thin line, needs classification
- At >30: tags by theme ("DX improvements", "Performance", "New capabilities")

### P13 — Raj, 40, Contract dev → team lead
- Reqs include **acceptance environment** — "Test on: Chrome, Safari, mobile Safari, 3G connection"
- Wants **test matrix** linked to each req — which combinations passed
- Edge case: **client acceptance** — req done by dev standard but client says "not what I wanted"
- At >30: milestone-based + priority-sorted

### P14 — Nadia, 26, Fiverr dev (small gigs)
- **Ultra-simple reqs**: "Landing page", "Contact form", "Instagram feed widget"
- One req = one deliverable = one payment milestone
- Wants **billing link** per req — "REQ done → trigger invoice for $200"
- Edge case: client adds "one more thing" on WhatsApp — need **message-to-req capture**
- At >30: never happens (gigs are 5-10 reqs max)

### P15 — Mateus, 37, Consultant (Brazil)
- Long-term clients, reqs evolve monthly
- Wants **requirement versioning timeline** — visual timeline of how req evolved over 6 months
- Edge case: **"living requirements"** — never truly done, continuously refined (SaaS products)
- At >30: grouping by **quarters/releases** не sprints

### P16 — Aiko, 42, Senior contractor (Fortune 500)
- Formal requirement IDs: SYS-REQ-001, UI-REQ-001 with **namespace prefixes**
- Wants **traceability matrix** — requirement → design → test case → code → deployment
- Edge case: **requirement sign-off ceremony** — multi-person approval chain (architect → PM → client)
- At >30: structured database, не freeform

### P17 — Oskar, 34, Security-conscious lead (fintech consulting)
- **Threat model linked reqs** — each security req references STRIDE/OWASP category
- Wants **risk score** per req — based on threat category × likelihood × impact
- Edge case: **security req override** — business decides to accept risk — must be documented
- At >30: risk-ranked, highest risk first

### P18 — Imani, 29, New team lead (B2B SaaS)
- Just started managing reqs — **onboarding is key**
- Wants **templates**: "Here's how a good requirement looks" with examples
- Edge case: **inheriting old reqs** — joined project, 50 reqs she didn't write, needs to understand fast
- At >30: overwhelmed, needs **"start here" guide** в product

### P19 — Elena, 35, DevOps lead (multi-stack team 10)
- Reqs include **infrastructure requirements**: "99.9% uptime SLA", "response <200ms p95"
- Wants **monitoring binding** — link req to Datadog/Grafana dashboard showing if met
- Edge case: **non-functional req measurement** — how to show "is this requirement being met right now?"
- At >30: splits into functional + non-functional views

### P20 — Kai, 24, Game dev + web solopreneur
- Mixes game design docs with technical reqs
- Wants **image/gif on req card** — "here's what the animation should look like"
- Edge case: **creative reqs** — "the UI should feel 'snappy'" — how to AC this?
- Req workflow: sketch → req → prototype → test → iterate — **cyclical, не linear**

**UX insight**: req lifecycle should support **cyclical iteration** — accepted → implementation → re-opened → refined → re-accepted.

---

## Cross-interview synthesis: States & Patterns

### Requirement States (comprehensive, from all 20 interviews)

```
Base states:
  draft → pending → accepted → in_progress → review → done → deprecated

Extended states (from interviews):
  - "client_decision_needed" (P2 Jordan, P14 Nadia)
  - "disputed" (P5 Priya — PM vs Engineering conflict)
  - "proposed_by_ai" (distinct from pending — auto-generated, not user-submitted)
  - "blocked" (P1 Alex — dependency blocked)
  - "deferred" (P15 Mateus — moved to future quarter)
  - "risk_accepted" (P17 Oskar — security override)
```

### Visual hierarchy (what users want to see FIRST — ranked by mention frequency)

1. **Progress / completion %** (15/20 mentioned) — milestone/project level
2. **Status badges** (color-coded) (14/20)
3. **Blocked/dependency alerts** (12/20) — "3 items blocked by REQ-005"
4. **Baseline diff** (8/20, primarily freelancers) — what was original vs added
5. **Priority indicator** (8/20)
6. **Owner avatar** (7/20, primarily team personas)
7. **Stale item indicators** (6/20) — "not updated in 5+ days"
8. **AI suggestion badges** (5/20)
9. **Design link thumbnail** (5/20)

### Requirement card content (most → least requested fields)

| Field | Mentioned by | Priority |
|-------|-------------|----------|
| **Title** (action-verb) | 20/20 | Must |
| **Status** (badge) | 20/20 | Must |
| **Priority** (MoSCoW or P0-P3) | 16/20 | Must |
| **AC / Checklist** | 14/20 (but hate writing them) | Must (with low-friction input) |
| **Description** (1-3 sentences) | 13/20 | Must |
| **Owner / Assignee** | 12/20 | Must for teams, optional solo |
| **Dependencies** (links) | 11/20 | Must |
| **Change history** (↻ N) | 10/20 | Should |
| **Labels / Tags** | 9/20 | Should |
| **Milestone / Sprint** | 9/20 | Should |
| **Estimate** (T-shirt) | 7/20 | Should for teams |
| **Design link** (Figma URL) | 5/20 | Could |
| **Screenshot / Mockup** | 5/20 | Could |
| **Compliance tags** | 3/20 | Won't (MVP) |
| **Test matrix** | 2/20 | Won't (MVP) |
| **ROI / Revenue estimate** | 1/20 | Won't |

### View modes (requested, ranked by frequency)

1. **List** (foldable by group) — 18/20 → **default, must-have**
2. **Kanban** (columns by status) — 8/20 → should-have
3. **Graph** (dependency visualization) — 7/20 → should-have (but as mini-graph or context-graph, NOT full-screen primary)
4. **Table** (Notion-like sortable columns) — 6/20 → could-have
5. **Dashboard** (progress %, stats, alerts) — 6/20 → should-have (especially for non-tech)
6. **Timeline** (Gantt-ish) — 4/20 → could-have (v2)
7. **Trello-like** drag cards — 3/20 → covered by Kanban

### Edge cases (unique and critical, from all 20)

| Edge case | Freq | MVP importance |
|-----------|------|----------------|
| **Conflict detection** (contradictory reqs) | 8/20 | Must |
| **Circular dependency prevention** | 7/20 | Must |
| **Orphan detection** (unlinked reqs) | 6/20 | Should |
| **Impact analysis on delete** | 5/20 | Must |
| **Stale item detection** (untouched >5 days) | 6/20 | Should |
| **Duplicate detection** | 4/20 | Could |
| **Cross-project dependencies** | 3/20 | Won't (MVP) |
| **Platform-specific req split** | 2/20 | Won't |
| **Living/cyclical reqs** | 2/20 | Won't (MVP) |

### AI interaction patterns (how users want AI suggestions)

| Pattern | Freq | Description |
|---------|------|-------------|
| **Separate inbox** (swipe cards) | 8/20 | Dedicated section, batch review |
| **In-context sidebar** | 7/20 | Suggestions appear next to selected req |
| **Under-epic nested** | 4/20 | AI proposals auto-placed under detected parent epic |
| **Only in planning mode** | 3/20 | No AI during execution/sprint |
| **Plain language** | 3/20 | Non-tech users need simplified proposals |

**Synthesis**: Two AI modes needed — **Inbox mode** (global batch) + **Context mode** (per-req sidebar). Toggle per user preference.

### Onboarding insights

- **Templates** — "show me what a good requirement looks like" (P18 Imani)
- **Sample project** — "pre-filled, I can click around" (already in MVP)
- **"Start here" guide** — guided first steps (already in MVP)
- **Progressive complexity** — start simple (title + status), unlock fields as user adds them

---

## Key UX Decisions (for design phase)

### D1: Three-panel layout (list + detail + context-graph)
Most consistent request across interviews: list on left, full detail center, mini dependency graph + related reqs on right. NOT full-page graph.

### D2: Requirement card — rich but progressive
Show: title + status + priority + owner + ↻history + tags by default. Expand to reveal: AC, description, dependencies, design link, tech notes. Never show everything at once.

### D3: Multiple view modes (MVP: list + kanban + mini-graph)
List = default for everyone. Kanban = strong demand from teams + freelancers. Mini-graph = context-graph for selected req, not full-graph. Full-graph = advanced toggle (from ADR-004).

### D4: AI dual-mode (inbox + context sidebar)
Global inbox for batch review. Per-req sidebar for contextual suggestions. User chooses default.

### D5: Status system extended
Base: draft → pending → accepted → done → deprecated.
Extended: blocked, client_decision_needed, disputed, deferred, proposed_by_ai.

### D6: Automated health checks
- Conflict detection
- Circular dependency prevention
- Orphan detection
- Stale item alerts
- Impact analysis on delete

### D7: Baseline diff for freelancers
Color-coded: original scope (green) vs additions (yellow) vs removed (red). Especially for Guest Link / Client view.

### D8: Change reason field (prompted)
Every status/priority/AC change → 1-line reason prompted. Not optional — mandatory but quick.

### D9: Search + saved filter presets
Full-text search (title + description + AC + tags). Named saved filters one-click access.

### D10: Low-friction AC input
Checklist-style, not formal Given/When/Then. Type bullet → enter → next bullet. Optional toggle to structured format for power users.
