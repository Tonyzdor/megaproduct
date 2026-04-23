# Product Requirements Document — Run 1 MVP

**Project**: megaProduct (working name; branding TBD)
**Version**: Run 1 / v0 (awaiting Phase 5 competitors + Phase 7.5 feasibility for finalization)
**Date**: 2026-04-15

> **Status**: Draft. Finalization pending return of competitor-analyzer и tech-feasibility-checker subagents. Non-Phase-5/7.5-dependent sections are final.

---

## Executive Summary

**megaProduct** — SaaS для solo vibe-coders, которые теряют контроль scope при активном AI-coding. Три connected outcomes:
1. **Lock scope** — hard cap + enforcement через auto-generated hooks (Claude Code, Cursor).
2. **Preserve context** — MCP integration + CLAUDE.md auto-export держит AI synchronised с requirements.
3. **Share visibility** — Guest Link для stakeholders видеть scope без technical complexity.

**Positioning**: *"Lock your scope. Your AI assistant honors it."*

**Market**: $1.59B RM рынок → $8-11B @ 2033 (9% CAGR). Primary segment: solo vibe-coders (est. 89K r/vibecoding active, 25% YC startups 95%+ AI-generated).

**MVP target ship**: 10 weeks post-PRD approval.

---

## Problem

При AI-вайб-кодинге требования **дрейфуют** из-за pattern-matching behavior AI-ассистентов. Users теряют часы на post-AI cleanup scope creep ("add button becomes add 5 pages" — Q4 voice of customer). Context теряется между sessions. Prompt-based rules игнорируются (Q29 "200 lines of rules, ignored them all"). Единственное работающее решение — **enforcement at code-level (hooks)**, validated 80% в synthetic panel.

Existing tools не адекватны:
- **Jira / Linear / Notion** — general-purpose PM, не AI-aware, no enforcement.
- **Tessl / Kiro / ChatPRD** — AI-native, но no graph + no enforcement layer.
- **DIY tools** (OpenSpec, Specd, Traycer) — fragmented, individual hacks.

**Gap (expected per facts + Phase 5)**: AI-native + requirement-specific + enforcement + adaptive visualization.

---

## Target segment

**Primary**: Solo vibe-coders (freelance + indie).
- **Size** (from desk signals): ~89K r/vibecoding + adjacent communities = TAM 500K+ developers globally.
- **WTP**: 93% of synth panel готовы $5+/mo, 67% — $20+/mo. Pro tier $10 — sweet spot.
- **Primary pain intensity** (H2+H3): scope drift top-1, context loss co-primary.

**Secondary** (via Guest Link bridge, per ADR-003):
- Non-tech founders working with freelancers.
- Not targeted directly but receive value через primary user's Guest Link.

**Out of scope** (non-goals, per non_goals.md):
- Enterprise, teams >10, regulated industries.

---

## Jobs to be Done

### JTBD-1: Scope Drift Protection (primary, H2 top-1)

> When I ask my AI-assistant to do a targeted task, I want my defined scope to be enforced at commit-time, so the AI cannot silently add features I didn't approve.

**Acceptance**:
- User locks scope → hook generated automatically
- AI attempts out-of-scope change → hook blocks, requires explicit override

### JTBD-2: Context Preservation (primary, H3 co-primary 80%)

> When I start a new AI-coding session, I want my requirement spec to be automatically loaded into AI's context, so I don't have to re-explain requirements every session.

**Acceptance**:
- CLAUDE.md / .cursorrules auto-regenerate on requirement changes
- MCP integration offers live-sync через OAuth
- Fallback: manual download when MCP unavailable

### JTBD-3: Stakeholder Visibility (minor, per ADR-003 Guest Link)

> When I work with a non-technical client/stakeholder, I want to share a read-only view of scope + progress, so they see what's being built без technical decomposition.

**Acceptance**:
- One-click Guest Link generation
- Mobile-friendly read-only view
- Filtered: accepted reqs only, hides internal states

---

## Personas (reference to Phase 4)

См. `docs/research/phases/04_synthetic_panel/personas.md`.

**Primary for messaging**:
- P01 Alex — solo SaaS builder, 75-90% AI-ratio
- P02 Jordan — AI-first freelancer, 85-95% AI-ratio
- P04 Kim — senior mentor, selective AI-user

**Secondary exposure**:
- P10 Sofia — non-tech founder (Guest Link recipient)

