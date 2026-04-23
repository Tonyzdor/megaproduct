# Full Competitor Landscape — Phase 12.1 (2026-04-17)

> Расширение baseline (`docs/research/facts/competitors_baseline.md`, март 2026, 15 игроков) и Phase 5 analysis (~25 игроков) до 55+ игроков. Пересобранная категоризация с нуля. Каждая метрика/цитата имеет URL.

---

## 1. Пересобранная категоризация (от нуля, а не от старой 3-слойки)

Я отказываюсь от старой разбивки (RM / SDD / AI-native governance). Эта трёхслойная таксономия неявно ставила megaProduct в "свою" нишу и систематически underweighted те категории, которые конкурируют за solo-vibe-coder'a через substitute behaviors (Obsidian, Notion, плагины Jira).

**Новая 7-категорийная таксономия** по двум осям + natural clusters:

| № | Category | Why separate | Key criterion |
|---|----------|--------------|---------------|
| A | **Enterprise RM legacy** | Regulated industries, compliance, on-prem, quote-based | $100–820/user/mo |
| B | **SaaS PM suites** | Roadmap + feedback + prioritization, mid-market SaaS | $19–149/maker/mo |
| C | **Dev issue trackers** | Issue-centric, engineering-focused, MCP-aware | $7–16/user/mo |
| D | **AI-native PM copilots** | AI wrote the first draft, chat UI, agentic | Varies |
| E | **Spec-driven orchestrators** | Feed specs → coding agents, developer-side | OSS + premium |
| F | **Knowledge graph / PKM** | Graph or backlinks, notes-centric, user-adapted for specs | $0–18/user/mo |
| G | **Requirements-adjacent tooling** | Forms, diagrams, context layers — complement/substitute | Varies |

**Второстепенные оси (unиспользуются для shortlist filtering, не для категорий):**
- AI-ness: legacy vs AI-augmented vs AI-native
- Form factor: standalone app vs IDE-locked vs CLI vs plugin
- License: commercial closed vs commercial open-core vs full OSS
- Graph-ness: list/tree vs hybrid vs graph-primary
- Audience: solo vs small team vs enterprise vs specialist (safety-critical)

---

## 2. A — Enterprise RM legacy

Цена: $50–820/user/mo. Target: aerospace, automotive, medical, defense, gov. Motion очень медленный (updates раз в 6-12 мес).

| Tool | Vendor | Pricing | 2026 Changes | URL |
|------|--------|---------|--------------|-----|
| **Jama Connect** | Jama Software | $150–250/user/mo quote-based | Stable; LDRA partnership extended for V&V workflow | https://www.jamasoftware.com/solutions/better-than-ibm-doors/ |
| **IBM DOORS Next** | IBM Engineering | Token-based, ~$820/user/mo peak | Token licensing lets team share across DOORS/Rhapsody/Quality Mgr | https://www.g2.com/products/ibm-engineering-requirements-management-doors-next/pricing ; https://www.doors-universe.com/licensing-pricing/ |
| **Visure Requirements** | Visure Solutions | Enterprise quote | AI-driven quality analysis (clarity check); risk prediction from historical data | https://www.inflectra.com/tools/requirements-management/best-requirements-management-tools |
| **Polarion** | Siemens (PLM) | Enterprise quote | Polarion 2512 (Dec 2025) added AI semantic compare. Extensions: semantha, reQlab (both AI-rewrite) | https://polarion.plm.automation.siemens.com/ai ; https://extensions.polarion.com/extensions/447-semantha-ai-powered-requirements-evaluation ; https://blogs.sw.siemens.com/polarion/enhancing-efficiency-in-polarion-with-ai-driven-requirements-management/ |
| **CodeBeamer** | PTC | Enterprise quote | Automotive, integrations; dated UI; PTC lock-in | docs/research/facts/competitors_baseline.md |
| **Helix ALM (Perforce)** | Perforce | ~$39/user/mo (Assembla-resold) | "Premium AI-powered add-ons for automated code review and intelligent merging" (2026); "AI strategy not clearly defined" per peer reviews | https://www.vendr.com/marketplace/perforce-software ; https://www.peerspot.com/products/comparisons/helix-alm-18662_vs_polarion-requirements |
| **QVscribe** | QRA Corp | Add-on pricing | AI-guided rewrites aligned with EARS/INCOSE; embeds into Polarion, DOORS NG, Jama, Word, Excel | https://qracorp.com/qvscribe-for-jama/ ; https://qracorp.com/qvscribe-features/ |
| **Modern Requirements4DevOps** | Modern Requirements | Enterprise | Embeds in Azure DevOps; Smart Docs, Smart Reports | https://slashdot.org/software/comparison/Jama-vs-Modern-Requirements4DevOps/ |
| **SpiraTeam / SpiraPlan (Inflectra)** | Inflectra | $10–$34/user/mo | AI generation of BDD scenarios from requirements; quick identification of overlooked risks | https://www.inflectra.com/tools/requirements-management/10-best-requirements-traceability-tools |
| **reqSuite rm** | OSSENO Software | Mid-market subscription | Bidirectional sync w/ Jira, Azure DevOps, GitLab, Redmine, TestRail; "Professional RM without unnecessary complexity" | https://www.reqsuite.io/en/blog/requirements-management-tools-2026-a-comparison-for-medium-sized-product-developers |
| **objectiF RM** | microTOOL | Mid-market | UML/SysML model-based; steep learning curve, "functional but not intuitive" UI | https://thedigitalprojectmanager.com/tools/requirements-management-tools/ |
| **Orcanos ALM/QMS** | Orcanos | Enterprise | ALM + QMS unified; medical/regulated | https://www.orcanos.com/requirements-management-tools |
| **Trace.Space** | Trace.Space (seed 2025) | Enterprise quote, VPC / air-gap / on-prem | **NEW 2026 critical entry**: AI-native requirements platform; ingests PDF/DOC/Jira/Git/Confluence; auto-suggests trace links; **calls their output "living, connected graph"**; $4M seed Feb 2025; aerospace/automotive/industrial/defense | https://www.trace.space ; https://www.crunchbase.com/organization/trace-space ; https://www.trace.space/blog/what-is-requirements-traceability |
| **Katalon True Platform** | Katalon | Enterprise | April 2026 launch: purpose-built AI agents for requirements analysis, test generation, defect detection, with governance & traceability layer | https://www.business-standard.com/content/press-releases-ani/katalon-launches-true-platform-the-trust-and-accountability-layer-for-agentic-software-delivery-126040900907_1.html |

