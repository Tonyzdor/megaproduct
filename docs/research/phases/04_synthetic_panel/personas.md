# Synthetic Personas (Phase 4.a)

17 персон, покрывающих матрицу разнообразия (8 осей): experience / stack / team-size / AI-ratio / client-type / geo / WTP / req-maturity.

Источники: desk voice_of_customer.md (Q1-Q42), hypothesis-testing needs H1-H12, ADR-002 требует diverse validation H1.

---

## PRIMARY: Solo vibe-coders (P01-P05)

### P01 — Alex, 32, Indie SaaS builder, solo
- **Experience**: 7 лет full-stack (React + Node), 1.5 года vibe-coding
- **Stack**: React, Node, Supabase, Tailwind; 4 activē side-проекта параллельно
- **Team-size**: solo (primary) + occasional contractor
- **AI-ratio**: 75–90% (Cursor primary, Claude Code secondary)
- **Client-type**: direct freelance + Stripe-продающий indie
- **Geo**: US (California)
- **WTP**: $10–30/mo на productivity tools
- **Req-maturity**: Notion doc на проект + inline-комменты в коде ("# don't touch, works")
- **Боли** (из desk): Q1 — Cursor "modifies code beyond specified requirements", Q4 — "add a button becomes add 5 pages"
- **Goals**: быстро ship → получать revenue → не тратить часы на post-AI cleanup
- **Testable behaviors**:
  - "Покажи 3 UI для requirement-management (list/tree/graph): какой предпочитаешь?" → H1
  - "Scope drift или context loss — что болит сильнее?" → H2/H3
  - "Willing to pay $10/mo за tool, который предотвращает Q4-поведение?" → H8
- **Forces of progress**: Push — Cursor scope-creep; Pull — структурированный spec с enforcement; Anxiety — очередной tool learn; Habit — Notion доки.

### P02 — Jordan, 28, Freelance full-stack, AI-first
- **Experience**: 4 года, 2 из них с Copilot+Cursor+Claude Code (AI-native)
- **Stack**: TypeScript, Next.js, Postgres
- **Team-size**: solo freelance, 3–5 клиентов одновременно
- **AI-ratio**: 85–95%
- **Client-type**: Upwork + Fiverr + direct referrals
- **Geo**: EU (Poland)
- **WTP**: $5–15/mo
- **Req-maturity**: Google Docs (клиенты присылают)
- **Боли**: scope creep — клиенты расширяют на midway, AI add features не от клиента, две накладывающиеся drifts
- **Goals**: защищать маржу; proof клиенту что "этого не было в brief"
- **Testable**:
  - "Как сейчас фиксируешь scope с клиентом?" → баseline workaround (H2/H3)
  - "Если бы был link к клиенту, показывающий scope, — это бы помогло?" → H для Guest Link (tworeqs feature)
  - "Hooks-based enforcement vs CLAUDE.md — какой подход лучше?" → H4

### P03 — Sam, 25, Junior full-stack, vibe-first
- **Experience**: 1.5 года (начал карьеру с AI-инструментами)
- **Stack**: React, Python, Flask
- **Team-size**: solo (первый год после junior job)
- **AI-ratio**: 95%+
- **Client-type**: side projects + contract work
- **Geo**: CIS
- **WTP**: <$5/mo (budget constraint)
- **Req-maturity**: никакой, всё "в голове"
- **Боли**: теряю что уже сделал (Q13 like "writes new as if never wrote previous")
- **Goals**: научиться контролировать AI, не бросать проекты на 20% готовности
- **Testable**:
  - "Где хранишь требования?" → H5 (Linear/Jira?)
  - "Готов ли платить за tool?" → H8
  - "Primary segment self-identify" → H7

### P04 — Kim, 41, Solo fullstack + mentor, senior
- **Experience**: 15 лет backend, последний год adaptation к AI
- **Stack**: Python, Go, PostgreSQL
- **Team-size**: solo, но менторит 3 juniors
- **AI-ratio**: 40–60% (selective)
- **Client-type**: contract work + own products
- **Geo**: US (Seattle)
- **WTP**: $20–50/mo
- **Req-maturity**: Linear issues + self-written spec-files в репо
- **Боли**: junior студенты делают AI-scope-creep, сам видит риски, хочет teachable workflow
- **Goals**: transferable system для juniors; спокойная работа без AI-chaos
- **Testable**:
  - "Git-native spec file vs SaaS?" → H12 (senior = традиционный скептик к cloud)
  - "Non-tree dependencies — реально >30%?" → H10
  - "Enforcement vs prompts" → H4 (senior особенно sensitive)

