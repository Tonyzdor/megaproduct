# Creative Toolkit Output (Phase 6 companion)

Ideas, сгенерированные дополнительными creative-техниками, которые **не появились** бы при TRIZ-only подходе. Ранжируются по novelty/impact.

---

## SCAMPER

### Substitute
- **Заменить Notion-as-RM** → ephemeral chat-based RM с auto-structure ("skip the doc, RM lives in conversation + auto-extracts"). **Novelty 4 / Risk 4**.
- **Заменить Markdown spec** → JSON-Lines log of accepted/rejected decisions — audit trail by construction. **Novelty 3 / Value 4**.

### Combine
- **Requirements + Observability**: каждое requirement имеет runtime-metric binding (если fail — сигнал, что requirement нарушено). Post-launch monitoring. **Novelty 5 / Feasibility 2** — v3 idea.
- **Requirements + Cost budget**: каждое req имеет предполагаемый AI-token cost; scope creep теперь measurable in $. **Novelty 5 / Value 4**. v2 candidate.

### Adapt
- **Game-dev quest system**: requirements как quests с prerequisites. Familiar pattern for vibe-coders (many pass through gaming). **Novelty 3 / Value 3**.
- **Musical composition DAG**: requirements как tracks, dependencies как harmonies. Creative framing, unlikely direct value.

### Modify / Magnify
- **Micro-requirements**: атомизировать до "единица работы ≤ 30 min". Counter to current loose requirements. **Novelty 4 / Risk 3**.
- **Macro-milestones**: только 3–5 milestones на проект (строже hard cap P1-tier). **Novelty 3 / Value 4**.

### Put to another use
- **Requirement graph as postmortem tool**: после релиза, какие req не shipped, какие meta-changed. **Novelty 4 / Value 4**. v2.
- **Requirement graph as onboarding doc**: new team-member reads graph, знает proiekt. **Novelty 3 / Value 4**.

### Eliminate
- **Убрать текстовое description**: требование = title + AC + tests. Force brevity. **Novelty 4 / Risk 3**.
- **Убрать status workflow** (no draft/approved lifecycle): req exists = accepted. **Novelty 3 / Risk 5** — рискованно.

### Reverse / Rearrange
- **Reverse feature order**: start from acceptance criteria → derive requirement. BDD-style as default. **Novelty 4 / Value 4**.
- **Rearrange hierarchy**: не top-down epics→stories, а bottom-up atomic req + auto-group. **Novelty 4 / Feasibility 3**.

---

## Inversion (global product-level)

### Core inversions tested

**I-1**: "Продукт не нужен" → когда?
- Для проекта с ≤5 requirements и <1 week duration — plain text достаточен. Market reality: H10 shows 20% non-tree на small. Ответ: MVP не целится на <5 req.

**I-2**: "Пользователи избегают графа" → когда?
- Mobile-only workflow (P05); junior без патtern-recognition (P03). Fix: list-first default (ADR-004).

**I-3**: "Require-first вреднее helpful" → когда?
- Когда требования не знают. Для novel AI-research или prototyping. Solution: "exploration mode" без requirements enforcement — только для first week? **Novelty 4**.

**I-4**: "Browser-based вреден" → когда?
- Air-gapped environments (P07 enterprise финсектор). Solution: self-hosted option (v2+).

**I-5**: "SaaS business model не work" → когда?
- В OSS-community сегментах (P12 Yuki, P15). Solution: Free tier + paid cloud options.

### Novel Inversion idea
**I-6**: "Requirements кодифицируют, а если **кодируют свои собственные requirements**?" Code-generated requirements from user stories в tests. **Novelty 5 / Value 3**. Interesting for v3.

---

## Crazy 8s (UI concepts — 8 idea sketches)

1. **Classic force-directed graph** (Obsidian-like) — baseline. Simple, proven.
2. **Radial "satellite"** — core req в центре, radiate dependencies. Works when core goal is ONE.
3. **Horizontal swim-lanes** — rows by milestone, columns by category. Good for team coordination.
4. **Kanban + dependency arrows** — familiar Kanban, edges на top. Feels "normal" for PMs.
5. **Dependency timeline (Gantt-like)** — time on X-axis, requirements as bars. Good for delivery planning.
6. **Tree-map** — rectangles sized by importance/effort. Abstract but compact.
7. **Matrix cross-reference** — requirements × requirements grid. Cell = connection. Dense но structural.
8. **Collapsible text-outline with inline link-indicators** — look-and-feel список, но каждая line hints на dependencies. Mobile-optimal.

**Ranked** (по suitability MVP):
- #1 (force-directed) — primary graph view
- #4 (kanban+edges) — v2 alternative для PM users
- #8 (collapsible outline) — mobile view fallback
- #3 (swim-lanes) — team-tier v2