---

## 3. B — SaaS PM suites

| Tool | Company | Pricing | 2026 notable | URL |
|------|---------|---------|--------------|-----|
| **Aha!** | Aha! Labs (bootstrap) | $59/maker/mo Pro, $149+ Enterprise | Aha! Knowledge (AI product-info hub) | https://monday.com/blog/rnd/aha-vs-productboard/ |
| **ProductBoard** | Productboard ($71.8M rev) | $19 Essentials, $59 Pro | AI insights + feature prioritization in 2026; Jira sync added | https://monday.com/blog/rnd/aha-vs-productboard/ |
| **Productboard (AI rev)** | — | same | AI clustering + smart prioritization in AI Pro tier | https://toolstackpm.com/tools/productboard/features/ai-features |
| **Chisel** | Chisel Labs (acquired by Pendo 2026) | Free Starter; $49/user/mo Premium | **ACQUISITION EVENT 2026**: Pendo bought Chisel. "Joins Pendo to help teams build better and faster with Agentic AI" | https://chisellabs.com/pricing.html ; https://help.chisellabs.com/ai-powered-prd/ |
| **Canny** | Canny | $50/mo Growth, $200/mo Business | AI summarization of feedback | https://www.zonkafeedback.com/blog/canny-alternatives-and-competitors |
| **Roadmunk** | Tempo | Enterprise | Roadmap + Jira/ADO realtime sync | https://www.dimmo.ai/products/Roadmunk |
| **Featurebase** | Featurebase | SaaS freemium | Launched as Jira Product Discovery alternative | https://www.featurebase.app/blog/jira-product-discovery-pricing |
| **Jira Product Discovery** | Atlassian | $10/creator/mo | Unstructured-to-backlog workflow; pre-dev prioritization | https://www.atlassian.com/software/jira/product-discovery |
| **Kraftful** | Kraftful (acquired Amplitude July 2025) | Acquired | **ACQUISITION**: Amplitude bought Kraftful to accelerate AI strategy (Voice of Customer) | https://investors.amplitude.com/news-releases/news-release-details/amplitude-acquires-kraftful-accelerate-ai-strategy |
| **BuildBetter** | BuildBetter | Free / $29/user/mo | 84/100 in customer research benchmarks; top tier for auto-extracting product insights from calls | https://blog.buildbetter.ai/best-ai-tools-for-product-managers-2026/ |

---

## 4. C — Dev issue trackers