### P05 — Diego, 29, Freelance mobile, AI-assisted
- **Experience**: 5 лет iOS/Flutter, 8 мес с Cursor
- **Stack**: Swift, Flutter, Firebase
- **Team-size**: solo + occasional designer
- **AI-ratio**: 60–70%
- **Client-type**: agency + direct
- **Geo**: LATAM (Argentina)
- **WTP**: $5–10/mo
- **Req-maturity**: Figma + Notion
- **Боли**: AI в Flutter знает мало, custom scope constantly redefined
- **Goals**: стандартизация requirements process
- **Testable**:
  - "Mobile stack specifics — MCP integrations важны?" → H9
  - "Hard scope caps — valuable?" → H6

---

## SECONDARY: Team leads / small teams (P06-P09)

### P06 — Maya, 35, Indie SaaS team lead (team 4)
- **Experience**: 10 лет, 2 года с AI-ассистентами в команде
- **Stack**: Ruby on Rails, React
- **Team-size**: 4 (все vibe-coding)
- **AI-ratio**: 70%
- **Client-type**: own micro-SaaS (~$50K MRR)
- **Geo**: EU (Germany)
- **WTP**: $50–200/mo за team-tier
- **Req-maturity**: Linear + specs в репо
- **Боли**: team-members разбегаются в scope (не общается одинаково про requirements); AI-drift × 4 людей
- **Goals**: central source of truth для team
- **Testable**:
  - "Linear как RM work для team?" → H5 strong
  - "Team-level graph view value?" → H1 team context
  - "Enforcement на CI/CD уровне" → H4 extension

### P07 — Carlos, 38, Agency tech lead (team 8)
- **Experience**: 12 лет consulting, 1 год AI-integration
- **Stack**: .NET, Angular, Azure
- **Team-size**: 8 (mixed AI/traditional)
- **AI-ratio**: 30–50% (conservative)
- **Client-type**: B2B agency clients (финсектор)
- **Geo**: EU (Spain)
- **WTP**: $100+/user/mo
- **Req-maturity**: Jira + Confluence + formal specs
- **Боли**: клиенты фин-сектор требуют audit-trail → AI-scope-drift = compliance риск
- **Goals**: auditable AI-workflow для enterprise-клиентов
- **Testable**:
  - "Audit/compliance features — must-have?" → H за enterprise segment
  - "Jira integration?" → H5 extension
  - "Graph для compliance-visualization?" → H1 alt value prop

### P08 — Luna, 33, Startup CTO (team 3 engineers + 1 PM)
- **Experience**: 9 лет + ex-Google
- **Stack**: Go, TypeScript, Kubernetes
- **Team-size**: 4
- **AI-ratio**: 60%
- **Client-type**: own funded startup
- **Geo**: US (SF)
- **WTP**: $30–100/user/mo
- **Req-maturity**: Linear + PRD в Notion
- **Боли**: PM пишет 20-page PRD (Q16 pattern), инженеры — scope drift, disconnect
- **Goals**: closer alignment PM↔engineer↔AI
- **Testable**:
  - "Translator PRD → structured requirement?" → feature gap
  - "Graph для PM — UX accessible?" → H1 для non-tech users
  - "Hard caps для PM — приемлемо или barrier?" → H6

### P09 — Raj, 40, Contract dev → team lead transition
- **Experience**: 15 лет contract, последние 2 года собирает свою команду
- **Stack**: Full-stack Node + React
- **Team-size**: 2 contractors + self
- **AI-ratio**: 80%
- **Client-type**: hybrid (own product + contract)
- **Geo**: APAC (India)
- **WTP**: $20–50/mo для team
- **Req-maturity**: Google Sheets + markdown
- **Боли**: contractors работают через AI, quality inconsistent
- **Goals**: контроль quality без micro-management
- **Testable**:
  - "MCP-based review of AI output" → H9
  - "Linear-daemon pattern — знаком?" → S2 validation

---

## HIGH-VALUE: Non-tech founders (P10-P11)

