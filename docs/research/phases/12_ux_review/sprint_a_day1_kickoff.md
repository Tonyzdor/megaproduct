# Sprint A Day 1 Kickoff (2026-04-21 Mon)

> **Prepared overnight 2026-04-18 per sleep-time autonomous mandate**, after Phase 12.7 closeout and ADR-010.
> Written to pick up cold Monday morning with zero re-orientation cost.

## Decision context (read first if cold)

Phase 12.7 task-based study (2026-04-18 overnight) exposed **2 new 6/6 convergent blockers** that Phase 12.3 opinion-based interviews missed because personas never tried the product: **T3 (no UI for milestone create)** and **T8 (no UI for edge create)**. API works for both; UI is absent.

Consequence recorded in ADR-010:

- Sprint A extended 2w → 3w
- 3 new tasks added: **A.7** (T3 UI 8h), **A.8** (T8 UI 16h), **A.9** (enum cleanup 2h)
- **P16 Aria's conditional [a] Very signal** hinges on T3/T8 shipping within 60 days — hard deadline **2026-06-17**
- Day 1-3 of Sprint A is non-negotiable: T3 + T8 + A.9 must close
- Launch gate shifts +1w to **2026-06-22** (Scenario Y two-eng path)
- R-19 (T3/T8 slip) MEDIUM-HIGH; R-20 (Aria regression) HIGH

## Today's outcome (Day 1)

By end of 2026-04-21 Mon, you should have:

- [ ] Feature flags bootstrapped (per `docs/rfcs/feature-flags.md`) — `ff_milestone_create_ui`, `ff_edge_create_ui`, flag module in place
- [ ] `MilestoneCreateForm.tsx` skeleton with Zod mirror + 4 unit tests passing (name/desc/hardCap/targetDate); **spec**: `sprint_a_specs/A7_T3_milestone_create_ui.md`
- [ ] `createMilestone()` helper in `apps/web/src/lib/api.ts`
- [ ] `EdgeCreateForm.tsx` skeleton with direction toggle + type-ahead picker (no submit yet); **spec**: `sprint_a_specs/A8_T8_edge_create_ui.md`
- [ ] A.9 status enum cleanup landed (merge `active` → `in_progress`, 2h); **spec**: `sprint_a_specs/A9_status_enum_cleanup.md`

**Slip signal**: if Day 1 evening doesn't have passing form tests for either T3 or T8, trigger R-19 acknowledgement in Monday standup and kill A.3/A.4 polish to preserve the T3/T8 core.

## Reading order (30 min max)

1. **CHECKPOINT.md** — confirm Phase 12.7 state (top section only)
2. **`docs/adr/ADR-010-phase-12.7-task-study.md`** §E (Aria anchor) + §F (Sprint A scope)
3. **`docs/research/phases/12_ux_review/iteration_plan.md`** §3.2 (A.7/A.8/A.9 tasks) + §7 (critical path)
4. **`docs/research/phases/12_ux_review/risk_register.md`** R-19 + R-20 + R-21 (Monday review ritual)
5. **`docs/research/phases/12_ux_review/sprint_a_specs/A7_T3_milestone_create_ui.md`** (full spec, ~270 lines, includes JSX)
6. **`docs/research/phases/12_ux_review/sprint_a_specs/A8_T8_edge_create_ui.md`** (full spec, ~350 lines, includes JSX)
7. **`docs/research/phases/12_ux_review/sprint_a_specs/A9_status_enum_cleanup.md`** (2h side task)

*Skip on Day 1* — read in Days 2-3 as needed:
- `docs/rfcs/feature-flags.md` — only need it when wiring flags
- `docs/research/phases/12_ux_review/sprint_a_reinterview_plan.md` — exit gate protocol Day 15+
- `docs/research/phases/12_ux_review/task_based_study/synthesis.md` — full Phase 12.7 context, useful if re-designing

## Open uncommitted diff (as of 2026-04-18)

`git status --short` shows:
- `M CHECKPOINT.md` — Phase 12.7 overnight summary update (safe to commit Mon AM)
- `M apps/api/src/plugins/auth-guard.ts` — `DEV_AUTH_BYPASS` refactor for MCP/CLI local testing (verify it still works, then commit)
- `M apps/api/src/routes/auth.ts` — same refactor

**Recommendation**: review and commit these three in a single `chore: pre-sprint-a housekeeping` commit before starting new work. They're benign but dirtying `git status` is confusing at sprint start.

## Spec quality check

Each of the three Sprint A Day 1-3 specs contains:

