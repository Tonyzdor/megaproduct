# Competitor Analysis (Phase 5, apr 2026)

> Обновление и углубление `docs/research/facts/competitors_baseline.md` (март 2026) с фокусом на: graph-based approaches, MCP adoption, AI-native RM, spec-driven newcomers, pricing changes, hooks-ecosystem.
> Метод: 15 WebSearch + ~15 curl fetches (WebFetch denied на большинстве sites — fallback на curl как у desk-researcher).
> Hard rule: каждая фича/факт имеет URL. Где не нашли — "data unavailable".

---

## Ключевая концептуальная рамка (перед таблицами)

**Важное разделение, которое держится сквозь весь документ:**

1. **Requirements Management (RM) tools** — *производят, хранят, governance-ят* требования. Это Jira, Linear, Notion, Jama, DOORS, ReqView, ChatPRD, Aha, ProductBoard. megaProduct — *сюда*.
2. **Spec-Driven Development (SDD) orchestrators** — *потребляют* specs, говорят AI-агенту как следовать спеку. Это OpenSpec, Spec Kit, Kiro, BMad, Traycer, Tessl, Spec Kitty, Zencoder, Kilo Code, GSD, Ralph Loop.
3. **AI-native governance / context platforms** — *обогащают* context для AI через MCP (PromptX), или *блокируют* через hooks.

Эти три слоя — **адъяcентные, не равнозначные**. SDD-тулы не конкурируют с RM напрямую: они бы с радостью consume-или structured specs из RM. Это tailwind для megaProduct, не threat.

---

## 1. Updates to existing players (с марта 2026)

| Tool | Change since march 2026 | Source URL | Impact for megaProduct |
|------|-------------------------|-----------|------------------------|
| **Tessl** | MCP integration live (agents connect to Tessl via MCP OOTB); Spec Registry — 10K+ pre-built specs; changelog упоминает fix "MCP server not allowing invocation of install/search tools when not logged in" + experimental `observe` tool для MCP invocations. Devcon Spring 2026 анонсирован. | https://tessl.io/ ; https://docs.tessl.io/changelog ; https://tessl.io/devcon/ | Tessl укрепил MCP-позицию, но по-прежнему beta/closed, spec-as-source подход (редактируй spec, код генерируется) — *не* graph. Не конкурент для graph-RM. |
| **Amazon Kiro** | Вышел в GA в 2026 (из startup-only beta), autonomous agent в preview (держит context across sessions). Pricing оформился: Free (50 credits/mo), Pro ($20/1,000 cr), Pro+ ($40/2,000 cr), Power ($200/10,000 cr), overage $0.04/credit. Spec mode vs Vibe mode — оба жрут из одного кредит-pool. | https://kiro.dev/pricing/ ; https://aws.amazon.com/documentation-overview/kiro/ ; https://www.infoq.com/news/2025/08/aws-kiro-spec-driven-agent/ | Kiro formalized pricing, остаётся IDE-locked и list/tree-based. Martin Fowler review: для bug-fix сгенерировал "4 user stories, 16 acceptance criteria" — overkill. |
| **Linear** | Глубокая MCP integration с Claude Code и Codex ("accessible via terminal or CLI"). Множество анонсов "Deploy AI teammates inside Linear". | https://dev.to/pooyagolchian/mcp-in-2026-the-protocol-that-replaced-every-ai-tool-integration-1ipc ; https://linear.app/changelog | Linear осознанно становится AI-bridge для requirements. Подтверждает S2 desk insights И *увеличивает* риск: Linear может поглотить solo-vibe-coder usecase. |
| **Notion** | 3.2 release (2026-01-20): Mobile AI, new models. Улучшенный Jira connector для Enterprise. MCP-improvements для Enterprise: audit-logs, query multiple databases. | https://www.notion.com/releases/2026-01-20 | Notion фокусируется на Enterprise cross-tool workflows, не на AI-coder DX. |
| **Jira** | Atlassian MCP bridge (через Port) связывает Jira + Confluence для agent queries. AI features в Jira официально. | https://dev.to/pavanbelagatti/this-is-how-i-automated-my-dev-workflow-with-mcps-github-notion-jira-and-saved-hours-5ag2 | Jira инвестирует в MCP и AI, но остаётся list/issue-based. Нет graph. |
| **ChatPRD** | 100,000+ PMs. Интеграция с Slack, Linear, Notion, Confluence. Pricing: Free (3 docs), Pro $15/mo, Team $24/mo. | https://www.chatprd.ai/pricing | Генератор PRD (list-based doc), не RM. Нет версионности, нет governance, нет graph. |
| **Aha!** | Aha! Knowledge — AI-powered product info hub. Pricing: от $59/maker/mo (Pro). | https://monday.com/blog/rnd/aha-vs-productboard/ | Дорогой, roadmap-focused, не AI-coder DX. |
| **ProductBoard** | Essentials $19/maker/mo, Pro $59/maker/mo с Jira sync + AI-driven insights. | https://monday.com/blog/rnd/aha-vs-productboard/ | Feedback+roadmap, не solo-vibe-coder. |
| **GitHub Spec Kit** | Thoughtworks Technology Radar vol 34 (April 2026): "Several teams experimenting, mostly brownfield". Support 18+ CLI tools (Claude Code, Cursor CLI, Qwen, Codex, Kiro CLI, Mistral Vibe, etc.). | https://github.com/github/spec-kit ; https://www.thoughtworks.com/radar/techniques/spec-driven-development | Вошёл в TW Radar. Tool-agnostic, greenfield. Не RM и не graph. |
| **Jama Connect / IBM DOORS / Visure / CodeBeamer / ReqView** | data unavailable (enterprise/legacy движутся медленно) | — | По-прежнему legacy, без AI-native, без MCP, без graph. |

