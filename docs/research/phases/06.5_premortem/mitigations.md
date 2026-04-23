# Mitigations (Phase 6.5, Run 1)

Систематизация failure-scenarios из `failure_scenarios.md` в actionable митигации для MVP scope (Phase 7 GATE).

---

## Must-mitigate in MVP (high prob × big/recoverable impact)

### F1 Graph overload → ADR-004 adaptive UI
- List-first default, graph toggle, complexity-triggered suggest, tutorial с маленьким example-проектом (5-7 req).
- **MVP acceptance**: activation ≥50% на session-1 (baseline для измерения).

### F3 Setup complexity → "Try first, integrate after"
- Demo mode без OAuth: "See how it works with sample project" — первые 30 sec.
- Integration setup вынесен во вторую сессию (not onboarding step 1).
- Progressive OAuth: GitHub sign-in дальше; MCP — prompted when using AI features.
- **MVP acceptance**: 0 mandatory OAuth/setup steps for landing → first requirement created.

### F4 Undifferentiated → Positioning + Phase 5 intel
- Phase 5 competitor-analyzer confirms UR quadrant (graph + AI-native) empty.
- Primary tagline: "Lock your scope. Your AI assistant honors it." (Hook-based enforcement + hard cap).
- **MVP acceptance**: homepage 5-second test — 70% of target respondents answer "what does this do?" correctly.

### F14 Scope creep (ours) → tight GATE + metric
- Phase 7 self-GATE: 3 JTBD max, 5 core features.
- Если Phase 10 PRD >7 user stories → re-GATE, убираем.
- **MVP acceptance**: Phase 10 PRD ≤7 user stories (not counting auth/admin).

### F7 Graph perf → Phase 7.5 benchmark at 1000+
- Phase 7.5 tech feasibility prototyping с 3 graph libs.
- Benchmark scenarios: 50, 200, 500, 1000, 2000 nodes.
- Target: 30fps pan/zoom на 1000 nodes; virtualization for >500.
- **MVP acceptance**: Phase 7.5 прошёл benchmark; выбрана lib с proven perf.

## Should-mitigate (medium prob × recoverable)

### F2 Hook-gen breaks → beta flag + fallback
- Feature-flag как "Hook Generation (Beta)". Users знают.
- Fallback: plain export CLAUDE.md / .cursorrules (already MVP через P6 multi-export).
- Monitor: Claude Code / Cursor changelogs (weekly check).

### F5 Enforcement paradox → graduated + override
- Soft warn during draft, hard block after lock (P15 dynamics в TRIZ).
- Per-project toggle (default on).
- Override keyword #scope-override в commit message с forced justification в notes.

### F10 Cursor / CC ships native → move fast + MCP-compat
- MVP target ship-date: 10 weeks после PRD approval (не 16).
- Build integration-first: через MCP compatible даже with native features.
- Monitor: Anthropic / Cursor blog weekly.

### F12 Low conversion → careful free-tier design
- Free: 1 project, 30 requirements, no MCP integration, no Guest Link.
- Pro $10/mo: 5 projects, unlimited requirements, MCP auto-config, Guest Link, multi-export.
- Team $30/user/mo: unlimited projects, shared workspaces, advanced enforcement (v2).
- **Early metric**: 5% free→Pro conversion в 6 weeks.

### F6 Founders gap → Guest Link covers
- Per ADR-003: Guest Link в MVP как bridge. Read-only view для founders.
- v2 roadmap: Founder Translation Mode.
- Messaging: "For you and your clients" на landing — implies founders without targeting them primary.

## Monitor (low-medium probability)

### F8 MCP flaky → engineering
- Auto-reconnect on OAuth expiry.
- Graceful degradation: if MCP down, pull latest locally generated CLAUDE.md.
- Status-indicator UX: green/yellow/red dot.

### F15 MCP ecosystem decline → multi-path fallback
- MCP + direct export (CLAUDE.md, .cursorrules, AGENTS.md, JSON) — always parallel paths.
- Not putting all eggs in MCP basket.

### F11 Linear graph feature → differentiator clarity
- Tagline differentiation: "AI-native" vs Linear's "general-purpose graph".
- If Linear ships — pivot messaging к "Requirement-specific graph", не "graph in general".

### F9 Toggle UX issues → iteration
- Animated transition list↔graph (200ms fade/shift).
- Visual hint на toggle: "Same data, different view".
- Usability testing post-launch.

### F16 Perfectionism → timebox
- Phase 7.5 — hard cap 3 subagent spawns (per META_PLAN).
- "60fps на 300 nodes" — good enough, не оптимизируем дальше в MVP.

## Accept as risk (low probability)

### F13 Enterprise sink → explicit NOT-targeted
- Landing: "For indie developers and small teams".
- Enterprise inquiries → waitlist, не engineering time.

---

## MVP Scope Implications (feed into Phase 7 GATE)

Из mitigations выводы для MVP boundaries:

### In MVP (must-haves per F1-F7, F10, F12, F14)
1. **List view + Graph view toggle** (ADR-004, mitigates F1, F9)
2. **Hook-config generation** for Claude Code + Cursor (mitigates F4 differentiator, flagged beta per F2)
3. **Hard scope cap** per-milestone with locked-vs-backlog (mitigates F14, differentiator F4)
4. **Multi-export** (CLAUDE.md, .cursorrules, JSON, AGENTS.md) (F15 fallback, F2 fallback)
5. **MCP integration** with Claude Code (progressive OAuth per F3, beta-labeled per F8)
6. **Guest Link** read-only view (F6 founder bridge, Phase 7 scope with ADR-003)
7. **Demo mode** без auth, с sample project (F3 mitigation)
8. **Onboarding tutorial** с 5-7 req example (F1 mitigation)
9. **Requirement entity** с id/title/AC/status/owner (core data model)
10. **Free tier 1 project + 30 req** (F12)

### NOT in MVP (explicit non-goals)
- Advanced enforcement (CI/CD hooks, team-wide) — v2.
- Founder Translation Mode (full) — v2, Guest Link is enough for MVP.
- Self-hosted / on-prem — v3+.
- Team collaboration (multi-user workspaces) — v2.
- Advanced graph (3D, clustering, AI-layout) — v2+.
- Progress timeline / Gantt views — v2.
- Cost-budget hard cap (instead of count) — v2.
- BDD-inverse workflows — v2+.

### Open questions for Phase 7 GATE
- Include tangential scope-analysis features (e.g., "detect conflicting requirements")?
- Include observability binding (requirement → prod metric)?
- Include AI auto-suggest requirements?

→ All three: **NO for MVP** (scope creep F14). Potential v2.

---

## Go/No-go MVP criteria (self-validation before Phase 10 PRD)

Вход в Phase 10 требует all of:
- [ ] Все 10 must-have features в scope (numbered above)
- [ ] Каждый must-have имеет 1-2 user stories в PRD
- [ ] Каждый non-goal явно listed в PRD non-goals section
- [ ] Success metrics covered: activation (F1), adoption funnel (F3), differentiator-test (F4), conversion (F12)
- [ ] Phase 7.5 feasibility проверил F7 graph perf — passed

Если не all checked — revisit scope или feasibility перед PRD.