| Tool | Company | Pricing | 2026 notable | URL |
|------|---------|---------|--------------|-----|
| **Linear** | Linear ($100M ARR) | $8/user/mo Standard, $14/user/mo Plus, **$16/user/mo Business** | **MARCH 2026 PIVOT**: CEO Saarinen declared "issue tracking is dead". Linear Agent (beta) with chat-UI, skills & automations for Business plan+. Coding agents in 75% of enterprise workspaces. 25% of new issues created by agents. MCP integration for Claude Code / Codex. | https://www.theregister.com/2026/03/26/linear_agent/ ; https://www.idlen.io/news/linear-agent-issue-tracking-dead-ai-agents-product-management/ ; https://linear.app/ai |
| **Jira** | Atlassian ($5.76B rev) | $7.53 Standard, $14.53 Premium | Rovo + Atlassian Intelligence rolled out to Standard in Oct 2025. **5M+ MAU on Rovo**; 2.4M workflow automations in 6 mo. Native + OOTB agents | https://www.atlassian.com/software/jira/ai ; https://deviniti.com/blog/enterprise-software/38-atlassian-ai-statistics-for-2026-rovo-atlassian-intelligence-adoption/ |
| **GitHub Issues** | Microsoft | Free | No major RM shift 2026 | — |
| **Shortcut** | Shortcut | $8.50/user/mo | Positioning: "story-based Jira alt" | https://efficient.app/compare/motion-vs-clickup |
| **Height** | Height | $10/user/mo | AI-native, smart project coordinator doing backlog pass automatically; pushes recommendations vs requiring manual pull | https://blog.buildbetter.ai/best-ai-tools-for-product-managers-2026/ |
| **Plane** | Plane.so | $6/user/mo; free OSS Community edition, free Cloud tier | **47.6K GitHub stars (3.2× OpenProject)**; AGPL-3.0 community edition; **Plane AI / Plane Intelligence** in production with agent assignment, summaries, duplicate detection; air-gapped deployment; identical pricing cloud or self-hosted | https://plane.so/ ; https://plane.so/ai ; https://plane.so/open-source |
| **OpenProject** | OpenProject GmbH | OSS + paid | 14.8K stars; as of Feb 2026 **NO production AI features** (laggard) | https://plane.so/blog/plane-vs-openproject-which-should-you-choose-in-2026 |
| **Huly** | Hardcore Engineering | OSS + paid | Project mgmt for remote teams; no specific AI features in 2026 reviews | https://openalternative.co/compare/huly/vs/plane |
| **ClickUp** | ClickUp ($300M rev) | $7 Unlimited, $12 Business, $19 Business+ | **ClickUp Brain + Super Agents** (Dec 2025 GA): AI coworkers that can be @mentioned, assigned tasks. MCP external tool integrations planned for 2026 | https://clickup.com/brain ; https://www.zenpilot.com/clickup-ai/ ; https://www.zenpilot.com/clickup-weekly/clickup-weekly-013/ |
| **Monday.com** | Monday ($1.23B rev) | $9–19/user/mo | Q1 2026: "pushed AI agents closer to real operational work inside the platform" | https://work-management.org/project-management/project-management-software-updates-q1-2026/ |
| **Fibery** | Fibery | SaaS | Jan 2026: Architect mode + AI Context; Feb 2026: Create/Update Reports with AI | https://community.fibery.io/t/january-22-2026-architect-mode-many-ai-and-validation-rules-improvements/10284 |
| **ReqView** | Eccam ($2–5M bootstrap) | Git-native / local | No AI, no cloud (intentional) | docs/research/facts/competitors_baseline.md |

---

## 5. D — AI-native PM copilots (2024-2026 vintage)

| Tool | Company | Pricing | 2026 notable | URL |
|------|---------|---------|--------------|-----|
| **ChatPRD** | ChatPRD (100K+ PMs) | Free (3 docs), Pro $15/mo, Team $24/mo | "On-demand Chief Product Officer who drafts & fixes your PRDs". No versioning, no governance, no graph | https://www.chatprd.ai/pricing ; https://www.producthunt.com/products/chatprd |
| **Dart AI** | Dart | Free (4 teammates), $8 Premium, $12 Business | AI-native work management. **AI design agent creates prototypes from tasks**. AI subtask generation + duplicate detection | https://www.dartai.com/pricing ; https://www.dartai.com/features |
| **Pathmode (Intent Engineering)** | Pathmode | Free tier + paid; not fully public | **NEW 2026 critical entry**: "Intent Engineering Platform for Product Teams". **IntentSpec** is an open standard (GitHub Action validator: `validate-intentspec-action`); generates specs for Linear/Jira/AI coding agents; features **"Constitution" that enforces constraints across all team specs**. Competes head-to-head with ChatPRD but for teams. SOC2, AES-256. | https://pathmode.io ; https://pathmode.io/intentspec ; https://pathmode.io/glossary/intent-engineering ; https://pathmode.io/compare/chatprd |
| **Kraftful** | Amplitude (acquired) | Enterprise | VoC + feedback mining | https://investors.amplitude.com/news-releases/news-release-details/amplitude-acquires-kraftful-accelerate-ai-strategy |
| **Chisel** | Pendo (acquired) | $49 Premium | PM Agent drafts PRDs, research, competitive analysis | https://chisellabs.com/ai.html |
| **Motion** | Motion | $34/user/mo | Pivoted from AI scheduler to **"AI Employee SuperApp"** — named AI agents (Alfred = exec asst, Millie = PM, etc.) | https://max-productive.ai/ai-tools/motion-ai/ |
| **BuildBetter** | BuildBetter | Free / $29/user/mo | Top for customer research / transcript analysis | https://blog.buildbetter.ai/best-ai-tools-for-product-managers-2026/ |

---

## 6. E — Spec-driven orchestrators (developer-side)

> Feed specs (Markdown) → AI agents follow them. These consume structured requirements; philosophically they *want* to read from megaProduct. See Phase 5 analysis §0 for the "tailwind not threat" framing, but listed here for completeness.