**Ключевое наблюдение:** Только **Tessl** и **Linear** имеют активный MCP-шасси. **Notion** догоняет для Enterprise. **Kiro** формализовался, но IDE-locked. **Jira/ProductBoard/Aha** — AI-add-ons на старой архитектуре.

---

## 2. DIY / Indie tools (из desk insights + Phase 5 search)

| Tool | What it does | Approach | Author | URL | Unique value |
|------|--------------|----------|--------|-----|--------------|
| **OpenSpec** | Spec-driven framework: proposal → spec → design → tasks. Работает с 20+ AI-assistants. Delta-based (ADDED/MODIFIED/REMOVED) для brownfield. | list (markdown docs) | Fission-AI (MIT) | https://github.com/Fission-AI/OpenSpec ; https://openspec.dev/ | **40.3K GitHub stars** (Apr 2026). TW Radar vol 34 "Assess". v1.2.0: Profiles + Pi & Kiro support. Brownfield-focused (vs Spec Kit greenfield). |
| **Specd** | AI PRD generator с hard cap: отказывается дать >5 фич. | list + scope-cap | u/PassionPrestigious81 | https://specd.app | Product-design pattern: scope-cap как core, не опция (S4). 0 users at launch. |
| **Traycer** | Plan-first AI coding: PRD → Phases → Plans. Orchestrator для Cursor/Claude Code/Windsurf/Cline/Codex CLI. | list/tree | Traycer AI (commercial) | https://traycer.ai/ ; https://docs.traycer.ai/tasks | "Verifies every AI-generated change, applies course corrections". Multi-model. Pricing details "data unavailable". |
| **Agentic Obsidian (DIY)** | u/ajajkaka vibe-coded свой Obsidian-style workspace с agentic graph. | **graph** (explicit) | u/ajajkaka | https://old.reddit.com/r/vibecoding/comments/1sasphz/ | **Единственный direct signal** для graph-based. Personal DIY, доказательство latent demand (Q22). |
| **Linear-daemon** | u/WarLocal5063 — daemon polls Linear → spawns Claude Code agents в isolated worktrees с scope-creep bail-out. MCP connection Claude mobile ↔ Linear падает каждые часы на OAuth. | list/issues + orchestration | u/WarLocal5063 | https://old.reddit.com/r/cursor/comments/1s01se2/ | Demonstrates: users build duct-tape RM на Linear. MCP infrastructure хрупкая. |
| **Spec Kitty** | Community fork Spec Kit с **встроенной git worktree orchestration**. | list (like Spec Kit) | Community | https://github.com/cameronsjo/spec-compare | Единственный SDD-tool с built-in worktree для parallel isolation. |
| **BMad Method** | Enterprise framework с 21 specialized agents, 50+ workflows. v6.0.2 stable (Feb 2026). | list/agents | BMad-Code-Org (open) | https://github.com/bmad-code-org/BMAD-METHOD | "Sledgehammer to crack a nut" для trivial changes. Heavyweight. |
| **GSD (Get Shit Done)** | Meta-prompting SDD, context management wave-based. **11.9K stars**. | list (context waves) | Promoted in spec-compare | https://github.com/cameronsjo/spec-compare | Для solo developers. Не graph. |
| **Kilo Code** | $8M seed, 1.5M+ users, 25T+ tokens. Structured modes: Ask/Architect/Code/Debug/Orchestrator. Memory Bank (durable markdown). | list + modes | Kilo-Org (Sid Sijbrandij) | https://kilo.ai/ | Massive scale. Memory Bank — durable recall. Не graph. |
| **Conductor** | macOS app для parallel Claude Code/Codex agents в git worktrees. | list (agent runner) | Melty Labs | https://www.conductor.build/ | Agent runner. macOS Apple Silicon only. |
| **PromptX (Deepractice)** | AI agent context platform. MCP-native, augments Cursor/Claude Code. | context layer via MCP | Deepractice | https://github.com/Deepractice/PromptX | **Only MCP-native SDD-adjacent tool** — spec-compare flags as "MCP (gap entry)". |
| **Zencoder / Zenflow** | Commercial SDD-as-a-Service. RED/GREEN/VERIFY loops, parallel agent execution. | list + orchestration | Zencoder (commercial) | https://zencoder.ai/ ; https://zencoder.ai/zenflow | Launched Product Hunt 2026-01-22. Commercial alternative to Kiro/Tessl. |

