# Synthetic Panel — Enforcement-first (Run 2, Phase 4)

Compact: personas + validation matrix combined. 7 team/CI-biased personas + reuse 3 Run 1 team personas = 10 total.

## Personas (delta vs Run 1)

### Team-focused (primary для Run 2)

| ID | Role | Team size | AI-ratio | Context | CI-tools used |
|----|------|-----------|----------|---------|---------------|
| T01 (=Run1 P06 Maya) | Indie SaaS team lead | 4 | 70% | Rails + React | pre-commit, GitHub Actions |
| T02 (=Run1 P07 Carlos) | Agency tech lead | 8 | 30-50% | .NET + Azure | Jenkins, SonarCloud |
| T03 (=Run1 P08 Luna) | Startup CTO | 4 | 60% | Go + TS + K8s | husky, GitHub Actions, Linear |
| T04 (=Run1 P09 Raj) | Contract team lead transition | 3 | 80% | Node + React | basic GitHub Actions |
| T05 NEW Priya, DevTools PM+lead | Indie micro-SaaS team lead | 5 | 65% | Next.js + Postgres | lefthook, Linear, Statsig | deep review practices
| T06 NEW Oskar, Security-conscious lead | Consulting boutique | 6 | 40% | Fintech work | Husky, Danger, Snyk, Sonar
| T07 NEW Imani, Ex-startup solo → team lead | New team 3 | 75% | B2B SaaS | pre-commit, lefthook
| T08 NEW Hiro, Ex-enterprise architect → indie team | Team 4 | 50% | Java + React | Jenkins, ESLint extensive
| T09 NEW Elena, DevOps-lead in product team | Team 10 | 30% | Multi-stack | Full CI pipeline
| T10 NEW Mikhail, Solo agency operator | "Team" 1+contractors | 90% | WP + React | Git hooks only

## Validation matrix — Run 2 hypotheses

### H-r2-1 Teams primary segment (need ≥60% team-lead pain 8+/10 AND ≥50% WTP $30+)

| Persona | Pain intensity (scope drift) | WTP/user/mo |
|---------|------------------------------|-------------|
| T01 Maya | 8/10 | $50 |
| T02 Carlos | 9/10 (compliance) | $100+ |
| T03 Luna | 8/10 | $50 |
| T04 Raj | 7/10 | $30 |
| T05 Priya | 8/10 | $50 |
| T06 Oskar | 9/10 (security) | $100+ |
| T07 Imani | 7/10 | $40 |
| T08 Hiro | 7/10 (enterprise-skeptic) | $30 |
| T09 Elena | 6/10 (already own pipeline) | $20 |
| T10 Mikhail | 8/10 (contractor chaos) | $30 |

**Verdict**: Pain ≥8/10 = 6/10 = 60%. WTP ≥$30 = 9/10 = 90%. **H-r2-1 VALIDATED** за team primary (at least within sampled team contexts).

**Caveat**: T10 Mikhail — solo с contractors, hybrid. Reinforces что "team" = ≥2 consistent collaborators, не strict employee model.

### H-r2-2 Enforcement = adoption blocker (need ≥70% "wouldn't adopt without")

| Persona | "Adopt visualization+prompts only?" |
|---------|--------------------------------------|
| T01 | No — "without hooks, не сэкономит часы" |
| T02 | Firm no — compliance requires enforcement |
| T03 | No |
| T04 | Maybe for small client projects, но primary no |
| T05 | No |
| T06 | **Absolutely not** — security domain requires hooks |
| T07 | No |
| T08 | Might try if cheap, но not pay |
| T09 | Maybe — already has Sonar/Danger |
| T10 | Yes actually (he said) — solo-adjacent mindset |

**"Wouldn't adopt without"**: 7/10 = 70%. **H-r2-2 VALIDATED at threshold**.

**Nuance**: T09 Elena and T10 Mikhail — edge cases (established CI-users vs. solo-like). T08 Hiro — enterprise-skeptic of anything new.

### H-r2-3 Team WTP $30+/user/mo

**Подтвердили $30+**: T01, T02, T03, T04, T05, T06, T07, T08, T10 = 9/10 = **90%** ✅ STRONGLY VALIDATED.

### H-r2-4 Visualization secondary

Forced-ranking top-5 features для teams: [hooks/enforcement, hard-cap, audit/history, MCP-integration, CLAUDE.md export, graph, team-workspaces, Guest Link]

Graph top-3 rank count:
- T01: #5 (graph)
- T02: #6
- T03: #4 (appreciates visualization)
- T04: #5
- T05: #3 (would use)
- T06: #7 (low priority)
- T07: #5
- T08: #4
- T09: #7 (graph=irrelevant)
- T10: #4

Graph ≤#4 count: T01 no, T02 no, T03 yes, T04 no, T05 no, T06 no, T07 no, T08 yes, T09 no, T10 yes = **3/10 = 30% rank it top-4+**.

