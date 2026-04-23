# MVP Scope (Phase 7 self-GATE, Run 1)

> **Пользователь асleep**, Phase 7 решение принято автопилотом на основе: validation_matrix (Phase 4), premortem mitigations (Phase 6.5), TRIZ solutions (Phase 6), ADR-001 до ADR-004.
> См. `docs/adr/ADR-005-run1-mvp-scope.md` для полного rationale.

## Primary segment (1)

**Solo vibe-coders** — indie developers, freelancers, и small-team leads, использующие AI-ассистенты (Claude Code, Cursor, Windsurf) для 60–95% кода.

**Обоснование**:
- H7 partially validated: solo self-ID 47%, pain intensity 8/10 — второе место, но **самое consistent** сообщество (vs. founders 9/10 но "другая pain visibility").
- Desk evidence: большинство из 42 verbatim-цитат — solo (Cursor Forum + r/cursor + r/vibecoding).
- Clearest JTBD: scope drift + context loss directly expressed.
- Echoes tworeqs "wave 1 AI-разработчики".

## Primary JTBDs (2)

### JTBD-1: Scope Drift Protection (H2 top-1, 53% direct signal)
> **When** I ask my AI-assistant to do a targeted task, **I want** my defined scope to be enforced at commit-time, **so** the AI cannot silently add features I didn't approve.

### JTBD-2: Context Preservation Across Sessions (H3 co-primary, 80% top-2)
> **When** I start a new AI-coding session, **I want** my requirement spec to be automatically loaded into AI's context, **so** I don't have to re-explain requirements every session.

## Minor JTBD (1) — через Guest Link bridge

### JTBD-3: Client/Stakeholder Visibility (NI-1 + ADR-003)
> **When** I work with a non-technical client or stakeholder, **I want** to share a read-only view of current scope + progress, **so** they see exactly what's being built without me explaining technical details.

**Not primary** (не меняет core product), но built-in feature per ADR-003.

## Core MVP Features (7)

### Feature 1: Locked-Scope-with-Milestones
- Scope разделён на **locked** (enforceable) vs **backlog** (free-form).
- Hard cap configurable per milestone (default 5 requirements).
- Attempting to exceed locked count → force trade-off UI ("remove one to add one").
- User stories: ≥2.

### Feature 2: Hook-Config Generator (Beta)
- Generate `.claude/hooks/scope-check.sh` + `.cursor/hooks/*.toml` (if exist) + AGENTS.md-compliant configs.
- Triggered by changes to locked scope.
- Hook blocks commits containing changes не описанных в locked requirements.
- **Beta flag** (mitigation F2).
- User stories: ≥2.

### Feature 3: Adaptive UI (list + graph toggle)
- Default view: **list** (hierarchical, foldable).
- Graph view accessible via top-bar toggle.
- Suggestion-prompt при project >20 req ИЛИ ≥30% non-tree connections.
- Single data model (ADR-004).
- User stories: ≥2.

### Feature 4: Multi-Export to AI-Tool Formats
- One-click export: CLAUDE.md, .cursorrules, AGENTS.md, JSON (для API), Markdown.
- Auto-sync на changes (user-toggleable).
- User stories: ≥1.

### Feature 5: MCP Integration (Claude Code primary)
- OAuth-based MCP server.
- AI agent reads/proposes requirements при each session start.
- Progressive OAuth (не required for demo mode).
- **Beta flag** (mitigation F8).
- User stories: ≥1.

### Feature 6: Guest Link (read-only stakeholder view)
- Public read-only URL to project.
- Filtered view: scope + progress, hides internal statuses/owners/AC details.
- One-click generate per project.
- User stories: ≥1.

### Feature 7: Demo Mode + Onboarding Tutorial
- Try without signup — sample project (Todo app с 7 req) loads instantly.
- Tutorial highlights: add req → lock → generate hook → graph view.
- After tutorial — CTA "start your project".
- User stories: ≥1.

**Total user stories target**: ≤10 (per mitigation F14 scope-creep prevention).

## Architecture choices

- **Delivery**: SaaS (H12 rejected Git-native primary). Hosted cloud.
- **Data storage**: Postgres-backed graph (nodes + edges). Single source of truth.
- **Sync**: Git-export as feature (via P6 multi-export). Not Git-native architecture.
- **Auth**: GitHub OAuth preferred (target audience DL). Email fallback.
- **Frontend**: React (standard for vibe-coders; they'll grok it).
- **Graph lib**: TBD after Phase 7.5 feasibility (candidates: Cytoscape, Sigma, ReactFlow).

## Pricing (MVP launch)

- **Free**: 1 project, 30 requirements, list-only (no graph), no MCP, no Guest Link
- **Pro $10/mo**: 5 projects, unlimited reqs, graph view, MCP beta, Guest Link, exports
- **Team $30/user/mo**: Pro + shared workspaces + advanced enforcement (v2 feature-flag; technically in Pro tier в MVP)

Rationale: H8 93% $5+, 67% $20+. Free tier sized для adoption (not revenue); Pro — sweet spot для primary segment.

## Positioning (primary tagline candidates)

1. **"Lock your scope. Your AI assistant honors it."** — direct, enforcement-first.
2. **"Requirements graph that AI can't violate."** — graph + enforcement.
3. **"Stop vibe-coding chaos. Define what's in, block what's not."** — aggressive, solves-pain.

**Default candidate**: #1. Phase 9 creative-net финализирует.

## Success metrics (PMF criteria)

| Metric | Target (6-month post-launch) |
|--------|------------------------------|
| Sign-ups | 3,000+ |
| Activation (1st req locked) | ≥50% of sign-ups |
| Day-30 retention | ≥25% |
| Free→Pro conversion | ≥5% в 6 weeks |
| NPS | ≥30 |
| Hook-config usage (Pro users) | ≥60% |
| Graph-view usage (≥20 req projects) | ≥40% |

**North Star**: **Locked requirements per user per week** — measures active scope-management behavior.

**PMF signal** (per Sean Ellis): ≥40% пользователей "very disappointed" if product disappeared.

## Migration / Onboarding story

- **From scratch**: demo mode → tutorial → real project creation.
- **From Linear**: one-click import — Linear issues → megaProduct requirements (via Linear API).
- **From Notion/Docs**: manual paste → AI-structured requirement extraction (echoes tworeqs Document Mode).
- **From CLAUDE.md**: paste existing CLAUDE.md → extract requirement-like bullets → accept/reject pending.

## Non-goals

→ См. `non_goals.md` для полного списка.

## Phase 7.5 Feasibility questions

Phase 7.5 должен ответить:
1. Graph lib perf: 30fps pan/zoom на 1000 nodes? (F7 mitigation)
2. Hook-config generation practicality: валидный synтаксис для Claude Code + Cursor, stable to updates? (F2)
3. MCP OAuth stability: can we maintain session across hour-long gaps без user intervention? (F8)
4. Adaptive UI: технически возможно single-data-model / dual-view в React без re-render thrashing? (F9)

Если любой из 4 fails → open ADR, revisit scope.