| Tool | Stars / scale | Approach | 2026 notable | URL |
|------|---------------|----------|--------------|-----|
| **OpenSpec (Fission-AI)** | **27K+ stars in <6 months** (as of YC launch, 40.3K at last Phase 5 check; growing fast) | Lightweight, delta-based (ADDED/MODIFIED/REMOVED), brownfield, TypeScript CLI | **YC launch March 2026**. v1.2.0: Profiles + Pi & Kiro support. **Displays dependency graph**. 24 tool integrations | https://openspec.dev/ ; https://github.com/Fission-AI/OpenSpec/ ; https://www.ycombinator.com/launches/Pdc-openspec-the-spec-framework-for-coding-agents |
| **GitHub Spec Kit** | OSS | Strict phase gates, greenfield, Python | TW Radar "Assess" April 2026 | https://github.com/github/spec-kit ; https://www.thoughtworks.com/radar/techniques/spec-driven-development |
| **Tessl** | Closed beta, $125M raised | Spec Registry (10K+ specs), MCP-native OOTB | Spring 2026 Devcon. `observe` tool (experimental) for MCP invocations. Multi-dimensional specs (process/context/intent) | https://tessl.io/ ; https://docs.tessl.io/changelog ; https://tessl.io/devcon/ |
| **Amazon Kiro** | — | IDE-locked (VS Code fork), Spec Mode vs Vibe Mode | GA Nov 2025. $20 Pro / $40 Pro+ / $200 Power. CLI support added 2026 | https://kiro.dev/pricing/ ; https://tessl.io/blog/kiro-spec-driven-development-platform-hits-prime-time-with-cli-support-in-tow/ |
| **Augment Code "Intent"** | Enterprise | **Living bidirectional specs**; multi-agent orchestration; Context Engine processes 400,000+ files | Standalone desktop workspace; 70.6% SWE-bench Verified | https://www.augmentcode.com/tools/intent-vs-kiro ; https://www.augmentcode.com/tools/best-spec-driven-development-tools |
| **BMad Method** | OSS | 21 specialized agents, 50+ workflows; "Quick Flow" track for small tasks added | v6.0.2 Feb 2026 | https://github.com/bmad-code-org/BMAD-METHOD |
| **Taskmaster AI (claude-task-master)** | Prominent (eyaltoledano) | Task decomposition + dependency mgmt; MCP-first for Cursor | Drops into Cursor/Lovable/Windsurf/Roo | https://github.com/eyaltoledano/claude-task-master |
| **Spec Kitty** | OSS | Spec Kit fork with built-in git worktree orchestration | Kanban dashboard, auto-merge | https://github.com/Priivacy-ai/spec-kitty |
| **Traycer** | Commercial | Plan-first: PRD → Phases → Plans → course-correction | Multi-agent, multi-model | https://traycer.ai/ |
| **Zencoder / Zenflow** | Commercial | RED/GREEN/VERIFY loops, parallel exec | Product Hunt Jan 2026 launch | https://zencoder.ai/ ; https://zencoder.ai/zenflow |
| **Kilo Code** | $8M seed, 1.5M+ users, 25T+ tokens | Open-source agentic platform, 5 structured modes, Memory Bank | MCP streamable protocol (4.25.0) | https://kilo.ai/ ; https://github.com/Kilo-Org/kilocode/ |
| **GSD (Get Shit Done)** | 11.9K+ stars | Meta-prompting, context waves, **self-described "strips away enterprise theater" for solo devs** | — | https://github.com/cameronsjo/spec-compare ; https://open-techstack.com/blog/get-shit-done-ai-coding-context-engineering/ |
| **Ralph Loop** | OSS | Meta-prompt pattern | — | https://aicodingdaily.substack.com/p/claude-cowork-spec-driven-development |
| **Specd** | Indie (u/PassionPrestigious81) | AI PRD generator with **hard cap of 5 features** | 0 users at launch; pattern-signal | https://specd.app |
| **Remy (MindStudio)** | Commercial | **Spec compiles to full-stack app**: TS backend, SQLite, auth, Vite/React frontend | $30/month/agent; 15min-1hr typical build | https://www.mindstudio.ai/blog/abstraction-ladder-assembly-typescript-spec |
| **Conductor** | Melty Labs | macOS app for parallel Claude/Codex agents in worktrees | Apple Silicon only | https://www.conductor.build/ |
| **PromptX (Deepractice)** | OSS | MCP-native context layer | Only MCP-native SDD-adjacent | https://github.com/Deepractice/PromptX |
| **MCP spec-driven servers** | Multiple (lsendel, Pimzino, formulahendry, ahanoff, rafaqat) | Various MCP wrappers around Spec Kit | Community | https://github.com/lsendel/spec-kit-mcp ; https://github.com/Pimzino/spec-workflow-mcp ; https://github.com/formulahendry/mcp-server-spec-driven-development |

---

## 7. F — Knowledge graph / PKM (substitute use case: people hack them for requirements)