**Anti-personas filter**:
- P14 Heinrich (enterprise architect) — explicit non-target
- P15 Dr. Nora (ML researcher) — explicit non-target

---

## User Stories + Acceptance Criteria

### US-1: Lock scope для milestone
**As a** solo vibe-coder
**I want to** select my top 3 requirements for my next milestone and lock them
**So that** my AI-assistant can't accidentally expand scope during coding

**AC-1.1**: When milestone contains ≤3 accepted reqs, user can click "Lock" and milestone moves to locked state.
**AC-1.2**: When trying to lock а milestone with >3 (или configured cap) accepted reqs, UI shows forced trade-off modal: "Remove X reqs to lock".
**AC-1.3**: After lock, attempting to add requirement triggers: if cap not reached → adds; if cap reached → shown inline disabled state "3 of 3 max".
**AC-1.4**: Badge "X of N max (can change)" visible on milestone header при all times.

### US-2: Auto-generate hook configs
**As a** Claude Code / Cursor user
**I want** hook configs generated automatically from my locked scope
**So that** my AI assistant is actually blocked from out-of-scope changes at commit-time

**AC-2.1**: On lock of milestone, system generates hook config files for enabled integrations (Claude Code, Cursor).
**AC-2.2**: Hook config syntax validated against current AI-tool APIs (beta — 95% compat target).
**AC-2.3**: On hook-gen failure, system offers manual download CLAUDE.md / .cursorrules alternative.
**AC-2.4**: Beta badge explains: "Hook auto-generation is in beta. Fallback manual export always available."

### US-3: Switch between list and graph views
**As a** user with projects of varying complexity
**I want to** switch between list and graph views with one click
**So that** I can use the mental model that fits my current task

**AC-3.1**: Default view on project open — list (ADR-004).
**AC-3.2**: Top-bar toggle switches to graph view; data identical, rendering different.
**AC-3.3**: On projects ≥20 reqs AND ≥30% non-tree edges, UI shows inline suggestion: "Your project is complex — try graph view".
**AC-3.4**: User preference persisted per project.
**AC-3.5**: Switch completes in <1 sec on project with 100 requirements.

### US-4: Export requirements to AI-tool formats
**As a** user
**I want** one-click exports to CLAUDE.md, .cursorrules, AGENTS.md, JSON, Markdown
**So that** I can integrate with my existing workflow

**AC-4.1**: From project settings, user clicks "Export → [format]" dropdown.
**AC-4.2**: File downloads immediately OR (Pro) auto-syncs to designated path в Git repo.
**AC-4.3**: Auto-sync runs on every requirement change (debounced 30 sec).

### US-5: MCP integration with Claude Code (Pro tier)
**As a** Claude Code power user
**I want** my requirement spec available live в Claude Code session
**So that** I don't have to re-upload CLAUDE.md after each change

**AC-5.1**: One-time OAuth setup в Pro tier settings.
**AC-5.2**: Claude Code MCP-client reads `get_requirements(project_id)` → receives accepted reqs.
**AC-5.3**: Agent proposes new req → creates AiSuggestion (status=pending).
**AC-5.4**: OAuth re-authentication handled automatically every 24h.
**AC-5.5**: On MCP failure, UI shows status indicator + fallback manual export.
**AC-5.6**: Beta flag disclosure.

### US-6: Share via Guest Link
**As a** freelancer with a non-technical client
**I want** to share a mobile-friendly read-only link of my project scope
**So that** my client sees what I'm building without технические vocabulary

**AC-6.1**: Project settings → "Generate Guest Link" → URL + revoke button.
**AC-6.2**: Guest URL serves mobile-friendly read-only view: accepted reqs only, parent-of + depends-on edges, hide conflicts/refines/relates-to.
**AC-6.3**: Default expires_at = null (permanent); user can set expiry в settings.
**AC-6.4**: Revoke button prominently visible в project settings — invalidates link immediately.

### US-7: Try demo without signup
**As a** prospective user
**I want to** try the product for 2 minutes без signing up
**So that** I understand value before committing

**AC-7.1**: Landing page CTA "Try demo (no signup)" opens 10-sec animated tour.
**AC-7.2**: After tour: сample project (todo app, 7 reqs, 3 edges) в interactive sandbox.
**AC-7.3**: Two post-demo CTAs: "Clone this demo to your account" or "Start blank project" — both require signup.