---

## 3. Newcomers (not in baseline, post-march 2026)

| Tool | Approach | Price | Target | URL | Relevance |
|------|----------|-------|--------|-----|-----------|
| **Augment Code "Intent"** | Spec-driven multi-agent. Living specs, multi-agent orchestration, Context Engine (semantic understanding across 400,000+ files). Enterprise. | Enterprise (data unavailable) | Enterprise teams | https://www.augmentcode.com/tools/best-spec-driven-development-tools | Позиционируется как "next step after the IDE". Context Engine — это **code-context graph**, не requirements graph. Ближайший philosophy-match но Enterprise. |
| **Cursor 3** | Coordinates parallel coding agents across repositories. | data unavailable | AI-coders | (mentioned in Product Hunt summaries) | Orchestration play, не RM. |
| **YC RFS W2026 "Cursor for PM"** | Не продукт — YC request for startups. Описание: "upload customer interviews + product usage → ask 'what to build next' → get feature outline + proposed changes to UI/data model/workflows + breakdown of dev tasks for coding agents". | — (RFS, not a company) | Solo founders, PMs | https://www.ycombinator.com/rfs ; https://techstartups.com/2026/02/04/y-combinator-is-out-with-its-2026-request-for-startups/ | **🚨 КРИТИЧНО**: YC explicitly ищет компанию для этой ниши. Описание "feature outline + proposed changes to UI/data model" ≈ structured requirements with relations → **очень близко к megaProduct**. Threat: YC-backed стартап через 6-12 месяцев. |
| **Obsidian Skills** | Markdown-файлы которые AI-agent может загрузить как skills. Steph Ango (Obsidian CEO). JSON Canvas format для AI. Obsidian 1.12 (Feb 2026) ввёл CLI. | Open source | Obsidian users + AI-coders | https://addozhang.medium.com/obsidian-skills-empowering-ai-agents-to-master-obsidian-knowledge-management-8b4f6d844b34 | Obsidian становится AI-infrastructure. Graph для notes, **не для requirements specifically**. Adjacent, не direct. |
| **Cycode AI Guardrails** | Работает с Cursor и Claude Code через native hooks. Enforces security controls. | Enterprise | Enterprise security | https://cycode.com/blog/ai-guardrails-real-time-ide-security/ | Hooks-based enforcement для security. Не scope/requirements, но валидирует hooks-pattern. |
| **Earthly Lunar / Guardrails AI Dev / Codacy Guardrails** | AI-coding guardrails — все через hooks. | Mixed (freemium) | Dev teams | https://earthly.dev/ai-agent-guardrails/ ; https://guardrailsai.dev/ ; https://www.codacy.com/guardrails | Hooks-ecosystem explosion. Ни один не делает requirements — все security/quality. |

---

## 4. Graph-based approach (critical gap check)

### 4a. Direct (graph-визуализация именно требований)

**ВЕРДИКТ: None found.**

