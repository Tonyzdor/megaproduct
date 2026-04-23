---
name: docs-maintenance
description: Use when updating CHECKPOINT.md, logs/thought_log.md, or creating ADRs. Enforces format, validates cross-references, prevents stale paths. Run after any non-trivial session work.
---

# Docs Maintenance

Use this skill when:
- A phase completes
- An ADR needs to be written
- CHECKPOINT.md needs to be updated post-work
- `logs/thought_log.md` needs an entry
- Cross-reference paths are suspected stale

## Step 0 — Audit current state (MANDATORY)

Before writing any docs update, read:

1. `CHECKPOINT.md` — current "Last completed phase", "Next phase", "Open diff" sections
2. `docs/adr/` glob — highest ADR number
3. `logs/thought_log.md` tail — last 20 lines (avoid duplicate entries)
4. `CLAUDE.md` — don't contradict project rules

## Step 1 — CHECKPOINT.md rules

CHECKPOINT.md is the single source of truth for session recovery. Structure:

```markdown
# CHECKPOINT

## Status (YYYY-MM-DD HH:MM)

- Last completed phase: <phase N / task>
- Next phase: <phase N+1 / task>
- Open uncommitted diff: <git status --short summary>
- Active risk: <R-NN or "none">

## Recent artifacts

<list of new files since last checkpoint>

## Morning read path (cold start)

1. <most urgent file>
2. <context file>
3. <decision file>
```

**Rules:**
- Update `Status` datetime on EVERY checkpoint edit
- Never delete history — append/revise, don't overwrite unless you wrote it this session
- `Morning read path` — ≤ 7 items, ordered by urgency
- Never include secrets, tokens, or personal data

## Step 2 — thought_log.md format

Each entry: 5-10 lines, chronological, no deletions.

```markdown
## <YYYY-MM-DD HH:MM> — <topic>

- What I did: <1 line>
- Why: <1 line>
- Surprised by: <1 line, optional>
- Unclear / open: <1 line, optional>
- Next: <1 line>
```

**Rules:**
- Always absolute dates (never "yesterday" or "today")
- Never revise past entries; if wrong, add correction below
- Flag blockers with prefix `BLOCKED: <what>` for orchestrator

## Step 3 — ADR format

Path: `docs/adr/ADR-NNN-<slug>.md`. NNN is zero-padded next integer after highest existing ADR.

```markdown
# ADR-NNN: <title>

**Date**: YYYY-MM-DD
**Status**: Proposed | Accepted | Superseded by ADR-MMM | Deprecated
**Supersedes**: ADR-KKK (if applicable)

## Context

<2-4 paragraphs: what triggered this decision, constraints, prior art>

## Decision

<1 paragraph: what we're doing>

## Consequences

- Positive: <...>
- Negative: <...>
- Risks: <...>

## Alternatives considered

- <Option A> — rejected because <...>
- <Option B> — rejected because <...>

## Review cadence

<when we revisit, or "irreversible">
```

**Rules:**
- Never edit a committed ADR except to change `Status` (use Superseded, not delete)
- If supersede → update old ADR's `Status` + add `Superseded by ADR-MMM`
- Non-trivial → ADR. When in doubt, write one.

## Step 4 — Cross-reference hygiene

When moving/renaming files, run this audit:

```
grep -rn "<old-path>" --include="*.md" .
```

Update ALL hits. Commonly broken after reorg:
- `CLAUDE.md` (source of truth for paths)
- `CHECKPOINT.md`
- `README.md`
- `docs/adr/ADR-*.md`
- `docs/research/phases/*/*.md` (internal ../.. refs)
- `logs/thought_log.md`
- sprint spec files

## Step 5 — Validation

Before commit:

- [ ] CHECKPOINT.md datetime is current session
- [ ] thought_log.md has entry for this session's work
- [ ] If decision was made → ADR exists and is linked from CHECKPOINT
- [ ] No stale path references (grep audit clean)
- [ ] No TODO/TBD/FIXME without context

## Hard rules

- **No silent overwrites**: revisions to CHECKPOINT/thought_log must preserve history
- **Absolute dates**: "2026-04-18", never "today" or "yesterday"
- **User feedback memory**: spec = product+business only; no tech details in specs
- **Hard anti-hallucination**: quote in voice_of_customer.md must have URL + be verbatim, else drop

## What NOT to do in this skill

- Don't rewrite completed ADRs (supersede instead)
- Don't mix ADRs with impl plans — ADR decides, plan implements
- Don't let CHECKPOINT grow past ~300 lines — move old state to per-phase notes
- Don't include TODOs in committed docs; use GitHub issues or thought_log BLOCKED