### US-8: Review AI-suggested requirements (Pro)
**As an** MCP user
**I want to** batch-review AI-proposed reqs с swipe UI
**So that** I can process them quickly without scope bloat

**AC-8.1**: Pending suggestions accumulate в "Suggestions" badge в nav.
**AC-8.2**: Click → batch review: card-based UI per suggestion, keyboard K (keep → pending-req) / R (reject) / S (skip).
**AC-8.3**: Pending >14 days → auto-archived (status=rejected).
**AC-8.4**: "Keep" promotes to req status=pending (не автоматически accepted).

### US-9: Version history access
**As a** user
**I want to** see history of requirement changes
**So that** I understand what evolved и when

**AC-9.1**: Each requirement card has small icon "↻ N" где N = version count.
**AC-9.2**: Click → modal timeline: version list с timestamp, changed_by, change_reason, diff snippet.
**AC-9.3**: Read-only (no revert button в MVP).

### US-10: Pricing tier selection
**As a** new user
**I want** clear distinction between Free and Pro tiers
**So that** I can choose based on my needs

**AC-10.1**: Free tier: 1 project, 30 requirements, list-only, no MCP, no Guest Link, exports (manual only).
**AC-10.2**: Pro $10/mo: 5 projects, unlimited reqs, graph view, MCP beta, Guest Link, auto-sync exports.
**AC-10.3**: Team $30/user/mo: Pro + shared workspaces + advanced enforcement (v2 feature-flag, не advertised в MVP landing).
**AC-10.4**: Upgrade path within app, single-click Stripe checkout.

**Total: 10 user stories** — at the limit per F14 scope-creep mitigation.

---

## Non-goals (explicit — critical for F14)

См. `docs/research/phases/07_scope_selection/non_goals.md` для полного списка. Top-level:

- Не для enterprise / teams >10 / regulated industries.
- Не заменяем Jira/Linear (integrate, не compete).
- Не Founder Translation Mode full (v2).
- Не 3D / VR / advanced graph.
- Не mobile app (Guest Link mobile-friendly enough для MVP).
- Не multi-user real-time edit.
- Не AI auto-accept (user must review).
- Не revert-to-version (v2).

---

## Success Metrics / PMF Criteria

| Metric | Target (6-month post-launch) | Source |
|--------|------------------------------|--------|
| Sign-ups | 3,000+ | CPO |
| Activation (1st req locked) | ≥50% | F1 mitigation |
| Day-30 retention | ≥25% | Standard |
| Free → Pro conversion | ≥5% в 6 weeks | F12 mitigation |
| NPS | ≥30 | Standard |
| Hook-gen success rate | ≥95% (beta graduation) | F2 mitigation |
| Demo → signup conversion | ≥10% | CMO |
| MCP-usage Pro tier | ≥60% | H9 validation |
| Graph-view usage (projects ≥20 req) | ≥40% | H1 validation |
| Swipe-review engagement | ≥70% suggestions получают verdict в 14 days | F3 |

**North Star**: **Locked requirements per user per week** — active scope-management behavior.

**PMF signal (Sean Ellis)**: ≥40% of paying users "very disappointed" if product disappeared.

---

## Migration / Onboarding Story

1. **Landing page** → "Try demo" (no signup) → 10-sec animated tour → interactive sample project (todo-app, 7 reqs, 3 edges).

2. **Post-demo**:
   - CTA: "Clone demo to your account" → signup → demo project cloned as their first.
   - CTA: "Start blank" → signup → empty project w/ hint "Add first requirement".

3. **First session**:
   - Guided hint: "Add 3 requirements for your next milestone, then lock"
   - After first lock: "Nice! Want me to generate hooks for your Claude Code? (Requires one-time OAuth)"
   - Progressive OAuth — не blocking first-experience.

4. **From existing workflows**:
   - From Linear: "Import issues" (Linear API) — maps issues → requirements.
   - From Notion/Docs: paste Markdown → AI structures into requirements (Document Mode, echoes tworeqs).
   - From CLAUDE.md: paste existing → extract req-like bullets → all in pending status for review.

5. **Re-engagement email (day 7)**:
   - If locked 0 milestones: "Here's how to lock your first scope" (video).
   - If locked 1+ milestones: "You've locked N reqs — want to integrate Claude Code / Cursor hooks?"

