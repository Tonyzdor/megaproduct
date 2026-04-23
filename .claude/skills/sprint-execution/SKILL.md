---
name: sprint-execution
description: Use when executing tasks in an active sprint (Sprint A/B/C). Reads iteration_plan.md, risk_register.md, tracks task status against dates. Enforces kill-switches if slip signals triggered.
---

# Sprint Execution

Use this skill when:
- A sprint is actively running
- User says "continue Sprint A" / "Day N of Sprint B"
- Morning standup — check what's due today
- Mid-sprint — verify no silent slip

## Step 0 — Load sprint state

Read in parallel:

1. `docs/research/phases/12_ux_review/iteration_plan.md` — sprint scope, tasks, dates, effort budget
2. `docs/research/phases/12_ux_review/risk_register.md` — active risks, MEDIUM-HIGH thresholds
3. `docs/research/phases/12_ux_review/sprint_a_day1_kickoff.md` (if Sprint A) — day-by-day plan
4. `CHECKPOINT.md` — current sprint day, open diff
5. `git log --oneline -20` — shipped commits since sprint start

## Step 1 — Match today's date to the plan

Sprint A anchor dates (ADR-010):
- **Start**: 2026-04-21 Mon (Day 1)
- **Day 3 gate**: T3 + T8 + A.9 must close (non-negotiable)
- **Week 1 end**: 2026-04-25 Fri (A.1-A.5 polish begins)
- **Launch gate**: 2026-06-22 Mon (Scenario Y, 2 engineers)
- **Aria anchor deadline**: 2026-06-17 (60-day window)

Compute: `today - start = Day N`. Then look up what should be shipping today per the kickoff plan.

## Step 2 — Run slip detection

For each task scheduled today or earlier:

- Does a commit exist that matches `feat|fix|test: <task-keyword>`?
- Do the spec's acceptance criteria test green?
- Feature flag wired?

If ANY answer is NO for a Day N-1 or earlier task, slip signal triggered.

## Step 3 — Apply kill switches

Per `sprint_a_day1_kickoff.md` §Kill switches:

| Scenario | Action |
|---|---|
| T3 Day 1 tests not green | Kill A.3 polish; reallocate to T3 |
| T8 Day 2 cycle-error path blocking | Ship T8 without friendly copy; defer copy to week 2 |
| Aria regression in dogfood | Trigger ADR-012 drafting, escalate |
| A.9 migration fails staging | Revert only A.9; keep T3/T8 |

If a kill switch triggers, DO NOT execute it silently. Log to `logs/thought_log.md`:
```
BLOCKED: <task> slipped on Day <N>. Applying kill switch: <action>. Escalating: <yes/no>.
```

## Step 4 — Daily standup output

Produce this format on morning check-in:

```
## Sprint A Day N Standup — YYYY-MM-DD

### Yesterday
- <task>: shipped / blocked / skipped
- <task>: ...

### Today
- Eng1: <task>
- Eng2: <task>

### Risks active
- R-NN <severity>: <1 line>

### Slip signals
- <none, or list>

### Asks
- <if a decision is needed from user>
```

## Step 5 — Post-sprint handoff

When Sprint X completes:

1. Update `iteration_plan.md` — mark completed tasks
2. Update `risk_register.md` — close resolved risks, open new ones
3. Write ADR if scope changed mid-sprint
4. Update CHECKPOINT.md with new sprint state
5. Append summary to `logs/thought_log.md`

## Hard rules

- **Kill switches are not discretionary**: once slip signal triggers, apply or escalate — don't "try one more day"
- **R-19 (T3/T8 slip) MEDIUM-HIGH**: any T3 or T8 slip is automatic escalation
- **R-20 (Aria regression) HIGH**: dogfood reveals must-fix within 24h or escalate
- **Never pre-write ADR-011/012**: they're conditional on specific gate failures

## Sprint A critical path (for quick reference)

```
Day 1 (Mon 2026-04-21): T3 form + api.ts + A.9 migration; T8 direction+picker
Day 2 (Tue 2026-04-22): T3 wire into header; T8 submit + errors
Day 3 (Wed 2026-04-23): T3 + T8 dogfood; integrate into ReqDeps
Day 4-14: A.1-A.5 polish (legend, copy, empty states, kebab, lock affordance)
Day 15+: re-interview gate (5 personas × Q28/Q29 probes)
```

## What NOT to do in this skill

- Don't silently apply kill switches — always log
- Don't let R-19/R-20 coast for >24h
- Don't start Sprint B tasks during Sprint A unless explicitly authorized
- Don't invent new tasks outside the iteration_plan scope without ADR
