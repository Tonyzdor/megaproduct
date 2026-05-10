---
name: pre-commit-verify
description: Use before any git commit touching apps/api or apps/web. Three-step gate (lint + scoped tests + UI verify reminder) using real workspace scripts. Returns PASS/FAIL with actionable output. Does not auto-commit.
---

# Pre-Commit Verify

Use this skill when the orchestrator is about to run `git commit` and the staged or unstaged diff touches `apps/api/`, `apps/web/`, or `packages/shared/`. Examples:

- "commit task A.7"
- "ship T3 milestone-create UI"
- end of `dev-workflow` loop, just before `git add` + `git commit`

The skill is a **gate**. It does not stage, commit, or push. It prints **PASS** or **FAIL** with a fix-and-rerun instruction; the orchestrator decides what to do next.

## Step 0 — Detect what changed (parallel)

Run in parallel:

1. `git diff --name-only` — unstaged changes
2. `git diff --cached --name-only` — staged changes
3. `git diff --name-only $(git merge-base HEAD origin/master 2>/dev/null || git merge-base HEAD master)` — branch-vs-base for scoped test selection

Union of (1) and (2) is the **touched set**. Map paths to packages:

- `apps/api/**` → `@megaproduct/api`
- `apps/web/**` → `@megaproduct/web`
- `packages/shared/**` → `@megaproduct/shared` (also implies api **and** web, since both depend on it)

If touched set is empty, print `PASS — nothing to verify` and return.

## Step 1 — Lint (tsc --noEmit)

For each touched package, run:

```
pnpm -F <pkg-name> lint
```

Notes:
- `lint` in this repo IS `tsc --noEmit` per `apps/api/package.json`, `apps/web/package.json`, `packages/shared/package.json`. There is no separate `typecheck` script.
- If `packages/shared` is in the touched set, run lint for **both** apps (they re-export shared types).
- Run packages in parallel where safe (api + web don't share state).

**FAIL** condition: any non-zero exit. Print the offending package and the first 20 lines of stderr. Stop — do not run Step 2.

## Step 2 — Scoped tests

For each touched package, run:

```
pnpm -F <pkg-name> test
```

Heuristic for skipping: if the only changes in a package are pure docs/comments/type-only edits with no `*.test.*` change, the orchestrator MAY skip. Default is **run**.

If `packages/shared` is in the touched set, run tests for both apps in addition to shared (downstream contract risk).

**FAIL** condition: any failing test. Print the failing test name + assertion message. Stop — do not run Step 3.

## Step 3 — UI verification reminder (apps/web only)

If `apps/web/**/*.{ts,tsx,css}` is in the touched set, the gate is **not** PASS until UI verification is recorded. Per ADR-010 §E and risk R-19:

1. Start the web dev server if not running: `pnpm -F @megaproduct/web dev`
2. Walk the affected screen(s) on dogfood seed (run `pnpm db:seed` if seed is stale).
3. Use Playwright MCP to capture either a screenshot or a trace path of the golden path + 1 edge case.
4. Reference the artifact in the upcoming commit message — e.g.
   ```
   verify: playwright trace at /tmp/trace-T11-mcp-add.zip
   ```

**FAIL** condition: web touched but no Playwright artifact referenced. Print:
```
FAIL — apps/web changed but no UI verification recorded.
Run Playwright MCP on the affected screen and reference the trace/screenshot in the commit message.
```

For api-only or shared-only changes, Step 3 is auto-PASS (no UI surface).

## Output contract

On success:
```
PASS pre-commit-verify
  lint:  @megaproduct/api ✓ @megaproduct/web ✓
  test:  @megaproduct/api 54/54 ✓ @megaproduct/web 80/80 ✓
  ui:    Playwright trace /tmp/trace-T11.zip
```

On failure:
```
FAIL pre-commit-verify
  step:  test
  pkg:   @megaproduct/api
  cmd:   pnpm -F @megaproduct/api test
  excerpt:
    FAIL  src/routes/requirements.test.ts > POST /requirements rejects empty title
      AssertionError: expected 400 to be 422
  fix:   address the failure, then re-run pre-commit-verify
```

## What NOT to do in this skill

- Do not run `git add`, `git commit`, or `git push` — those stay with the orchestrator.
- Do not run `pnpm -r test` blanket — slow and noisy. Scope to touched packages.
- Do not skip Step 3 silently for web changes — the UI-verify rule is non-negotiable per ADR-010 §E.
- Do not introduce new test runners or lint tools — the repo's contract is `tsc --noEmit` + Vitest 2 only (CLAUDE.md).
- Do not auto-fix — the orchestrator decides whether to retry, escalate, or roll back.