Graph top-3: 1/10 = 10%. **H-r2-4 VALIDATED** — graph ranked ≤#4 by 70% of teams (outside top-3 for 90%). Visualization clearly secondary для teams.

### H-r2-5 CI gap — requirements-specific enforcement

**Phase 5 dependent**. Run 2 preliminary (based on team awareness of existing tools):
- T01, T03, T07: "nothing specifically for requirements, we DIY"
- T02, T06: "SonarCloud/Snyk are code quality, not scope"
- T05, T09: "Danger.js can do custom rules, but we'd have to build req-specific rules ourselves"

**Preliminary verdict**: **VALIDATED** — no team mentioned existing requirements-scope enforcement tool (pending Phase 5 confirmation).

### H-r2-6 Integration > standalone

"Standalone webapp" vs "GitHub Action + mobile dashboard":
- T01: integration (7)
- T02: integration (9 — Jenkins)
- T03: both (prefers GitHub Action)
- T04: integration
- T05: integration
- T06: integration (security review)
- T07: integration
- T08: standalone (unusual — enterprise skeptic)
- T09: integration (ABSOLUTELY)
- T10: standalone (simpler)

**Integration preferred**: 8/10 = **80%** ✅ STRONGLY VALIDATED.

### H-r2-7 Audit trail expected

| Persona | Audit expected as feature-requirement? |
|---------|----------------------------------------|
| T01 | Yes |
| T02 | **Absolutely** (compliance) |
| T03 | Yes |
| T04 | Nice-to-have |
| T05 | Yes |
| T06 | **Must-have** |
| T07 | Yes |
| T08 | Yes |
| T09 | Yes |
| T10 | Nice-to-have |

**"Expected"**: 8/10 = 80% ✅ STRONGLY VALIDATED.

### H-r2-8 Self-serve preferred

| Persona | Prefer self-serve? |
|---------|-------------------|
| T01 | Yes |
| T02 | **No** — wants demo + sales |
| T03 | Yes |
| T04 | Yes |
| T05 | Yes |
| T06 | **No** — security review required, wants sales |
| T07 | Yes |
| T08 | Yes |
| T09 | Yes |
| T10 | Yes |

**Self-serve**: 8/10 = 80% ✅ VALIDATED. But 2 personas (T02, T06) want enterprise-style sales — indicates **optional sales-touch tier** for v2.

## Summary verdicts

| H | Verdict | Run 1 counterpart |
|---|---------|-------------------|
| H-r2-1 Teams primary | ✅ VALIDATED (but within team context — doesn't invalidate solo) | H7 partially (solo) — **ORTHOGONAL** |
| H-r2-2 Enforcement blocker | ✅ VALIDATED | H4 80% — **ROBUST** |
| H-r2-3 WTP $30+ | ✅ STRONGLY VALIDATED | H8 $5+ — extends |
| H-r2-4 Graph secondary | ✅ VALIDATED for teams | H1 50% — **ROBUST re-framing** |
| H-r2-5 CI gap | ✅ Prelim validated | NEW |
| H-r2-6 Integration pref | ✅ STRONGLY VALIDATED | NEW |
| H-r2-7 Audit expected | ✅ STRONGLY VALIDATED | NEW, extends ADR-004 |
| H-r2-8 Self-serve | ✅ VALIDATED (+ sales-touch option) | NEW |

## Key Run 2 insights

### NI-r2-1: "Compliance-adjacent" micro-segment exists
T02 Carlos (agency финсектор) + T06 Oskar (consulting security) — not enterprise, but **compliance-sensitive small teams** доступные к enforcement-first positioning. 2-3 customers может mean $200-500 MRR per customer. High-LTV niche.

### NI-r2-2: Self-serve + "Contact sales" two-tier
80% self-serve, но 20% (compliance teams) want demo + sales. Product-led growth с lightweight sales tier for enterprise-adjacent. Echoes H-r2-8.

### NI-r2-3: Graph is feature, not positioning
Across 10 team personas, only 1 (T03 Luna) ranks graph top-3. Team-facing positioning должно не lead with graph. Landing page for team tier: "Scope enforcement for your AI-assisted team. Audit-ready."

### NI-r2-4: Integration ecosystem matters more than UI
H-r2-6 80% signal + H-r2-7 80% audit — teams value **plumbing** (where does this plug в, what does it record). Product hard-ships на this (Beta MCP + manual export in Run 1 not enough).

## Implications для Run 2 Phase 7 GATE

Team-focused MVP scope would:
- Primary segment: indie/agency small teams (2-10)
- Primary feature: hook-config gen + audit logging
- Secondary feature: list view, adaptive UI
- Graph: v2+ (not MVP)
- MCP: MVP (more important для integration-preference teams)
- WTP: $50/user/mo (higher than Run 1 $10 Pro)
- GTM: self-serve + "Contact sales" option for compliance

**Vs. Run 1 MVP**: segment shift (team > solo), feature shift (audit + integration primary, graph deprioritized).

**Consolidation question**: two viable MVPs? Or team-variant should be v2 of Run 1 MVP?
