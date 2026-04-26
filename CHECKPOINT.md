# CHECKPOINT

> **Single source of truth** для текущего состояния автопилота.
> Читается первым при старте любой новой сессии. Обновляется после каждой фазы.

---

## Статус 2026-04-26 — Dogfood seed expanded to 318 reqs across 3 projects

- **Last completed**: per user request "3 проекта… под 100 требований в каждом… megaProduct MVP обязательно — мощь продукта внутри продукта" — fixtures.ts split into modular layout, 3 seed projects expanded to ~100 reqs each.
- **Volumes shipped** (verified via `pnpm db:seed` end-to-end):
  - megaProduct MVP (dogfood): **113 reqs · 9 milestones · 60 edges · 113 version snapshots** — v0 Foundation Fix locked with 7 accepted preserved; v3 Sprint A Polish includes shipped commits (a9Enum/t3Mst/t8Edge accepted+locked); v4-v8 cover Platform/Team/PM-Bridge/Beta-GTM/Long-horizon roadmap.
  - Todo App MVP: **102 reqs · 8 milestones · 60 edges** — Core CRUD / Organization / Reminders / Sync / Collaboration / Integrations / UX / Pro tier; mid-flight (no locks).
  - E-commerce Checkout: **103 reqs · 9 milestones · 71 edges** — Core Flow / Payments / Shipping / Tax / Confirmation / CRO / Subscriptions / Admin / Performance+A11y; greenfield (all draft).
  - **Total: 318 requirements · 26 milestones · 191 edges · 6 rejected with rationale**.
- **Architecture change**: `apps/api/test/fixtures.ts` (was 299-line monolith) → thin re-export of `fixtures/{dogfood,todo,ecommerce}.ts` + per-project `*.data.ts` modules + shared `helpers.ts`. Existing import path unchanged (`./fixtures.js`).
- **Quality gates**:
  - `pnpm -F @megaproduct/api lint` → 0 errors (tsc --noEmit clean).
  - `pnpm -F @megaproduct/api test` → **54/54 passed** (was 134 across all packages prior; api-only suite has 54).
  - `pnpm db:seed` → idempotent run, "Requirements: 318" printed.
  - seed.test.ts invariants preserved: ≥20 dogfood reqs, v0 locked + 7 accepted, only canonical statuses, ≥1 rejected.
- **Why this matters**: dogfood now demonstrates the full power of the requirement graph — 113 of our own reqs, with 60 typed edges, 9 milestones, version snapshots, locks, rejects-with-rationale, and roadmap (v0..v8) → product describes itself comprehensively inside itself.
- **Next action**: commit; then resume Sprint A re-interview agenda (ADR-011 R-20 supplement; Sprint B scoping).

### Earlier this week — Sprint A Day 3 re-interview SHIPPED (exit gate GREEN/AMBER, план v2 compressed)

- **Last completed**: Sprint A Day 3 early re-interview per user "вариант Б — полный план в один подход" — 5 personas (P01 Alex, P09 Raj, P13 Finn, P16 Aria, P19 Rafael) × 30 вопросов каждому, параллельный dispatch, 0 anti-hallucination flags.
- **Exit gate verdict**: **GREEN with 1 AMBER** (aggregate friction count — A.1-A.5 полировка ещё не отгружена, остаётся открытой):
  - Criterion 1 Sean Ellis: **PASS** (Q16 [a] Very: 0 → 1 P16 held; sentiment shift 5/5 положительный).
  - Criterion 2 friction delta: **AMBER** (blockers 3 → 0; но A.1 legend / A.2 cap copy / A.3 orphan tray / A.4 status explainer / A.5 desync остаются — Day 4-10 polish обязателен).
  - Criterion 3 T3 <30s: **PASS** (5/5, avg ~19s).
  - Criterion 4 T8 <45s: **PASS** (5/5, avg ~29s).
  - Criterion 5 no NEW high-severity: **PASS** (0 новых блокеров).
  - Criterion 6 Aria Q30 anchor: **HELD CONDITIONAL** — условие мигрировало пол (T3+T8 met) → потолок (MCP + Activity feed ещё не отгружены).