### P10 — Sofia, 39, Non-tech solo founder
- **Experience**: 15 лет product management, 0 лет coding, 3 мес vibe-coding
- **Stack**: учится по ходу (React, Supabase guided)
- **Team-size**: solo + $100 вложено в дизайнера-контрактника
- **AI-ratio**: 100% (не может без AI)
- **Client-type**: own idea → trying to launch MVP
- **Geo**: US (NYC)
- **WTP**: $30–50/mo (не для кодинга, для visibility)
- **Req-maturity**: Notion (plain text, product manager style)
- **Боли** (из Q26): "no visibility into what was being worked on, no clear timelines"
- **Goals**: понять что происходит с кодом; не быть обманутой agency / AI
- **Testable**:
  - "Graph — слишком технично или наглядно?" → H1 non-tech UX
  - "Guest-link для visibility" → H для Guest Link feature
  - "Founder Translation Mode — ценно?" → H для Founder Translation

### P11 — Ethan, 45, Ex-VP Marketing non-tech founder
- **Experience**: 20 лет marketing, sold company, now bootstrapping
- **Stack**: никакого, полагается на vibe-coding
- **Team-size**: solo (+1 freelance developer через Upwork)
- **AI-ratio**: 100% для own code
- **Client-type**: own product
- **Geo**: UK
- **WTP**: $50–200/mo (higher budget, less price-sensitive)
- **Req-maturity**: никакой, discussions в Slack с freelancer
- **Боли**: freelancer → AI → код, но три layer inconsistency. Клиент-developer gap × AI gap.
- **Goals**: pre-commit visibility; что будет сделано до того, как будет потрачен час freelancer
- **Testable**:
  - "WTP scale" → H8
  - "Pre-commit scope lock" → feature idea

---

## EMERGING: AI-ethusiasts & specialists (P12-P13)

### P12 — Yuki, 27, AI/ML engineer + vibe-coder for tools
- **Experience**: 5 лет ML, 1 год tool-building через AI
- **Stack**: Python, FastAPI, LangChain
- **Team-size**: solo tool-maker
- **AI-ratio**: 50% (критически осознанный)
- **Client-type**: own tools + OSS
- **Geo**: APAC (Japan)
- **WTP**: $15–30/mo
- **Req-maturity**: GitHub Issues + Obsidian для design docs
- **Боли**: design docs в Obsidian, code в GitHub — не синхрон
- **Goals**: bridge между design и code через AI
- **Testable**:
  - "Obsidian-like graph для code requirements — knows/wants?" → H1 direct signal
  - "MCP как интерфейс" → H9 must-have
  - "Open source vs commercial" → business model signal

### P13 — Finn, 31, DevTools PM + vibe-coder
- **Experience**: 7 лет PM в devtools companies
- **Stack**: не пишет production, но делает prototypes через Cursor
- **Team-size**: solo для prototyping
- **AI-ratio**: 85%
- **Client-type**: own side projects + job
- **Geo**: US (Austin)
- **WTP**: $30–80/mo
- **Req-maturity**: Linear + Figma + Notion
- **Боли**: prototype scope drift; нужен structured handoff AI→engineers
- **Goals**: cleaner AI-prototype → engineering translation
- **Testable**:
  - "Handoff artifacts — ценность?" → feature idea
  - "Team vs solo features" → segment split

---

## ANTI-PERSONAS (P14-P15) — намеренно не-target

### P14 — Heinrich, 52, Enterprise solutions architect (NOT target)
- **Experience**: 25 лет enterprise Java, AI-skeptic
- **Stack**: Spring, Oracle, on-prem
- **Team-size**: architect в команде 50+
- **AI-ratio**: 5% (only for docs)
- **Client-type**: Fortune 500 client
- **Geo**: EU (Germany)
- **WTP**: нет (procurement делает, не он)
- **Req-maturity**: IBM DOORS, Jama Connect
- **Боли**: не верит AI для requirements
- **Goals**: avoid AI риск
- **Testable** (для filter):
  - "Интересна ли новая graph tool?" → должно быть NO, иначе наш pitch слишком generic

