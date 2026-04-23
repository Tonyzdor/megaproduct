# Solution Directions (TRIZ 40 + Reversal + Creative Toolkit)

Для каждого C из `contradictions.md` применены:
- Релевантные из 40 TRIZ principles
- Reversal (top-3 C1-C3)
- Плюс SCAMPER / Inversion / Crazy 8s / Six Thinking Hats ideas

Ранжирование: **value × novelty × feasibility** (1-5 каждое). MVP-candidates = value ≥ 4 AND risk ≤ 3.

---

## C1: Enforcement ⟷ Adoption simplicity

### TRIZ solutions

**P1 — Segmentation (принцип #1)**: Разбить enforcement на tiers.
- Tier 1 (low-friction): browser extension блокирует Cursor/Claude Code commits сверх scope inline. Zero CI/CD setup.
- Tier 2: GitHub Action / CI hook для team workflow.
- Tier 3: Full self-hosted CLI для power users.
- **Value 5 / Novelty 4 / Feasibility 3**. MVP = Tier 1.

**P15 — Dynamics (принцип #15)**: Enforcement адаптируется к stage.
- During draft: soft warn ("scope not yet locked").
- After lock: hard block.
- User doesn't get mode-choice overhead; система знает по state.
- **Value 4 / Novelty 3 / Feasibility 4**.

**P24 — Intermediary (принцип #24)**: Use existing enforcement (Claude Code hooks API, Cursor rules).
- Вместо нашего hook-engine — **генерируем hook-configs** (e.g., .claude/hooks/scope-check.sh) на основе scope в нашем graph.
- **Value 5 / Novelty 4 / Feasibility 5**. Очень сильный MVP-candidate: zero new infra, интеграция с existing tooling.

### Reversal
"Что если enforcement не нужен?" → prompts могут работать, если spec machine-readable + агент reading every turn. Reality check: Phase 4 H4 80% rejects this. Reversal **rejected**, strengthens enforcement direction.

### SCAMPER
- **Substitute**: hook → git pre-commit hook (уже знаком devs)
- **Combine**: hook + IDE-inline-tooltip (Cursor rules panel warn)
- **Adapt**: ESLint-style enforcement (devs already understand)
- **Eliminate**: убрать prompts entirely если enforcement — default

### Рекомендация для MVP
**P24 (generate hook-configs) + P1 tier-1 (browser extension)** — 2 формы, same underlying logic. Low-friction adoption + power.

---

## C2: Graph power ⟷ Small-project usability

### TRIZ solutions

**P15 — Dynamics**: Graph "растёт" с проектом (ADR-004 adaptive). Already decided.

**P17 — Another dimension**: Вместо 2D graph — **1.5D hybrid**: node = card в list, edges = collapsible dependency-indicators под каждой card. "Граф как footer-list".
- **Value 3 / Novelty 5 / Feasibility 4**. Интересный middle-ground.

**P25 — Self-service**: User сам задаёт "complexity threshold" (при скольких req показать graph suggestion).
- **Value 3 / Novelty 2 / Feasibility 5**. Просто, но не решает core.

**P32 — Color changes**: Graph available always, но для малых проектов — серый mute (available, но не pushing).
- **Value 3 / Novelty 3 / Feasibility 5**.

### Reversal
"Что если graph — always-default, list — power-user альтернатива?" → Phase 4 показал противоположное. Reversal rejected.

### Crazy 8s — alternative visualizations
1. **2D force-directed** (classic Obsidian) — baseline
2. **Radial/sun** (центр — MVP goal, радиальные branches — requirements)
3. **Swim-lanes** (horizontal, grouped by category)
4. **Dependency timeline** (Gantt-like, но для requirements)
5. **Kanban + dependency edges** (cards с arrows)
6. **Tree-map** (size by importance)
7. **Matrix** (requirements × requirements, cell = dependency)
8. **Text-outline collapsible** (indent + fold; borderline "list+graph hybrid")

**Ranked candidates**:
- Force-directed (1) — MVP default для graph view.
- Kanban+edges (5) — familiar, может замещать graph для продуктовых PMs.
- Text-outline (8) — лучший компромисс для мобильного UX.

### Рекомендация для MVP
**P15 (ADR-004 adaptive) + Crazy-8 #1 (force-directed)** для primary graph.
v2: Crazy-8 #5 (kanban+edges) как alternative view для PM-personas.

---

## C3: Scope discipline ⟷ Flexibility

### TRIZ solutions

**P15 — Dynamics**: Hard cap применяется per milestone / phase, не per project.
- MVP milestone: hard cap 5 requirements.
- После approve — новый milestone, новый cap.
- **Value 5 / Novelty 4 / Feasibility 4**.

**P2 — Taking out (принцип #2)**: Separate "locked" от "backlog". Locked = hard cap. Backlog = unlimited drafts.
- **Value 5 / Novelty 3 / Feasibility 5**. Классический Scrum pattern, но с lock semantics.

**P22 — Blessing in disguise**: При attempt добавить 6-ю requirement — **система предлагает сначала remove одно** (force trade-off).
- **Value 4 / Novelty 4 / Feasibility 4**.

### Reversal
"Что если нет hard cap, и user сам disciplines?" → H6 80% rejects. Reversal weak.

### Inversion
"Что если cap — не number, а budget hours?" → interesting: user оценивает effort, cap = hours budget. **Novelty 4**, но требует accurate estimates (AI помогает?).

### Рекомендация для MVP
**P2 (locked vs backlog) + P22 (forced trade-off on 6-th)** — combined. Locked section = hard cap; attempting to exceed — prompt to remove one.

---

## C4: SaaS ⟷ Git-native

### TRIZ solutions

**P24 — Intermediary**: Git-sync as background feature. User работает в SaaS UI, push-кнопка экспортирует в `.context/requirements.yaml` в репо.
- **Value 4 / Novelty 3 / Feasibility 4**.

**P7 — Nested**: SaaS UI over Git-backed data (user-facing SaaS, underlying storage в user's repo).
- **Value 5 / Novelty 4 / Feasibility 2** (difficult — требует auth в user's Git).

**P6 — Universality**: Export formats (Markdown для Git, CLAUDE.md для Claude Code, .cursorrules для Cursor, OpenAPI для API) — one-click multi-export.
- **Value 4 / Novelty 3 / Feasibility 5**. Easy win.

### Рекомендация для MVP
**P6 multi-export** в MVP (echoes tworeqs Context Engine). P24 background-sync — v2.

---

## C5: MCP must-have ⟷ Newbie barrier

### TRIZ solutions

**P10 — Preliminary action**: MCP auto-install on signup. User grant OAuth once → system configures MCP for Claude Code / Cursor / Windsurf automatically.
- **Value 5 / Novelty 4 / Feasibility 3** (tech complexity auth).

**P25 — Self-service**: Skip MCP — manual export CLAUDE.md / .cursorrules как alternative.
- **Value 3 / Novelty 2 / Feasibility 5**.

**P32 — Color changes (visibility)**: MCP status indicator — green "connected", yellow "configure me", grey "not using". Progressive disclosure.
- **Value 3 / Novelty 2 / Feasibility 5**.

### Рекомендация
**P10 (auto-install) + P25 (fallback manual export)** — double path. Newbies — manual. Power users — auto.

---

## C6: Founder visibility ⟷ Developer depth

### TRIZ solutions (partial — main resolution in ADR-003)

**P2 — Taking out**: Guest Link view = simplified graph, read-only, hides internal details (status, owner). Только scope + progress.
- **Value 4 / Novelty 3 / Feasibility 5**.

**P17 — Another dimension**: Guest view adds timeline/progress dimension that internal view hides by default.
- **Value 3 / Novelty 4 / Feasibility 4**.

### Рекомендация
**P2 Guest Link** — simple filter over main graph. v2 adds progress-timeline (P17).

---

## C7: Meta AI cheapness ⟷ Alignment cost

### TRIZ solutions

**P23 — Feedback**: Every AI suggestion — requires explicit human lock before it counts as scope. Decision load surfaces.
- **Value 5 / Novelty 3 / Feasibility 4**.

**P15 — Dynamics**: Decision queue с "review later" option + SLA. User batches decisions.
- **Value 3 / Novelty 3 / Feasibility 4**.

### Рекомендация
**P23 explicit lock** — MVP core принцип. Каждая AI-proposed requirement имеет status = `pending`, user promotes к `accepted` осознанно.

---

## Top MVP-candidate solutions (ranked)

| Solution | Value | Novelty | Feasibility | Applies to |
|----------|-------|---------|-------------|------------|
| **P24 — Generate hook-configs (Claude Code + Cursor)** | 5 | 4 | 5 | C1, C5 |
| **P2/P22 — Locked vs backlog + forced trade-off** | 5 | 4 | 4 | C3 |
| **P23 — Explicit lock on AI suggestions** | 5 | 3 | 4 | C7 |
| **P6 — Multi-export (CLAUDE.md, .cursorrules, YAML)** | 4 | 3 | 5 | C4 |
| **P2 — Guest Link simplified view** | 4 | 3 | 5 | C6 |
| **P10 — MCP auto-install** | 5 | 4 | 3 | C5 |
| **P15 Dynamics — Adaptive UI (ADR-004)** | 4 | 3 | 3 | C2 |
| **P15 Dynamics — Per-milestone hard cap** | 5 | 4 | 4 | C3 |
| **Crazy-8 #1 — Force-directed graph** | 4 | 2 | 3 | C2 |

## Differentiator candidates (novelty ≥ 4, validated signal)

1. **Generate hook-configs** — нового conceptually: сам требования knows your AI tool config, spawning hooks.
2. **Adaptive UI с data orthogonality** — not common, power move.
3. **Per-milestone hard cap** с scope-lock semantics — unique positioning.

Эти три — **potential core differentiators MVP**.

## NOT-in-MVP (сознательный отсев)

- 3D-graph, VR-requirements (Crazy 8s #7-8) — premature creativity.
- Full Git-native (P7 nested) — сложность без clear ROI в MVP.
- Progress-timeline on guest view (P17) — v2.

## Что ещё нужно от Phase 5 competitors

Проверить, делает ли кто из competitors **hook-config generation**. Если да — differentiator слабеет. Если нет — подтверждение unique positioning.