| Spec | API verified? | UI primitives reused? | Tests specified? | Rollback? | Acceptance criteria? |
|---|---|---|---|---|---|
| A.7 | ✅ `POST /projects/:id/milestones` lines 91-116 | ✅ Drawer, Button, ErrorBanner | ✅ 6 cases | ✅ ff flag + 3-file revert | ✅ 7 criteria incl. Q28 probe |
| A.8 | ✅ `POST /projects/:id/edges` lines 105-172 | ✅ Drawer, Button, StatusBadge, ErrorBanner | ✅ 5 cases | ✅ ff flag + 5-file revert | ✅ 10 criteria incl. Q29 probe |
| A.9 | ✅ no API change (CHECK constraint + migration only) | N/A | ✅ shared test updates | ⚠️ one-way data door (accepted) | ✅ 5 criteria |

Total estimated effort Days 1-3: **T3 8h + T8 16h + A.9 2h = 26h** over 3 days = 8-9h/day. Per scenario Y (2 eng parallel), allocate:
- Eng 1 (Aria anchor owner): T3 all 3 days + A.9 Day 1 afternoon (= 10h)
- Eng 2: T8 all 3 days (= 16h)

Matches iteration_plan.md §3.4 budget (A.7+A.8+A.9 = +26h = +$2,080).

## Hand-off to Day 2

End of Day 1 standup — state:
- "T3 form scaffolded, X/4 tests green, feature flag wired"
- "T8 direction toggle and type-ahead picker working, submit path next"
- "A.9 merged, 6-value enum live in dev DB"
- "Blockers: <any>"

Day 2 continues per each spec's day-by-day plan. Day 3 ends with both UIs in main, feature flags ON in staging, manual dogfood completed. Day 4-14 is the rest of Sprint A polish (A.1-A.5).

## Kill switches on hand (don't panic, just pull)

| Scenario | Action | Authority |
|---|---|---|
| T3 Day 1 tests not green | Kill A.3 polish, use Day 4-5 slot for T3 finish | eng-lead judgment |
| T8 Day 2 cycle-error path blocking | Ship T8 without cycle friendly-copy (plain 400); fix copy Sprint A week 2 | eng-lead judgment |
| Aria regression early signal (e.g. dogfood reveals T3 form still confusing) | Trigger ADR-012 drafting, escalate to product | orchestrator |
| Database migration for A.9 fails in staging | Revert only A.9, continue T3/T8 (A.9 is not in Aria anchor critical path) | eng-lead judgment |

## If the morning reveals a blocker I can't resolve

Open `logs/thought_log.md` and append a 2026-04-21 entry starting with `BLOCKED:` — orchestrator picks it up on next session. Do not burn >2h solo before asking.

---

## Quick-glance task map

```
┌─────────────────────────────┬──────────────────────┬──────────────────────┐
│ Day                          │ Eng 1 (Aria owner)   │ Eng 2                │
├─────────────────────────────┼──────────────────────┼──────────────────────┤
│ Mon 2026-04-21 (Day 1)      │ T3 form + api.ts     │ T8 direction+picker │
│                              │ A.9 migration (2h)   │                      │
├─────────────────────────────┼──────────────────────┼──────────────────────┤
│ Tue 2026-04-22 (Day 2)      │ T3 wire into Header  │ T8 submit + errors   │
├─────────────────────────────┼──────────────────────┼──────────────────────┤
│ Wed 2026-04-23 (Day 3)      │ T3 dogfood           │ T8 ReqDeps integrate │
│                              │                      │ + dogfood            │
├─────────────────────────────┼──────────────────────┼──────────────────────┤
│ Thu 2026-04-24 (Day 4)      │ [start A.1 legend]   │ [start A.2 copy]    │
└─────────────────────────────┴──────────────────────┴──────────────────────┘
```

Single-eng fallback (Scenario X): serialize — T3 Days 1-2, T8 Days 3-5, A.9 on Day 2 afternoon, then A.1-A.5 Days 6-15. Launch gate slips to 2026-07-13.

## ADR numbering reminder

- **ADR-010** — Phase 12.7 outcomes (WRITTEN 2026-04-18)
- **ADR-011** — Sprint A re-diagnosis (trigger: Sean Ellis exit-gate fail OR 0/5 Very after re-interview)
- **ADR-012** — Narrow-target segment re-diagnosis (trigger: P16 Aria regresses to [b] OR launch-gate Sprint C fails)

Do NOT pre-write 011 or 012. They're conditional.

---

*End of kickoff brief. See linked specs for implementation detail.*