---

## Opportunity Solution Tree (Teresa Torres)

```
Business outcome: Help solo vibe-coders finish projects without scope drift

├── Opportunity 1: Users can't enforce scope AI follows
│   ├── Solution 1a: Generate hook-configs (P24 TRIZ) ← MVP
│   ├── Solution 1b: Browser extension inline-block (P1 tier-1) ← MVP
│   └── Solution 1c: Manual enforcement-check script (fallback)

├── Opportunity 2: AI forgets context between sessions
│   ├── Solution 2a: Auto-export CLAUDE.md / .cursorrules (P6 multi-export) ← MVP
│   ├── Solution 2b: MCP integration with live-sync (P10 auto-install) ← MVP
│   └── Solution 2c: Git-commit before each AI session (user habit)

├── Opportunity 3: Requirements bloat overwhelms users
│   ├── Solution 3a: Hard cap per milestone (P2 locked+backlog) ← MVP
│   ├── Solution 3b: Force trade-off on excess (P22) ← MVP
│   └── Solution 3c: AI suggests requirement elimination (v2)

├── Opportunity 4: Non-tech founders lack visibility
│   ├── Solution 4a: Guest Link with read-only view (P2 filter) ← MVP
│   └── Solution 4b: Founder Translation Mode (v2+)

└── Opportunity 5: Visualization of dependencies
    ├── Solution 5a: Adaptive UI (list default, graph at scale) ← MVP
    ├── Solution 5b: Multiple view-types (Crazy-8 1/4/8) — v2
    └── Solution 5c: Requirements postmortem (SCAMPER reframe) — v2
```

**MVP scope candidate** (to be confirmed in Phase 7 GATE):
- Solution 1a + 1b (enforcement)
- Solution 2a + 2b (context preservation)
- Solution 3a + 3b (scope cap)
- Solution 4a (Guest Link)
- Solution 5a (adaptive UI)

Итого **7 solutions** → покрывают **5 opportunities** → **1 outcome**. Если все в MVP — риск scope creep в самом discovery (ирония). Phase 7 GATE должен срезать до 3-4.

---

## Six Thinking Hats — анализ top-3 кандидатов

### Analyzing: "Generate hook-configs + hard cap + adaptive UI" (topium MVP)

**White (factual)**:
- H4 80% validated enforcement
- H6 80% validated hard cap
- H1 50% borderline graph
- Tech complexity: hook-config gen — medium; adaptive UI — medium; hard cap — low.

**Red (intuition)**:
- Hooks feel "real engineering" — will resonate with P01, P04, P12.
- Hard cap — some fatigue risk ("one more opinionated tool").
- Graph — excitement in some, anxiety in others.

**Black (critical)**:
- Hook-config gen депендс on Claude Code / Cursor API stability; breaking changes rape.
- Adaptive UI — UX complexity costs dev time without clear payoff if users stick to one view.
- Hard cap — may cause churn в P07 enterprise case (but that's out-of-segment).

**Yellow (optimism)**:
- Hook-config может стать "the config generator for AI dev" — wider ecosystem fit.
- Adaptive UI может позволить "graph for free" — toggle zero-cost to user.
- Hard cap + enforcement = "AI can't scope-creep" tagline.

**Green (alternative creative)**:
- Вместо self-hosted hook-engine — generate configs for existing hook-frameworks (Husky, lefthook).
- Adaptive UI — AI-suggested view-switch ("this project's getting complex, try graph?").
- Hard cap — budget-based (hours/tokens), not count-based.

**Blue (process)**:
- Proceed с Phase 6.5 premortem на этих candidates.
- Phase 7 GATE — пользователь выбирает какие 3-4 из 5 opportunities в MVP.
- Phase 7.5 feasibility — specifically benchmark hook-config integration (зависит от AI-tool APIs).

---

## Key non-obvious ideas (summary)

Top 5 ideas which are **not covered by TRIZ alone**, valuable for Phase 7 GATE / Phase 9 Creative Net:

1. **Cost-budget hard cap** (SCAMPER Combine + Inversion): measure scope in $ (AI tokens) or hours, не count.
2. **BDD-inverse** (SCAMPER Reverse): start from acceptance criteria, derive requirement.
3. **Requirements postmortem** (SCAMPER Put to another use): post-launch replay.
4. **Exploration mode** (Inversion I-3): опциональный "loose" режим для prototyping.
5. **AI-suggested view-switch** (6H Green): UI proposes transition из list в graph по эвристике.

Все — v2 candidates, не MVP. Но полезны для **positioning / roadmap** в PRD.
