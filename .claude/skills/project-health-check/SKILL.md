---
name: project-health-check
description: Use at session start or when the user asks "where are we" or "what's the state". Reads CHECKPOINT, git, tests, recent thought_log. Returns 1-screen snapshot with next action.
---

# Project Health Check

Use this skill when:
- Session starts fresh (cold context)
- User asks "где мы" / "where are we" / "what's going on"
- Before committing to a multi-step plan — confirm current reality first
- After long gap — verify assumed state matches actual

## Step 0 — Execute the audit (parallel reads)

Run these in parallel:

1. `Read CHECKPOINT.md` (top 60 lines only — Status block + Morning read path)
2. `Bash: git status --short && echo --- && git log --oneline -10`
3. `Bash: ls -1t logs/thought_log.md` then `Read` it (last 50 lines)
4. `Bash: ls -1 docs/adr/ | tail -3` (recent ADRs)
5. `Glob: docs/research/phases/*/synthesis.md` (which phases are live)

## Step 1 — Synthesize a snapshot

Return a snapshot shaped like this (aim for ≤ 30 lines):

```
## megaProduct health — <YYYY-MM-DD HH:MM>

### Where we are
- Last completed: <phase / task>
- Next: <phase / task>
- Active risk: <R-NN if any>

### Uncommitted diff
<git status --short verbatim, max 10 lines>

### Recent ADRs
- ADR-NN: <title> (<date>)
- ADR-NN: <title> (<date>)

### Last session (thought_log)
<3-5 bullet lines, most recent first>

### Tests health
<if dev-workflow active: pnpm -r test summary, else skip>

### Blockers
<anything prefixed BLOCKED: in thought_log, else "none">

### Recommended next action
<1 sentence>
```

## Step 2 — Only answer what's asked

After the snapshot:
- If user asked "where are we" → stop. They'll ask follow-up.
- If user asked "start next phase" → pass to `product-intake` or `dev-workflow`
- If blocker visible → surface it and ask: "handle blocker first, or continue past?"

## Step 3 — Flag discrepancies

If the snapshot shows inconsistency (e.g., CHECKPOINT claims Phase 12 done but no artifact exists), flag it:

```
⚠ CHECKPOINT says X but I see Y. CHECKPOINT may be stale.
```

Don't silently trust CHECKPOINT — verify against file system.

## Hard rules

- **No hallucination**: if a file says it's there and it isn't, say so
- **No speculation**: don't guess what "probably" happened during the gap
- **No autonomous plan creation**: just report state; user drives next action unless Auto Mode active
- **Fast**: this skill should complete in ≤ 30 seconds of tool calls

## What NOT to do

- Don't read full docs/research/phases/ phases — just synthesis.md titles
- Don't propose a redesign of current plan — just report
- Don't run full test suite unless user asks — check `pnpm -r test` only on explicit request