### P15 — Dr. Nora, 36, ML researcher (NOT target)
- **Experience**: 10 лет academia + industry ML
- **Stack**: Python, PyTorch
- **Team-size**: solo + collaborators
- **AI-ratio**: инструменты строит сама, не потребитель
- **Client-type**: academic + side consulting
- **Geo**: EU (Switzerland)
- **WTP**: <$10/mo, предпочитает OSS
- **Req-maturity**: LaTeX + Overleaf
- **Боли**: нет в нашей проблемной области
- **Goals**: ничего что мы можем решить
- **Testable**:
  - "Ресnantes ли для ML-workflow?" → должно быть NO

---

## OUTLIERS (P16-P17) — неожиданные сочетания

### P16 — Aria, 37, Ex-engineer → non-tech founder
- **Experience**: 12 лет Python, потом 5 лет product management в B2C
- **Stack**: умеет читать код, не пишет
- **Team-size**: solo (+ engineering contractor)
- **AI-ratio**: 80% (знает ловушки)
- **Client-type**: own startup
- **Geo**: US (Boston)
- **WTP**: $40–100/mo
- **Req-maturity**: Notion + Mermaid diagrams вручную
- **Боли**: знает что AI делает mistakes, но нет инструмента verify
- **Goals**: tool для "технически-грамотного non-tech founder"
- **Testable**:
  - "Graph — intuitive для тебя?" → "yes, я строю Mermaid сейчас" → H1 strong signal в этом edge-case
  - "Middle ground между founder и dev — сегмент?" → H7 segment split

### P17 — Kai, 24, Game dev + AI-first solopreneur
- **Experience**: 3 года Unity game dev, 1.5 года vibe-coding web-tools
- **Stack**: C# для игр, React для tools
- **Team-size**: solo
- **AI-ratio**: 95%+
- **Client-type**: game monetisation (digital goods)
- **Geo**: US (Seattle)
- **WTP**: $10–25/mo
- **Req-maturity**: Trello + sticky notes
- **Боли**: два стека (Unity + React) → AI постоянно mixes patterns
- **Goals**: stack-aware scope control
- **Testable**:
  - "Cross-stack requirement model — realistic?" → edge case H10

---

## Матрица разнообразия (sanity check)

| Axis | Range covered |
|------|---------------|
| Experience | Junior (P03), Mid (P01, P02, P05, P09, P13, P17), Senior (P04, P06, P07, P08, P11, P12, P16), Old-guard (P14, P15) |
| Tech stack | Web FS (P01, P02, P06, P08, P09, P13), Mobile (P05, P17 partial), Backend (P04), ML/AI (P12, P15), Enterprise (P07, P14), Non-tech (P10, P11) |
| Team-size | Solo (P01-P05, P10-P13, P16, P17), Small team (P06, P08, P09), Agency (P07), Enterprise (P14), Academic solo (P15) |
| AI-ratio | 100% (P10, P11), 95% (P03, P17), 80-90% (P01, P02, P09, P13), 60-70% (P05, P08), 40-60% (P04, P06), <30% (P07, P14, P15), self-builder (P12) |
| Geo | US (P01, P04, P10, P13, P16, P17), EU (P02, P06, P07, P11, P14, P15), CIS (P03), LATAM (P05), APAC (P09, P12) |
| WTP | <$5 (P03), $5-15 (P02, P05, P17), $15-30 (P01, P12, P13), $30-50 (P04, P09, P10, P16), $50-100 (P08, P11), $100+ (P07), N/A (P14, P15) |
| Req-maturity | Нет (P03, P10), Plain doc (P02, P05, P11), Notion/Linear (P01, P04, P06, P08, P13, P12), Formal (P07, P14) |
| Client-type | Direct freelance (P01, P02, P05, P09), Agency (P07), Own product (P04, P06, P08, P10, P11, P17), Academic (P15) |

✅ Все 8 осей имеют ≥3 различных значения. Target primary segment (solo vibe-coders) составляет 5/17 ≈ 29% — достаточно.

## Следующий шаг

Phase 4.b: прогнать `synthetic-interview` skill на этих персонах с фокус-вопросами H1–H12. Особое внимание:
- **H1 мокап-preference** (list/tree/graph) — критично
- **H7 segment validation** — Solo vs team vs non-tech ranking
- **H10 non-tree dependencies** — конкретные проекты персон
- **H12 Git-native vs SaaS** — determinant of business model

**Anti-persona (P14, P15)** — если резонируют с нашим pitch → сигнал что messaging слишком generic.
**Outlier (P16, P17)** — если дают неожиданные insights — добавят нюансы.