| Tool | Approach | 2026 notable | URL |
|------|----------|--------------|-----|
| **Obsidian** | Markdown vault, bi-directional links, native **graph view**, JSON Canvas | Obsidian Skills (Steph Ango); 1.12 added CLI; MCP server plugins proliferating (iansinnott/obsidian-claude-code-mcp, MCPVault, YishenTu/claudian) | https://obsidian.md/ ; https://github.com/iansinnott/obsidian-claude-code-mcp ; https://mcpvault.org/ |
| **Logseq** | Outliner + graph, block-level backlinks | v1.5.0 improved queries + refined knowledge graph; "Personal Knowledge Graphs" feature request open (2022-2025) not implemented | https://dasroot.net/posts/2026/03/obsidian-logseq-notion-pkm-systems-compared-2026/ |
| **Affine** | Knowledge graphs + cards + **"Edgeless Mode"** (sticky notes → structured docs on infinite canvas) | "AI-native era" positioning; Notion/Miro hybrid | https://affine.pro/blog/best-second-brain-apps |
| **Anytype** | E2E encrypted P2P; **graph view** of object relations | Prototyping local agent primitive that uses Anytype objects as memory | https://blog.anytype.io/february-community-update-2026/ |
| **Tana** | **Supertags + knowledge graph**; outliner + structured | **MARCH 2026 NEW PRODUCT**: New Tana built for collaboration + agentic; MCP support for Claude Code, Codex, Linear; real-time canvas; meeting capture. $25M raised; 160K+ waitlist. Plus $10/mo, Team $18/user/mo | https://tana.inc/ ; https://outliner.tana.inc/articles/tana-current-march-2026 ; https://techcrunch.com/2025/02/03/tana-snaps-up-25m-with-its-ai-powered-knowledge-graph-for-work-racking-up-a-160k-waitlist/ |
| **Reflect** | Networked notes + GPT-4/Whisper | AI summaries for saved links | https://toolradar.com/tools/reflect |
| **Capacities** | Polished mobile-first PKM | Object-based knowledge | https://www.sollmannkann.com/project-management-and-notes/capacities-vs-tana/ |
| **Mem** | Auto-link notes via AI | Mem Chat = "chat with your entire knowledge base" | https://buildin.ai/blog/best-second-brain-apps-2026 |
| **Heptabase** | **Infinite whiteboard** for visual thinkers | GPT 5.4-mini support; mindmap vertical layout (2026); Enterprise tier with OCR | https://wiki.heptabase.com/changelog |
| **Notion** | Database + docs + canvas | 3.2 release (2026-01-20): Mobile AI, **Jira Enterprise connector**, MCP audit-logs + cross-DB queries. **AI now only in Business $20/mo tier** (controversial change). | https://www.notion.com/releases/2026-01-20 |
| **Coda** | Doc-as-app | AI deeper in formula/logic | https://www.theknowledgeacademy.com/blog/notion-vs-coda/ |
| **Airtable** | Database + AI | Native AI; project mgmt templates | https://www.airtable.com/articles/notion-alternatives |

### Obsidian as substitute — evidence from users

- DIY example: u/ajajkaka vibe-coded Obsidian-style workspace with agentic graph (Q22 in desk research; already in Phase 5 as "Agentic Obsidian DIY") — https://old.reddit.com/r/vibecoding/comments/1sasphz/
- Obsidian plugin StepanKropachev/obsidian-pm: "Project management natively in your Obsidian vault. Table, Gantt, and Kanban views with subtasks, dependencies, time tracking, and custom fields — all stored as plain Markdown." — https://github.com/StepanKropachev/obsidian-pm
- Obsidian Projects plugin (marcusolsson/obsidian-projects) was **discontinued May 2025** — developer quote: "no longer using Obsidian or following the plugin ecosystem."

---

## 8. G — Requirements-adjacent tooling

| Tool | Why adjacent | Role | URL |
|------|--------------|------|-----|
| **Stately.ai / XState** | Visual state machines; some teams use for behavioral specs | Graph UX reference; substitute for behavior specs | https://stately.ai/docs |
| **Excalidraw** | Hand-drawn diagrams; used for lightweight specs | Substitute for visualization | https://excalidraw.com/ |
| **Eraser** | AI-assisted diagramming | Substitute | — |
| **Whimsical** | Flowcharts, mind maps | Substitute | — |
| **Miro** | Whiteboard | Substitute; top 10 roadmapping tools 2026 | https://www.sharpcloud.com/blog/top-roadmapping-tools-for-large-organizations-in-2026 |
| **Lucidchart** | Diagramming | Substitute | — |
| **Creately** | Visual collab | Substitute | — |
| **Gumloop** | No-code AI agent builder; $50M from Benchmark Mar 2026 | Substitute for workflow specs | https://techcrunch.com/2026/03/12/gumloop-lands-50m-from-benchmark-to-turn-every-employee-into-an-ai-agent-builder/ |
| **CrewAI** | Multi-agent framework, "reads like a spec document" | **Role-based orchestration** — agent definitions become de-facto specs | https://www.gumloop.com/blog/ai-agent-frameworks |
| **LangGraph** | State machine + graph orchestration | Dev-side: graph of agent transitions (not requirements) | — |
| **Atlassian Rovo** | Company-wide AI search + agents | Overlay across Jira/Confluence | https://www.atlassian.com/software/rovo |
| **Cycode AI Guardrails / Earthly Lunar / Guardrails AI Dev / Codacy Guardrails** | Hooks-based enforcement (security/quality) | Validates hooks pattern; not for requirements | https://cycode.com/blog/ai-guardrails-real-time-ide-security/ ; https://earthly.dev/ai-agent-guardrails/ |
| **BuildForm** | AI conversational forms | Substitute data-gathering | https://buildform.ai/ |

