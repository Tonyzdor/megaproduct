---
name: context-hydrate
description: Use at the START of every session (cold context). Loads CHECKPOINT, last 3 ADRs, last 30 lines of thought_log, and user's current intent. Produces a 1-screen state-of-the-world read before any action.
---

# Context Hydrate

Use this skill **first thing** in any new session where:
- No prior conversation context
- `CHECKPOINT.md` has been updated since last session
- User's first message is vague ("продолжай", "где остановились", "continue")

Do NOT use if:
- Session is already hydrated (tool calls already executed this session)
- User's first message is a specific question about a known file

## Step 0 — Read critical files in parallel

Batch these 5 reads into one tool call block:

1. `Read CHECKPOINT.md` (first 80 lines — Status block + Morning read path)
2. `Read CLAUDE.md` (full — project rules)
3. `Read logs/thought_log.md` (last 60 lines, offset from bottom)
4. `Glob docs/adr/*.md` then `Read` the 3 highest-numbered ADRs (in parallel)
5. `Bash: git status --short && git log --oneline -10`

## Step 1 — Compress to 1 screen

Synthesize into this format (max 40 lines):

```
## Session hydrate — <YYYY-MM-DD HH:MM>

### Project
megaProduct — requirement graph discovery + MVP.
H1 (graph-first UI) — testable hypothesis, not data.
Stack: TS/pnpm, Fastify+Prisma (api), React 19+Vite (web), Vitest.

### Current state (from CHECKPOINT)
- Last completed: <phase>
- Next: <phase>
- Active sprint: <A/B/C + Day N if applicable>
- Active risk: <R-NN if any>

### Recent decisions (last 3 ADRs)
- ADR-<N>: <1-line title>
- ADR-<N>: <1-line title>
- ADR-<N>: <1-line title>

### Last session activity (thought_log, last 3 entries)
- <date> — <1 line>
- <date> — <1 line>
- <date> — <1 line>

### Open git diff
<git status --short, ≤ 10 lines>

### Morning read path (from CHECKPOINT)
1. <file>
2. <file>
3. <file>

### User's memory tags (from ~/.claude/.../MEMORY.md)
- User is product vibe-coder, wants critical resistance
- Delegate tech decisions; ask only for product decisions
- Spec = product+business only (tech in plan or ADR)
- All creative techniques (min 3 per generative phase)
```

## Step 2 — Do NOT act yet

After hydrate, STOP. Let the user speak first — unless:
- Auto Mode is active
- User's first message already had clear intent
- CHECKPOINT.md prescribes an immediate action

## Step 3 — If user confirms direction, route

| User signal | Next skill |
|---|---|
| "implement X" | `dev-workflow` |
| "new idea / feature" | `product-intake` |
| "run phase N" | `product-intake` (routes to phase skill) |
| "where are we" | Already answered — expand if asked |
| "Sprint A status" | `sprint-execution` |
| "stuck / blocker" | `superpowers:systematic-debugging` |

## Hard rules

- **Never skip hydrate in cold sessions** — orientation cost is zero compared to acting on stale assumptions
- **Never act on memory alone** — verify against file system
- **Never load full docs/research/phases/ phases** — synopses only in hydrate
- **Max 5 parallel reads** — don't hydrate 50 files, use Morning read path as filter
- **Respect user feedback memory**: if user says "ignore memory" → skip MEMORY.md load

## What NOT to do

- Don't dump all file contents into the summary — compress aggressively
- Don't skip parallel execution — these 5 reads MUST run in one block
- Don't propose a plan before user speaks (unless Auto Mode)
- Don't re-hydrate if already done this session (wasteful)