- **Avg NPS move**: 5.8 → 7.4 (+1.6) — крупнейшая подвижка за один ship в истории проекта.
- **R-20 migration** (важно для ADR-011 draft): P16 Aria [a] Very signal held, но условие перемещено с "T3+T8 ship" на "MCP + Activity feed ship". R-20 shifts from Sprint A blocker to Sprint B critical; 60-day anchor window 2026-06-17 остаётся тем же.
- **Artifacts**:
  - `docs/research/phases/12_ux_review/interviews_sprint_a/persona_P01.md` + `P09.md` + `P13.md` + `P16.md` + `P19.md` — 5 транскриптов (24-37 KB).
  - `docs/research/phases/12_ux_review/synthesis/sprint_a_reinterview.md` — exit-gate synthesis: verdict table + Sean Ellis/NPS tally + T3/T8 completion + friction delta + Aria Q30 deep-dive + Sprint B roadmap (Blocks A/B/C/D, 10 ticket candidates).
  - `docs/research/phases/12_ux_review/stimulus/_notes.md` — updated with A.9+T3+T8 deltas для subagent grounding (stimulus re-capture skipped: LLM reasons over text, not pixels).
- **Sprint B candidates, ranked by cross-persona unlock** (из synthesis §Persona-informed roadmap):
  - T11 MCP/CLI (5/5 reach, unblocks Raj/Aria [a] Very condition #2)
  - T12 Activity-feed-as-enforcement (3/5, unblocks Aria R-20 ceiling)
  - T8 Phase 2 drag-to-create edges in GraphView (3/5, originally deferred)
  - Assignee field + AC field (3/5 PM segment: Finn/Rafael)
  - AI-draft + Linear push (2/5, bridges enterprise-adjacent)
- **Test baseline**: 134/134 green (unchanged since Day 3). Sprint A Day 1-3 commits: `304d6d7` A.9 + `8c1eb90` T3 + `c3edb57` T8.
- **Next action**: (1) commit re-interview artifacts + this CHECKPOINT update + thought_log entry; (2) draft ADR-011 supplement to ADR-010 §E documenting R-20 migration floor→ceiling; (3) Sprint B scoping discussion с user по Block B table (T11/T12 приоритеты); (4) параллельно Day 4-10 A.1-A.5 polish остаётся non-negotiable.
- **Active risks**:
  - R-19 (T3/T8 UX acceptance) — **DOWNGRADED to LOW**: 5/5 persona-level walkthrough clean; real dogfood в braser всё ещё не прокатан, но synthetic signal сильный.
  - R-20 (Aria regression) — **STILL HIGH но shifted context**: floor met, ceiling new; 60-day window 2026-06-17 (55 days remaining); для сохранения [a] Very нужны MCP + Activity feed до этой даты.
  - R-21 (Segment disprove) — unchanged; ждёт Sprint C real recruits.
- **Still uncommitted**: `stimulus/_notes.md` (modified), `interviews_sprint_a/` (5 new), `synthesis/sprint_a_reinterview.md` (new), CHECKPOINT.md (this update).

### Что сделано

**6 новых skills** (в `.claude/skills/`):
- `context-hydrate/` — session-start: 5 параллельных чтений → 40-строчный 1-screen хайдрейт
- `project-health-check/` — state snapshot: CHECKPOINT + git + thought_log + ADRs + phase synthesis
- `product-intake/` — triage новых идей: prior-art check → route to brainstorm/plan/spec
- `dev-workflow/` — TDD цикл под Sprint A (pnpm/vitest/tsc), state-hydrate → TDD → quality gates → housekeeping
- `sprint-execution/` — Sprint A/B/C watcher с kill-switches per sprint_a_day1_kickoff.md
- `docs-maintenance/` — формат CHECKPOINT/thought_log/ADR, cross-reference hygiene

**2 новых agents** (в `.claude/agents/`):
- `api-reviewer.md` — Fastify 5 + Zod + Prisma 6 (schema mirroring, locks, cycle-detection, migrations)
- `web-reviewer.md` — React 19 + react-query 5 + Tailwind 4 (primitive reuse, cache invalidation, a11y)

**Full folder reorganization** — everything documentary under `docs/`:
```
docs/
├── product/          (← source/)
├── adr/              (← decisions/)
├── research/
│   ├── facts/        (← facts/)
│   ├── phases/       (← research/)
│   └── archive/      (← research_run2/, research_run3/, consolidation/)
├── design/           (← design_pencil/)
├── specs/            (← docs/superpowers/specs/)
├── plans/            (← docs/superpowers/plans/)
├── operations/       (← META_PLAN.md, FINAL_SUMMARY.md, REFACTOR_SUMMARY.md, post-refactor-audit.md)
└── rfcs/             (оставлены на месте)
```

**Cross-references обновлены** через two-pass sed с placeholder intermediates (40+ .md файлов). Грез-аудит: zero stale `research/`, `decisions/`, `facts/`, `source/raw_idea` паттернов.

**CLAUDE.md переписан** — skills catalog (process/execution + discovery), agents catalog (review + research), tree diagram, tech stack 2026-04, Sprint execution workflow, обновлённая gates table.

**Hooks proposal** — `docs/claude-code-hooks-proposal.md`:
- `.claude/settings.json` NOT auto-applied (harness блокирует self-modification permissions).
- Пользователь применяет вручную. Содержит PreToolUse (block .env), PostToolUse (prisma/shared reminders), SessionStart (Sprint A banner), permissions whitelist (pnpm/git без push/reset).

### Ничего не сломано
- Sprint A Day 1 специфик-файлы резолвятся по новым путям (`docs/research/phases/12_ux_review/sprint_a_day1_kickoff.md`).
- Morning read path ниже обновлён sed'ом.
- Active work intact — всё та же семантика, только новый layout.

---

## Текущее состояние — Phase 12.7 COMPLETE (2026-04-18 ночной автопилот)

- **Active initiative**: Phase 12 + 12.7 COMPLETE. План v2.1 (iteration_plan.md + risk_register.md + sprint_a_reinterview_plan.md обновлены per Phase 12.7 findings).
- **Phase 12.7 results**: 6 personas × 12 tasks executed overnight. ADR-010 написан.
  - Verdict **DO-NOT-LAUNCH UNCHANGED** от Phase 12.4.
  - **2 NEW convergent blockers** (6/6): T3 "No UI для milestone-create", T8 "No UI для edge-create" — API-only, invisible в Phase 12.3 screenshots.
  - **NPS −1 unanimous** across 6/6 personas (P ≈ 0.8% chance).
  - **Aria conditional anchor**: P16 [a] Very signal held "on trajectory only" — conditional на T3/T8 ship в 60 days (до 2026-06-17).
  - **Sprint A scope expanded**: A.7 T3 UI + A.8 T8 UI Phase 1 + A.9 enum cleanup. Duration 2w → 3w. Launch-gate дата сдвигается +1 week.
  - **Sprint B.2 expanded**: activity-feed-as-enforcement-telemetry (Aria verbatim).
- **Next phase**: Sprint A execution (3 weeks starting 2026-04-21). Day 1-3 — T3+T8 UI non-negotiable per ADR-010 §E.
- **Strategic pivot stands**: primary target ex-engineer non-tech founder (H-NEW-1 Aria archetype, ~5-15k US TAM). Phase 12.7 validates segment narrowing; adds conditional commitment.

## Phase 12 artifacts (все в `docs/research/phases/12_ux_review/`)

### Phase 12.0 Stimulus production
- 7 as-is PNGs (landing, projects, project_detail_list, project_detail_graph, requirement_detail, milestone_lock_kebab, shared_project)
- 5 HTML/PNG alternatives: alt_projectdetail_A_dense_table, alt_projectdetail_B_kanban, alt_projectdetail_C_graph_primary, alt_graphview_A_hierarchical, alt_graphview_B_swimlane
- `stimulus/_notes.md` — 3 UX issues logged (kebab-clip, status-detail-desync, orphan-node-cluster)

### Phase 12.1 Competitor landscape
- `competitors/full_list.md` — 55+ players in 7 categories
- `competitors/shortlist.md` — 10 selected (Obsidian+MCP, Pathmode, Tana, Linear, ChatPRD, Jama, OpenSpec, Kiro, Plane, Notion)
- `competitors/concept_cards/*.md` — 10 neutral 3-5 sentence cards

### Phase 12.2 Gate (user touchpoint)
- `gate_12_2_brief.md` — single decision doc (stimulus + shortlist + interview guide)
- User approval: "GO" → full autopilot to Phase 12.6

### Phase 12.3 Synthetic interviews
- `interviews/persona_P01.md` through `persona_P20.md` — 20 interviews × ~25 Q each
- 4 batches (5 personas each, dispatched parallel via subagents)
- Abort gates triggered at Batch 1 (0/5 Very) and n=10 check — overridden per ADR-008

### Phase 12.4 Synthesis
- `synthesis/_running_tally.md` — final numbers (Sean Ellis, NPS, view pref, forced pick, WTP, friction catalog)
- `synthesis/themes.md` — 10 convergent themes from 500+ answers
- `synthesis/hypotheses.md` — 10 new hypotheses ranked P0/P1/P2
- `synthesis/pmf_verdict.md` — DO-NOT-LAUNCH verdict; segment-by-segment breakdown

### Phase 12.5 Market deep-dive
- `synthesis/market_deep_dive.md` — H-NEW-1 (ex-eng founder TAM 5-15k US), H-NEW-4 (AI drafting commoditized, do NOT compete standalone), H-NEW-10 (pricing tiers Free/$20/$40/$80 anchored)

### Phase 12.7 Task-based synthetic UX study (2026-04-18 overnight autopilot)
- `task_based_study/README.md` — method design (complementary to Phase 12.3 opinion-based)
- `task_based_study/task_protocol.md` — 12-task script
- `task_based_study/stimulus_bundle.md` — authoritative UI description
- `task_based_study/products/persona_P01|P05|P09|P13|P16|P19_product.md` — 6 pre-invented products grounded in each persona's Phase 12.3 voice
- `task_based_study/walkthroughs/persona_P01|P05|P09|P13|P16|P19_walkthrough.md` — 6 × ~700-1000 line task walkthroughs (4706 total lines)
- `task_based_study/synthesis.md` — 13-section comprehensive synthesis with TL;DR, Sean Ellis/NPS/WTP deltas, 10 convergent frictions, hypothesis verdicts, Sprint A/B priority updates, 10 NEW findings, decision rules, risk register additions
- `docs/adr/ADR-010-phase-12.7-task-study.md` — verdict + 6 binding adjustments (Sprint A 3w, A.7+A.8+A.9 additions, Sprint B.2 enforcement-telemetry, Sprint C recruit refinement, re-interview roster change, Aria 60d commitment)
- Applied to companion docs: `iteration_plan.md` v2.1, `risk_register.md` (+R-19/R-20/R-21), `sprint_a_reinterview_plan.md` v2 (dropped P05, added P13, Q28-Q30 T3/T8 probes)

### Phase 12.7+ Sprint A pre-kickoff specs (2026-04-18 late overnight)
- `sprint_a_day1_kickoff.md` **[NEW, READ FIRST MONDAY]** — 30-min morning brief: what to do Day 1, reading order, Eng1/Eng2 task allocation, kill switches
- `sprint_a_specs/A7_T3_milestone_create_ui.md` — 270+ line spec, JSX appendix, 7 acceptance criteria, day-by-day 3-day plan, maps to iteration_plan §3.2 A.7 (8h)
- `sprint_a_specs/A8_T8_edge_create_ui.md` — 350+ line spec, JSX for EdgeCreateForm + ReqDependencies diff, 10 acceptance criteria + Q29 direction-toggle A/B analysis, maps to A.8 (16h)
- `sprint_a_specs/A9_status_enum_cleanup.md` — enum merge `active` → `in_progress`, migration SQL, 5 acceptance criteria, maps to A.9 (2h)

### Phase 12.6 Iteration plan (v2, 2026-04-18) + self-review pass
- `iteration_plan.md` — Sprint A (P0 polish 2 weeks) → Sprint B (P1 platform 4 weeks) → Sprint C (narrow-target beta 2 weeks with 20 real ex-eng founders). v2 добавляет quantitative acceptance criteria, dependencies, rollback, budget tables, Gantt critical path, hand-off checklist.
- `risk_register.md` — 18 risks (R-01…R-18) scored Prob×Impact + mitigations + early-warning signals + weekly review template. High: R-02 CLI underscoped, R-03 recruit fails, R-04 real Very<30%.
- `sprint_c_recruit_playbook.md` — ICP (primary 70% ex-eng founder), 3 channels (YC alumni/LinkedIn/IH+HN+Reddit), 4 DM templates, CRM structure, 2-week cadence, 20-min onboarding call script, kill criteria.
- `observability_plan.md` — PostHog event taxonomy (36 events in 4 categories), user properties, cohorts, 3 dashboards (Funnel/Feature/PMF), sprint-by-sprint rollout, privacy compliance.
- `competitive_playbook.md` — 6 scenarios (Pathmode ≤$15, OpenSpec hosted, ChatPRD graph, Tana template, Linear AI agent, Cursor embed) + meta-commoditization + NEVER-do list + weekly Monday ritual.
- `docs/adr/ADR-009-iteration-plan-post-pmf.md` — strategic decision record (v2 amendment references 4 companion docs).
- **Self-review pass 2026-04-18** (директива "доделай и перепроверь самостоятельно"): fixed 4 doc inconsistencies + 4 infrastructure path errors vs actual codebase. Budget delta ~$21.8k → ~$24.7k после CLI re-estimate.
- `docs/rfcs/cli-architecture.md` — pre-sprint RFC, адресует R-02: 13.5d re-estimate (было 10d), YAML schemas, 20 commands, MCP 7 tools, device OAuth, LWW merge, brew+npm publishing.
- `docs/rfcs/feature-flags.md` — pre-sprint RFC: Option C (env-var module) chosen; 6 flags, 5.5h impl budget, Sprint A day 1 bootstrap.
- `sprint_a_reinterview_plan.md` — operational protocol for Sprint A exit gate: 5 personas (P01/P05/P09/P16/P19), anti-hallucination guardrails, Q26/Q27 delta probes, $400 budget.

## Decisions recorded

- **ADR-001 to ADR-005** — Phase 0-5 decisions (hybrid strategy, MVP scope, etc.)
- **ADR-006** — (if existed) foundation fix scope
- **ADR-007** — Phase 12 UX+PMF research plan (accepted, executed)
- **ADR-008** — override of Batch 1 + mid-batch abort gates (justified continuation to n=20)
- **ADR-009** — iteration plan post-PMF (narrow to ex-eng founder, defer enterprise, 8-week cadence)
- **ADR-010** — Phase 12.7 task-based UX study outcomes (Sprint A scope expansion + Aria conditional-anchor commitment + Sprint C recruit refinement + risk register R-19/R-20/R-21)

## Key findings to internalize for future sessions

1. **H1 graph-first verdict**: REJECTED as default, VALIDATED as segment-specific feature for ex-eng founders.
2. **H-NEW-1 pivot**: primary target is ex-engineer non-tech founder (n=1 signal but real segment, validated by market research). **Aria anchor is CONDITIONAL**: [a] signal held only if T3+T8 UI ship by 2026-06-17 (ADR-010 §E).
3. **Anti-personas confirmed**: safety-critical firmware (Jama owns), ML-research (OSS-only), scale-up enterprise (defer until v3+). **P05 Diego mobile freelance** de-prioritized from Sprint C recruit (stack mismatch, Sprint D work).
4. **Commodity warning**: AI drafting is commoditizing (ChatPRD moat = integrations, not AI). Do NOT build standalone ChatPRD clone.
5. **Pricing anchors validated by Phase 12.7 WTP data**: Free / $20 Pro / $40 Team / $80 Business (A/B test $15 vs $20 at launch). Post-task WTP median $20/mo.
6. **6 universal frictions (4 from Phase 12.3 + 2 NEW from Phase 12.7)**: color legend, "8 of 7 max" label, orphan cluster, status semantics, **T3 milestone-create UI (API-only)**, **T8 edge-create UI (API-only)**. All P0 Sprint A fixes; T3+T8 are Day 1-3 non-negotiable.
7. **6 segment-unlock features**: CLI + MCP + git-native, assignees + comments + **activity-feed-as-enforcement-telemetry** (Phase 12.7 addition), Linear webhook, swimlane/tree graph layouts, repositioning copy.
8. **"Rendering > creating" asymmetry** (Phase 12.7 §9.1): product renders primitives reliably, creates them through UI unreliably. Sprint B week 1 audit: verify no other primitive is render-only.

## Morning read path (for Sprint A Day 1 — 2026-04-21 Mon)

**Sprint-A-specific — read first (30 min max):**
1. `CHECKPOINT.md` (this file, top section only)
2. **`docs/research/phases/12_ux_review/sprint_a_day1_kickoff.md`** [NEW, READ FIRST] — 30-min brief with task allocation
3. `docs/adr/ADR-010-phase-12.7-task-study.md` §E (Aria) + §F (Sprint A scope)
4. `docs/research/phases/12_ux_review/iteration_plan.md` §3.2 (A.7/A.8/A.9) + §7 (critical path)
5. `docs/research/phases/12_ux_review/risk_register.md` R-19/R-20/R-21 (Monday ritual)
6. `docs/research/phases/12_ux_review/sprint_a_specs/A7_T3_milestone_create_ui.md` + `A8_T8_edge_create_ui.md` + `A9_status_enum_cleanup.md` (implementation specs)
7. `docs/rfcs/feature-flags.md` (before first Sprint A commit)

**Deeper dive — read Day 2-3 as needed:**
8. `docs/adr/ADR-007` → `ADR-008` → `ADR-009` (historical chain)
9. `docs/research/phases/12_ux_review/task_based_study/synthesis.md` — Phase 12.7 full findings
10. `docs/research/phases/12_ux_review/synthesis/pmf_verdict.md`
11. `docs/research/phases/12_ux_review/competitive_playbook.md` §9 (Monday 15-min ritual)
12. `docs/research/phases/12_ux_review/observability_plan.md` (перед первым merge в Sprint A)
13. `docs/research/phases/12_ux_review/sprint_c_recruit_playbook.md` (waitlist warm-up в Sprint B)
14. `docs/research/phases/12_ux_review/synthesis/themes.md` (при диве в конкретный Sprint A task)
15. `docs/rfcs/cli-architecture.md` (перед началом B.1 CLI task)
16. `docs/research/phases/12_ux_review/sprint_a_reinterview_plan.md` (v2 — Sprint A Day 14+)

## Near-term critical path

- **Sprint A Day 1-3 (2026-04-21 to 2026-04-23)**: T3 + T8 UI non-negotiable per ADR-010 §E. Day 3 slip = R-19 triggered. Day 10 slip = R-20 escalation.
- **60-day Aria window ends 2026-06-17**: T3 + T8 MUST be in production by this date to hold P16 Aria's conditional [a] Very signal.
- **Sprint A exit gate Day 15-21 (2026-05-06 to 2026-05-11)**: 5-persona re-interview with Q28/Q29/Q30. Kill triggers: Sean Ellis → ADR-011; Aria regression → ADR-012.

---

## Previous checkpoint (Phase 12.0/12.1 pre-Gate)

- Sub-phases 12.0 + 12.1 delivered stimulus + competitors
- Heading to Gate 12.2 user touchpoint
- Full-autopilot block authorized after "GO" approval

## Previous checkpoint (Night Run — discovery Phase 0-10)

- Last completed phase: Stage E fallback (HTML mockups — Pencil unavailable)
- Stages complete: A (Run 1), B (Run 2), C (Run 3), D (Consolidation), E (partial)
- Hypotheses verdicts Phase 0-10:
  - ✅ STRONG: H4 (enforcement 80%), H6 (hard cap 80%), H8 (WTP 93%), H2 (scope drift top-1)
  - ✅ VALIDATED: H3 (context loss co-primary), H5 (Linear bridge 40%), H10 (non-tree 51%)
  - ⚠️ BORDERLINE: H1 (graph 50% → **Phase 12 CONFIRMED as narrow-segment**), H9 (MCP 53% → **Phase 12 confirmed CLI/MCP must-ship**), H7 (solo 47%)
  - ❌ REJECTED: H12 (SaaS 60% > Git 33% → **Phase 12 says git-native file format is actually WANTED by devs**)
  - ❌ INCONCLUSIVE: H11 (list for small — split)
  - **Phase 12 adds**: H-NEW-1 through H-NEW-10 (see `synthesis/hypotheses.md`)
- Main deliverable: `docs/research/archive/consolidation/final_prd.md`

## Product status

- **Dogfood-ready**: 116 tests green, tsc clean, production Docker builds shipped
- **Feature surface**: landing + auth + projects + reqs CRUD + graph view + guest-link share + hooks + multi-format export + nginx deployment
- **Missing for launch (per Phase 12 findings)**: CLI + MCP + assignees + comments + Linear webhook + color legend + orphan-cluster fix + repositioning copy
- **Git tags**: `foundation-fix-complete` → `refactor-tier1-complete` → `refactor-tier2-complete` → `refactor-complete`

## Infrastructure

- skills: decision-logging, context-cleanup, hypothesis-generation, persona-generator, synthetic-interview, triz-synthesis, creative-toolkit, premortem
- agents: desk-researcher, social-anthropologist, competitor-analyzer
- Phase 7-10 skills exist but not needed for Phase 13 execution

## План на ближайшую перспективу

1. User review of Phase 12 final deliverables (this CHECKPOINT + `iteration_plan.md` + `synthesis/pmf_verdict.md` + `ADR-009`).
2. Если approved: начать Sprint A (2-week P0 polish).
3. Создать Linear tickets из `iteration_plan.md` sub-tasks.
4. Spawn implementation agents via superpowers:writing-plans per non-trivial sub-task (B.1 CLI is biggest).
5. Sprint A exit re-interview 5 personas on updated stimulus.
6. Sprint B platform work (CLI/MCP/git + team primitives).
7. Sprint C real-user beta — launch gate.
