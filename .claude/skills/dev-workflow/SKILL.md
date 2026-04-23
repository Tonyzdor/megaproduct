---
name: dev-workflow
description: Use when implementing features from specs in docs/specs/ or docs/plans/. Follows TDD with pnpm/vitest/tsc: read spec → write failing test → minimal impl → verify green → commit. Analyzes monorepo state before changes.
---

# Dev Workflow

Use this skill when the user asks to **implement** a feature, task, or spec. Examples:
- "implement task A.7"
- "build the milestone create form"
- "start Sprint A Day 1"
- "follow docs/specs/foo-bar.md"

## Step 0 — Understand current state (MANDATORY before any code)

Run these reads in parallel to hydrate context:

1. `CHECKPOINT.md` — current phase, open uncommitted diff, next phase
2. `git status --short` + `git log --oneline -10` — what's in flight
3. `docs/specs/<task>.md` OR `docs/research/phases/12_ux_review/sprint_a_specs/<task>.md` — the spec being implemented
4. Relevant package file — check `apps/api/package.json`, `apps/web/package.json`, or `packages/shared/package.json` for scripts
5. If changing existing file, `Read` it first; don't blindly Edit

If spec is missing or ambiguous, STOP and open `logs/thought_log.md` with a `BLOCKED:` entry. Do not improvise.

## Step 1 — TDD loop

For each step in the spec's day-by-day plan:

1. **Write the failing test** first (co-located with impl file, matching pattern in the package)
2. **Run the test** — verify it fails with the expected error:
   ```
   pnpm -F @megaproduct/api test <file>
   pnpm -F @megaproduct/web test <file>
   pnpm -F @megaproduct/shared test <file>
   ```
3. **Write minimal impl** — only enough to pass the test
4. **Run tests + typecheck**:
   ```
   pnpm -F <pkg> test
   pnpm -F <pkg> typecheck   # == tsc --noEmit
   ```
5. **Commit** in conventional format: `feat: <short>`, `fix: <short>`, `test: <short>`, `chore: <short>`, `refactor: <short>`

## Step 2 — Quality gates (before declaring task done)

- TS `--noEmit` clean (0 errors) in ALL packages, not just the one you touched
- All existing tests still green (`pnpm -r test`)
- If UI change → manual dogfood with dev server (`pnpm dev`), test golden path + edge cases
- Feature flag wired if spec requires one (per `docs/rfcs/feature-flags.md`)
- Rollback path verified (revert SHA or flag=false)

## Step 3 — Post-task housekeeping

After the task's acceptance criteria are met:

1. Update `CHECKPOINT.md` with: new current phase OR spec closure note
2. Append 3-5 lines to `logs/thought_log.md`: what shipped, what surprised, what's left
3. If non-trivial decision was made during impl → create ADR in `docs/adr/`
4. Tag the commit if spec mandated it (e.g., `sprint-a-day1-t3-ui`)

## Stack reference (2026-04 snapshot)

- **Runtime**: TypeScript 5.7, Node 20
- **API**: Fastify 5 + Prisma 6 (SQLite dogfood, Postgres prod) + Zod schemas
- **Web**: React 19 + Vite + Tailwind 4 + @tanstack/react-query 5 + cytoscape
- **Shared**: `packages/shared` — Zod types, edge config, status enum (single source of truth)
- **Tests**: Vitest 2 (both api + web)
- **Workspace**: pnpm 9.15 workspace
- **Lint**: `tsc --noEmit` only (no ESLint/Prettier yet — don't introduce without ADR)

## If stuck >2h

Open `logs/thought_log.md`, append `BLOCKED: <task> — <specific error or decision point>`. Do NOT burn more solo time. Orchestrator picks up next session.

## What NOT to do in this skill

- Don't implement beyond spec scope (YAGNI)
- Don't refactor adjacent code unless spec asks
- Don't add ESLint/Prettier/new dependencies without ADR
- Don't skip the failing-test step — TDD is not optional here
- Don't run destructive git commands (`reset --hard`, `push --force`, `clean -f`) without explicit user approval