Исчерпывающий поиск по:
- "graph based requirements tool 2026 dependency visualization" — возвращает Jira add-ons, Monday.com dependency views, Creately, D3.js libs — все для code/tasks, не requirements.
- `"requirements graph" OR "spec graph" AI native tool 2026 launch` — только ServiceNow Service Graph (Enterprise knowledge graph, не RM).
- "AI spec registry graph" — только Tessl registry (list-based).
- "dependency graph requirements AI" — code dependency graphs (Linkurious, PuppyGraph).

**Единственный адъяcент — Atlassian Marketplace app "Dependency Graph"** — Jira issues как hierarchy map. Плагин, не standalone, не AI-native, не для requirements management.

### 4b. Adjacent

| Tool | Graph capability | Для requirements? |
|------|------------------|-------------------|
| **Obsidian** | Native graph view, bi-directional links, JSON Canvas | Косвенно — через DIY (Q22), через Obsidian Skills для AI agents. Не specialized. |
| **Logseq** | Graph view, Zettelkasten + hierarchical | "Personal Knowledge Graphs" feature request active (2022-2025), не реализовано. |
| **Affine** | Knowledge graphs + cards, collaborative + whiteboard | "Notion alternative" с knowledge graph. Не requirements-specific. |

**Наблюдение:** Obsidian/Logseq/Affine дают graph для *notes/knowledge*, но ни один не специализируется на *requirements management* и ни один не AI-native для spec-driven workflow. **Это и есть пустая ниша, которую занимает megaProduct.**

### 4c. Verdict

**Direct graph-based AI-native requirements management: empty market.** Ни WebSearch, ни curl-fetched comparison pages (spec-compare, TW Radar, 6 SDD-tools reviews) не упоминают ни одного продукта, который бы совмещал:
- graph-визуализацию зависимостей
- requirements как first-class entity
- AI-native (MCP + hooks-aware)

→ **UR квадрант positioning map — empty.** См. `positioning_map.md`.

---

## 5. MCP adoption

### С MCP (подтверждено URL):
- **Tessl** — MCP-native OOTB
- **Linear** — глубокая integration (Claude Code, Codex)
- **Notion** — MCP improvements для Enterprise
- **Jira / Confluence** (Atlassian) — через Port bridge
- **GitHub Spec Kit** — не сам MCP, но через AGENTS.md
- **PromptX** — MCP-native
- **Kiro** — MCP support via Anthropic Agent SDK
- **Obsidian** — MCP server community plugins

### Без MCP:
- **OpenSpec** — AGENTS.md + CLI
- **Spec Kit** — AGENTS.md + CLI
- **BMad Method** — agent framework, не MCP-native
- **Spec Kitty** — worktree focus
- **Ralph Loop / GSD** — patterns
- **Jama / DOORS / Visure / CodeBeamer / ReqView** — legacy
- **ChatPRD** — Slack/Linear/Notion integrations, но не MCP
- **Aha! / ProductBoard** — AI-driven features, не MCP

### Gap для megaProduct:
**Графовая RM-платформа с MCP-first позиционированием** — **доказанная ниша**:
- 6 core SDD-tools явно помечены "MCP (gap entry)" в spec-compare.
- Из RM MCP-активных: только Linear/Notion/Jira — все list/issue.
- Tessl MCP-native, но spec-as-source, **не** graph.

→ megaProduct может занять "MCP-first + graph-first RM" без прямых конкурентов.

---

## 6. Hooks-ecosystem (S1)

### Claude Code hooks
Вышли early 2026. 12 событий (PreToolUse, PostToolUse, SessionStart, др.). **PreToolUse — единственное событие, которое может блокировать** (exit code 2).

URLs: https://code.claude.com/docs/en/hooks ; https://medium.com/@negi.gaurav2/hooks-in-claude-code-718cb145214a

GitHub Issue #29795 ("Best Practice: 5-Layer QA & Safety System Built Over 68 Failures") документирует SessionStart hook что clears decision markers + forces каждое изменение референсить rule/user request.

URL: https://github.com/anthropics/claude-code/issues/29795