---

## 9. YC / VC signals (new since baseline)

### YC Spring 2026 RFS — "Cursor for Product Managers"
Explicit statement by YC (Diana Hu) that they want a founder building:
> "an AI-native system ... continuously ingests customer conversations, feedback, and usage data, synthesizes insights, and recommends what the team should build next — with clear reasoning and implementation breakdowns."

Source: https://modelence.com/yc-rfs-spring-2026/cursor-for-product-managers ; https://www.ycombinator.com/rfs

### YC W2026 Demo Day (March 24, 2026)
- ~190 companies pitched
- ~60% AI companies (vs 40% in 2024)
- 14 companies hit $1M ARR by Demo Day — **highest ever**
- 64% B2B, only 5% consumer
- TechCrunch picked 16 notables (no PM-native spec tool named in public coverage, but YC's Launch catalog shows OpenSpec among W26 graduates)

Source: https://techcrunch.com/2026/03/26/16-of-the-most-interesting-startups-from-yc-w26-demo-day/ ; https://www.techbuzz.ai/articles/yc-w-26-demo-day-unveils-16-breakthrough-startups

### Acquisitions 2025-2026 (consolidation signal)
- **Kraftful** → Amplitude (July 2025). Voice of Customer AI-native.
- **Chisel** → Pendo (2026). PM tool with AI agent.

→ Market is actively consolidating AI-native PM copilots into larger product analytics / engagement platforms.

### Notable non-YC funding rounds 2025-2026
- **Tessl**: $125M total (Phase 5 baseline)
- **Tana**: $25M 2025 Feb (TechCrunch)
- **Trace.Space**: $4M seed 2025 Feb
- **Gumloop**: $50M Series A Benchmark, March 2026
- **Kilo Code**: $8M seed

---

## 10. MCP adoption (updated April 2026)

### With MCP — confirmed via URL
- **Tessl** (MCP-native OOTB)
- **Linear** (deep integration w/ Claude Code, Codex, + Agent beta via internal MCP)
- **Notion** (MCP for Enterprise: audit logs, cross-DB queries)
- **Jira / Confluence** (Atlassian: Port bridge, Rovo agents)
- **Kiro** (MCP support via Anthropic Agent SDK)
- **Obsidian** (community MCP plugins: obsidian-claude-code-mcp, MCPVault, claudian)
- **PromptX** (MCP-native)
- **Tana** (MCP support for Claude Code, Codex + other connectors — new 2026)
- **Taskmaster AI** (MCP for Cursor direct)
- **ClickUp** (roadmapped: external MCP integrations planned for Brain/Super Agents 2026)
- **Kilo Code** (streamable protocol support — 4.25.0)
- **Plane** (AI agents work with MCP-compatible connectors)

### Without native MCP (as of April 2026)
- OpenSpec (AGENTS.md + CLI; MCP not required — "universal, no API keys or MCP required")
- Spec Kit (AGENTS.md + CLI; community MCP servers exist via third-party)
- BMad Method (agent framework pattern, not MCP)
- GSD / Ralph Loop (patterns)
- Jama / DOORS / Visure / CodeBeamer / Helix ALM / Polarion (legacy — one AI extension in Polarion, but no native MCP)
- ChatPRD (Slack/Linear/Notion integrations, no MCP)
- Aha! / ProductBoard (AI-driven but not MCP-first)
- Chisel / Pendo (pre-acquisition)
- Dart AI (AI-native but no MCP claim)
- Pathmode (IntentSpec is .md/.yaml; Linear/Jira integration direct; no MCP server)
- Trace.Space (AI-native but MCP not claimed)

**Gap diagnosis:** "Graph-based RM + MCP-first + solo-targeted" combo is still empty. Trace.Space claims "living connected graph" but is **enterprise aerospace**, not solo. Pathmode is team-focused and list-oriented. OpenSpec has **dependency graph display** but it's a CLI/spec tool, not a managed RM.

---

## 11. Graph-based approach — updated check (critical for megaProduct)

### Direct matches (graph + requirements + AI-native + solo)
**STILL empty, BUT adjacent compression is real:**

Two "almost matches" now:
1. **Trace.Space** — claims "living, connected graph", AI-native, but aerospace/defense enterprise, not solo; seed-stage.
2. **Tana (new March 2026)** — knowledge graph + MCP + real-time canvas + collaborative-agentic; but general-purpose, not requirements-first.

### Graph display that exists (in spec-driven tools)
- **OpenSpec** displays a **dependency graph** of specs (CLI-rendered, not interactive UI) — https://openspec.dev/
- No other SDD tool surfaces a graph view.

### Adjacent graph tools with growing AI
- **Obsidian + Claude MCP**: industry standard DIY workflow for AI-native specs as notes.
- **Tana new**: MCP + canvas + graph; closest philosophy fit to megaProduct.
- **Affine Edgeless Mode**: sticky → docs on canvas.
- **Anytype**: graph + local agent primitive prototyping.
- **Heptabase**: infinite whiteboard for visual thinkers.

**Verdict:** The UR quadrant (graph + AI-native + requirements-specific) still has no pure-play direct competitor. BUT:
1. Tana's March 2026 launch is a **critical near-miss** — if they pivot toward solo-dev spec use case it becomes a direct threat.
2. Obsidian + Claude MCP + community plugins is the **substitute benchmark** users will compare megaProduct against.
3. Trace.Space is the **enterprise canary** — proves graph-RM is commercially viable, but in a different segment (aerospace vs vibe-coder).

---

## 12. Pricing landscape (expanded table)

| Tool | Free | Entry | Mid | Enterprise |
|------|------|-------|-----|------------|
| Plane | Community OSS | $6/user/mo | — | Enterprise custom |
| Linear | Free team | $8 Standard | $14 Plus | $16 Business |
| Jira | Free ≤10u | $7.53 Std | $14.53 Premium | Custom |
| Notion | Free | $10 Plus | $15 Business | $18+ Enterprise (AI only here) |
| Tana (new) | — | $10/mo Plus | $18/user/mo Team | Enterprise custom |
| Dart AI | ≤4 users | $8 Premium | $12 Business | — |
| ChatPRD | 3 docs free | $15/mo Pro | $24/mo Team | — |
| BuildBetter | Free | $29/user/mo | — | — |
| Chisel | Starter free | $49 Premium | — | (acquired by Pendo) |
| Pathmode | Free tier | Paid (not public) | — | — |
| Height | — | $10/user/mo | — | — |
| ClickUp | Free | $7 Unlimited | $12 Business, $19 Business+ | — |
| Aha! | — | $59/maker Pro | $149 Enterprise | Custom |
| ProductBoard | — | $19 Essentials | $59 Pro | Custom |
| Kiro | 50 cr/mo free | $20 Pro / $40 Pro+ | $200 Power | — |
| Tessl | Beta private | — | — | Enterprise |
| Motion | — | $34/user/mo | — | — |
| Jama / DOORS / Visure | — | — | — | $150–820/user/mo |
| Helix ALM | — | ~$39/user/mo (Assembla) | — | Custom |
| Remy | Free start | $30/mo/agent | — | — |

**Median solo-indie WTP (from Phase 4 personas):** $5–30/mo. ChatPRD $15/mo is the price anchor; Plane $6/mo is the floor; Kiro Pro $20 is ceiling for credit-based.

**megaProduct slot (hypothesis, ADR pending):**
- Free tier obligatory (PLG)
- Pro: $12–15/mo (undercut ChatPRD, match Plane)
- Team: $29–39/mo (match BuildBetter / Chisel)
- Enterprise: custom, post-PMF

---

## 13. Key changes since Phase 5 analysis (April 2026 delta)

1. **Linear CEO "issue tracking is dead"** (March 25, 2026) — existential pivot signal; 25% of new issues agent-created; Linear Agent beta with skills/automations at $16 Business. This is a **major elevation of Linear threat** for solo-vibe-coder segment.
2. **Tana launches new knowledge graph product** (March 2026) — MCP-native, meetings-centric, real-time canvas. **Closest philosophical match to megaProduct that has shipped.**
3. **Trace.Space** — surfaces as direct competitor for graph-based RM, enterprise aerospace segment. Proves graph-RM commercial viability.
4. **Pathmode** — Intent Engineering Platform + IntentSpec open standard. **Direct competitor for AI-native team RM** (no graph, but framework-level).
5. **Chisel → Pendo** acquisition — AI-native PM consolidation signal.
6. **Kraftful → Amplitude** acquisition — VoC/PM consolidation.
7. **OpenSpec** at YC W26 launch with 27K+ stars in 6 months — spec-driven for agents going mainstream.
8. **Katalon True Platform** launches April 2026 — "Trust and Accountability Layer for Agentic Software Delivery" — enterprise RM+QA+governance.
9. **Gumloop $50M Benchmark** (March 2026) — agent builder commoditization.
10. **Plane vs OpenProject 3.2× GitHub star gap** — AI-native OSS PM winning decisively.
11. **ClickUp Super Agents** GA (Dec 2025) with MCP roadmap → AI-PM consolidation in mid-market.
12. **Obsidian MCP ecosystem proliferation** (4+ plugins) → community is actively building "Obsidian-as-RM" workflows. **Direct validation of H1 (graph-first) but also direct substitute threat.**

---

## 14. Threat classification (per player)

Legend: **D** = Direct competitor; **A** = Adjacent (could pivot into us); **S** = Substitute (user solves problem differently); **C** = Complement (consumes our output).

### Direct (D) — most dangerous
- **Pathmode** — D (AI-native team RM with IntentSpec standard)
- **Trace.Space** — D (AI-native graph RM, enterprise)
- **Tana (new)** — D/A (graph + MCP + agentic; general but could sharpen)

### Adjacent (A) — could pivot
- **Linear** — A (Agent beta, MCP, 25% agent-created issues; CEO pivot)
- **ChatPRD** — A (PM copilot; could add versioning/governance)
- **Dart AI** — A (AI-native work mgmt; could add RM layer)
- **Chisel (Pendo)** — A (PM Agent + PRD gen)
- **Jira Rovo** — A (5M MAU, agents, Confluence bridge)
- **Notion AI** — A (massive install base; MCP for Enterprise)
- **Plane** — A (AI-native, self-host, OSS; could add RM)
- **Amazon Kiro** — A (spec-driven IDE; could expose specs as RM)
- **Augment Code Intent** — A (living specs + Context Engine)

### Substitute (S) — user solves differently
- **Obsidian + Claude MCP** — S (most common DIY workflow; Phase 2 Q22)
- **Logseq / Tana outliner / Affine / Anytype / Heptabase / Mem / Reflect / Capacities** — S (PKM hacks)
- **GitHub Issues + CLAUDE.md + hooks** — S (git-native solo)
- **Airtable / Notion / Coda** — S (database PM)
- **Excalidraw / Whimsical / Miro / Lucid** — S (visualization)
- **XState / Stately** — S (behavioral spec as state machine)
- **BuildForm / Gumloop / CrewAI** — S (forms/agent workflows for capture)
- **Taskmaster AI / OpenSpec / Spec Kit / GSD / BMad / Spec Kitty / Kilo Code / Traycer** — S/C (SDD; agents that *could* consume megaProduct output)

### Complement (C) — might integrate
- **Cycode / Earthly Lunar / Guardrails AI / Codacy** — C (hooks security; orthogonal enforcement)
- **Kraftful (Amplitude) / BuildBetter / Canny / Productboard / Jira Product Discovery** — C (upstream VoC feeding megaProduct)
- **Remy / Lovable / v0 / Bolt** — C (downstream: they generate apps, could consume specs)

### Legacy (non-threat for solo but relevant for enterprise narrative)
- Jama / DOORS / Visure / CodeBeamer / Helix ALM / Polarion / QVscribe / Modern Requirements / Orcanos / reqSuite / objectiF / SpiraTeam / ReqView — they own the heavy enterprise segment. megaProduct is not for them in v1.

---

## 15. Summary: what changed at strategic level

**The graph-first AI-native RM thesis is NOT disproven but has more pressure:**

1. **Pathmode** is the clearest direct-threat to our space — they're building a team-oriented "Intent Engineering" platform with an open IntentSpec standard. Different form factor (list/YAML, not graph), but same problem frame. **A customer choosing "which spec tool for my team" would evaluate Pathmode.**

2. **Tana's March 2026 relaunch** is the closest shipped product to megaProduct's philosophy. Graph + MCP + agentic + real-time. Not requirements-specific yet, but **general-purpose knowledge graph with $25M fuel**. If they pivot explicit RM use case, we're in trouble.

3. **Trace.Space** proves commercial viability of graph-RM (enterprise) — validating our thesis but in a different segment.

4. **Linear** is now declaring itself post-issue-tracker — consumes the "developer backlog" mindshare.

5. **OpenSpec + BMad + Spec Kit + Taskmaster + BMad + GSD** — now a commodity fragment of the SDD stack; these all consume structured specs. **Tailwind.**

6. **Obsidian + Claude MCP** is the reality against which users compare. Must position clearly vs "just use Obsidian."

7. **YC W26 RFS "Cursor for PM"** — explicit statement of market gap. Expect 2-5 more YC-backed entries in S26 demo day.

8. **Acquisitions** (Chisel→Pendo, Kraftful→Amplitude) — signal that AI-native PM tools get bought by larger analytics platforms. megaProduct exit path could be similar.

**Threat priority for shortlist:**
1. Obsidian + MCP ecosystem (S — DIY substitute benchmark)
2. Pathmode (D — direct AI-native RM competitor)
3. Tana new (D/A — graph + MCP most similar)
4. Linear + Agent (A — dev issue tracker consuming scope)
5. ChatPRD (A — solo-PM anchor for pricing + mental model)
6. Jama Connect (D-legacy — incumbent RM benchmark)
7. OpenSpec (S/C — OSS spec-driven benchmark; direct reference point for developer persona)
8. Kiro (S/C — spec-driven IDE benchmark)
9. Plane (A — OSS AI-native PM alternative)
10. Notion (S — universal substitute)