---

## Tech Architecture (preliminary — finalize after Phase 7.5)

### Stack
- **Frontend**: React + TypeScript, Tailwind CSS (Linear/Notion-familiar aesthetic)
- **Graph lib**: TBD (Phase 7.5 benchmark. Candidates: Cytoscape.js, Sigma.js, ReactFlow, vis-network)
- **Backend**: Node.js / TypeScript, Postgres (requirements + edges), Redis (cache для hooks)
- **Auth**: GitHub OAuth primary, email secondary (magic link)
- **Hook-gen**: Node.js-hosted service, templates для Claude Code / Cursor hook syntax
- **MCP server**: Standalone MCP server implementing `get_requirements`, `propose_requirement`, `check_scope` endpoints
- **Export pipeline**: Background jobs, debounced syncs к Git / API endpoints
- **Hosting**: Vercel (frontend) + Railway / Fly.io (backend) + Neon (Postgres)

### Data model
См. `docs/research/phases/08_data_model/*` — entities, graph_schema, lifecycle.

### Non-negotiable architectural constraints
- Single graph data model serves both list и graph views (ADR-004 orthogonality).
- Graceful MCP fallback via multi-export (P6 TRIZ).
- Append-only version history (no mutation).

---

## Risks & Mitigations

См. `docs/research/phases/06.5_premortem/mitigations.md`. Top risks:

| # | Risk | Mitigation в MVP |
|---|------|------------------|
| F1 | Graph cognitive overload | Adaptive UI (ADR-004), tutorial с малым example |
| F3 | Setup complexity | Demo mode без OAuth; progressive OAuth |
| F4 | Undifferentiated от competitors | Hook-gen + hard cap + adaptive UI — unique combo; Phase 5 verifies |
| F7 | Graph perf на 1000+ nodes | Phase 7.5 benchmark required; virtualization + clustering |
| F14 | Our scope creep | ≤10 user stories (this PRD), strict non-goals |

---

## Timeline / Roadmap

### MVP (10 weeks post-PRD approval)
- Week 1–2: Data layer (entities, edges, Postgres schema) + Auth
- Week 3–4: List view + requirement CRUD + milestone lock + hard cap
- Week 5: Multi-export (CLAUDE.md, .cursorrules, AGENTS.md, JSON)
- Week 6–7: Graph view (chosen lib) + adaptive toggle
- Week 8: Hook-gen service (Claude Code + Cursor)
- Week 9: Demo mode + onboarding tutorial + Guest Link
- Week 10: MCP integration + pricing/auth polish + beta launch

### v1.5 (post-PMF signal)
- Template library
- "Enforce" tagline A/B
- Team workspaces
- Mobile companion view (collapsible outline)

### v2 (post-PMF)
- Revert-to-version
- Full Founder Translation Mode
- Advanced enforcement (CI/CD deep integration)
- Self-hosted option (enterprise waitlist)

### v3+
- AI auto-suggestions refinement
- Cost-budget hard caps
- BDD-inverse workflow
- Observability binding
- Marketplace templates

---

## Open items awaiting subagent return

### Phase 5 (competitor-analyzer в background)
- Verify UR quadrant (graph + AI-native) empty or occupied.
- If occupied — ADR-revise positioning.
- Potential updates to differentiator section.

### Phase 7.5 (tech-feasibility-checker в background)
- Graph lib choice: TBD → choose после benchmark.
- Hook-gen API stability: verify Claude Code + Cursor APIs viable.
- MCP OAuth robustness: verify can sustain 24h+ sessions.
- Adaptive UI rendering: precedents verified.

Если feasibility blocks 2+ features — scope revisit required (update this PRD).

---

## Glossary

См. `docs/research/phases/10_prd/glossary.md` (создаётся отдельно).

---

## Success criteria for this PRD itself

- [x] ≤10 user stories
- [x] Non-goals section explicit
- [x] Success metrics include F1-F14 mitigation signals
- [x] Migration/onboarding story present
- [ ] Tech architecture finalized (awaiting Phase 7.5)
- [ ] Competitor positioning confirmed (awaiting Phase 5)
- [x] Acceptance criteria per user story
- [x] Each MVP feature maps to ≥1 user story

**Status**: **DRAFT** — 2 sections pending subagent returns. Otherwise ready for Phase 10 self-critique + Run 2/3.