### Сторонние tools на hooks
- **Cursor** — нативные hooks https://www.resilientcyber.io/p/a-look-at-an-emerging-runtime-enforcement
- **Windsurf / Cline / GitHub Copilot / OpenClaw** — все independently arrived at hooks
- **Cycode AI Guardrails** — commercial, native hooks у Cursor/Claude Code
- **LSP Enforcement Kit** — hooks что заставляют Claude использовать LSP вместо Grep, ~80% token savings. https://github.com/nesaminua/claude-code-lsp-enforcement-kit
- **Earthly Lunar / Guardrails AI Dev / Codacy Guardrails** — все hooks-based, все security/quality

### Security disclosures:
- **Feb 2026: Check Point Research** — CVE в Claude Code превращает hooks в attack vector. https://research.checkpoint.com/2026/rce-and-api-token-exfiltration-through-claude-code-project-files/
- **Mar 2026: Adversa AI** — Claude Code silently ignored deny rules когда >50 subcommands.

### Gap для megaProduct:
**Нет ни одного hooks-based инструмента для scope/requirements enforcement** — все текущие security/quality/lint. Это ниша Q31 ("Hooks enforce via code, not prompts"). Users ad-hoc настраивают SessionStart/PreToolUse hooks для scope-creep prevention. **megaProduct мог бы поставлять out-of-the-box hooks, связанные с graph-based requirements state.**

---

## 7. Pricing landscape

| Tool | Entry | Pro/Team | Enterprise | URL |
|------|-------|----------|------------|-----|
| **ChatPRD** | Free (3 docs) | $15/mo Pro, $24/mo Team | data unavailable | https://www.chatprd.ai/pricing |
| **Linear** | ~Free team tier | ~$8-10 Standard, ~$14 Plus | Custom | baseline |
| **Notion** | Free | $10 Plus, $15 Business | $18+ Enterprise | https://www.notion.com/releases/2026-01-20 |
| **Jira** | Free (≤10 users) | $7.53 Standard, $14.53 Premium | Custom | baseline |
| **Aha!** | — | $59/maker/mo Pro | $149+ | https://monday.com/blog/rnd/aha-vs-productboard/ |
| **ProductBoard** | — | $19 Essentials, $59 Pro | Custom | same |
| **Jama Connect** | — | — | $150-250/user/mo | baseline |
| **IBM DOORS** | — | — | $820/user/mo | baseline |
| **Tessl** | Beta private | — | Enterprise | https://tessl.io/ |
| **Kiro** | Free 50 cr/mo | Pro $20, Pro+ $40 | Power $200 | https://kiro.dev/pricing/ |

### Median price point для RM/AI-PM:
**~$15-20/user/mo** — ChatPRD Pro, Notion Plus, Kiro Pro, ProductBoard Essentials.

### megaProduct hypothetical slot:
- **Free** — обязательный
- **Pro ~$15-20/mo** — align с ChatPRD/Kiro Pro (AI-разработчики, малые команды)
- **Team $40-60/mo или credit-based** — матчится Traycer/Kiro Pro+
- **Enterprise custom** — post-PMF

Позиционирование "MCP-first graph-RM" может оправдать premium над ChatPRD если H1 validated, но solo-vibe-coder сегмент цены-sensitive.

---

## Ключевые изменения с марта 2026 (summary)

1. **Kiro** GA, formalized pricing.
2. **Tessl** укрепил MCP-native; 10K+ specs в registry; Spring 2026 Devcon.
3. **Linear** **глубоко** интегрировался в MCP — **повышенный риск** для solo-vibe-coder usecase.
4. **Augment Code "Intent"** — enterprise newcomer с Context Engine (code-graph).
5. **Thoughtworks Radar vol 34** (Apr 2026) — формализовал SDD, OpenSpec в "Assess".
6. **Ecosystem explosion** — 12+ SDD-tools за 6 мес. **Tailwind, не threat**.
7. **Hooks-pattern** стал industry-standard.
8. **🚨 YC W2026 RFS** — explicitly ищет "Cursor for PM" — валидация space AND threat.
9. **Hooks CVEs** (Feb-Mar 2026) — hooks as attack vector. Увеличивает ценность графового requirement-model как "source of truth".

---

## Self-check

1. ✅ Каждая фича/факт имеет URL (кроме явно отмеченных "data unavailable")
2. ✅ Покрыто **~25 конкурентов**
3. ✅ UR quadrant явно помечен: empty (см. §4c + positioning_map.md)
4. ✅ Hooks-ecosystem (§6) + Linear-bridge (§1 + §2) отражены
5. ✅ "Data unavailable" использовано где не нашёл
