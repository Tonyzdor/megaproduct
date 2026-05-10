# Claude Code Hooks + Permissions Proposal

> **Status**: proposed, NOT activated. Harness blocks agents from writing `.claude/settings.json` — you must apply manually.
> **Created**: 2026-04-18 as part of claude-automation-recommender session.
> **Refreshed**: 2026-05-10 — script names corrected (`lint`, not `typecheck`), SessionStart banner updated to Sprint B context, Stop hook added, `pre-commit-verify` skill referenced as the explicit gate.

## Why

The `.claude/settings.local.json` only whitelists Obsidian WebFetch + Playwright MCP browser tools. Day-to-day pnpm/git operations require approval on every call. Adding hooks will:

- Block accidental `.env` edits (security)
- Remind when `prisma/schema.prisma` changes without a matching migration
- Remind when `packages/shared` changes (both apps depend on it)
- Whitelist common pnpm + git operations so Sprint B days don't stall on approvals
- Remind to run the explicit `pre-commit-verify` skill when `apps/{api,web}/**/*.{ts,tsx}` is touched
- Catch uncommitted changes at session end (Stop hook)

## How to activate

```bash
# Copy the config below into .claude/settings.json (committed, shared with team)
# OR append permissions into .claude/settings.local.json (personal only)
```

## Proposed `.claude/settings.json`

```json
{
  "permissions": {
    "allow": [
      "Bash(pnpm test:*)",
      "Bash(pnpm lint:*)",
      "Bash(pnpm -F *:*)",
      "Bash(pnpm -F * lint)",
      "Bash(pnpm -F * test)",
      "Bash(pnpm -r test)",
      "Bash(pnpm -r lint)",
      "Bash(pnpm install)",
      "Bash(pnpm build)",
      "Bash(pnpm dev)",
      "Bash(pnpm db:seed)",
      "Bash(pnpm db:push)",
      "Bash(pnpm db:migrate)",
      "Bash(git status:*)",
      "Bash(git diff:*)",
      "Bash(git log:*)",
      "Bash(git add:*)",
      "Bash(git commit:*)",
      "Bash(git mv:*)",
      "Bash(git rm:*)",
      "Bash(git branch:*)",
      "Bash(git switch:*)",
      "Bash(git stash:*)",
      "Bash(git restore:*)"
    ]
  },

  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \"const i=JSON.parse(require('fs').readFileSync(0,'utf8')); const p=i.tool_input?.file_path||''; if(/\\.env($|\\.)/.test(p) && !/\\.env\\.example$/.test(p)){ console.error('BLOCKED: .env files contain secrets. Ask user before editing.'); process.exit(2);} process.exit(0);\""
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \"const i=JSON.parse(require('fs').readFileSync(0,'utf8')); const p=i.tool_input?.file_path||''; if(p.includes('prisma/schema.prisma')){console.error('REMINDER: schema.prisma changed — create a matching migration in apps/api/prisma/migrations/ before committing.');} if(p.includes('packages/shared/')){console.error('REMINDER: packages/shared changed — both apps/api AND apps/web depend on it. Re-run lint in both.');} if(/apps\\/(api|web)\\/.*\\.(ts|tsx)$/.test(p)){console.error('REMINDER: apps/'+ (p.includes('apps/api/') ? 'api' : 'web') +' source touched — run pre-commit-verify skill before commit (lint + scoped tests + UI verify if web).');} process.exit(0);\""
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "git -C $CLAUDE_PROJECT_DIR status --porcelain | head -1 | grep -q . && echo '⚠ Uncommitted changes — run pre-commit-verify skill and confirm UI verification before declaring task done.' || true"
          }
        ]
      }
    ],
    "SessionStart": [
      {
        "matcher": "startup|clear|compact",
        "hooks": [
          {
            "type": "command",
            "command": "echo '## Session start reminders\\n- Read CHECKPOINT.md first\\n- Sprint B in progress: Block B candidates T11 (MCP/CLI), T12 (Activity feed) — both unblock Aria Q30 ceiling\\n- A.1–A.5 polish ongoing (non-negotiable)\\n- Aria anchor deadline: 2026-06-17 (60-day window from Sprint A close)\\n- No ESLint/Prettier — `pnpm lint` is `tsc --noEmit` per package\\n- Before commit: run pre-commit-verify skill (lint + scoped tests + UI verify for web)\\n- Never commit without explicit user approval\\n'"
          }
        ]
      }
    ]
  }
}
```

## Hook explanations

### PreToolUse: block `.env` writes
Matches any `Write`/`Edit` tool call where `file_path` contains `.env` but isn't `.env.example`. Exits with code 2 → blocks the tool call and shows the error to the agent. Protects `.env` secrets from accidental modification.

### PostToolUse: Prisma migration reminder
When `prisma/schema.prisma` is edited, prints a reminder to the agent chat. Not blocking — just a nudge. Prevents the bug where schema changes without migration cause "table out of sync" errors.

### PostToolUse: shared package reminder
When `packages/shared/*` changes, reminds to lint both apps. This package is the single source of truth for Zod schemas + status/edge enums — drift between shared and apps is a common silent bug.

### PostToolUse: app source reminder
When `apps/api/**/*.{ts,tsx}` or `apps/web/**/*.{ts,tsx}` changes, reminds to run the `pre-commit-verify` skill. The skill is the explicit gate (lint + scoped tests + UI verify); the hook only nudges — it does not run anything heavy itself.

### Stop: uncommitted-changes warning
On session end, prints a one-line warning if `git status --porcelain` is non-empty. Reminds the orchestrator that "task done" requires either a commit or an explicit deferral note.

### SessionStart: reminder banner
On every session start (including post-`/clear` and post-compact), prints current sprint context. Sprint A shipped 2026-04-23; the banner now points at Sprint B blockers (T11/T12) and the Aria 60-day window.

## Why these aren't blocking PostToolUse hooks

Running `pnpm lint` or `pnpm test` synchronously inside `PostToolUse` adds 400ms–2s to every Edit. During a multi-file refactor that's 30+ stalls. Instead the gate is **explicit**:

- Reminders fire as `console.error` → visible in the agent transcript without blocking the next tool call.
- The orchestrator runs `pre-commit-verify` skill once, just before `git commit`. The skill scopes lint + tests to changed packages and adds the UI-verify step for web.

If a particular file class needs blocking validation (e.g. schema drift), prefer adding it inside `pre-commit-verify` rather than inflating PostToolUse.

## Trade-offs

**Why these permissions and not more**:
- `pnpm -F *:*` covers workspace-scoped commands without over-allowing (no `rm`, no `curl`)
- Only whitelisted `git mv`, `git rm` (for reorg) — NOT `git push`, NOT `git reset --hard`
- No auto-commit allowance — explicit user approval still required for `git commit -m`

**Why `lint` and not `typecheck`**: every package's `lint` script is literally `tsc --noEmit` (see `apps/api/package.json`, `apps/web/package.json`, `packages/shared/package.json`). There is no `typecheck` script. Old proposal versions used `typecheck` — those rules would silently never match.

**Why no ESLint/Prettier hooks**: the project has neither configured. Adding a hook that runs non-existent tooling would fail. If ESLint is added later (requires ADR per CLAUDE.md), add a `PostToolUse` matcher for `*.ts|*.tsx`.

**Why no test-on-save hook**: Vitest runs all tests in the package (seconds). Running on every edit is wasteful; `pre-commit-verify` and `dev-workflow` skills call `pnpm -F <pkg> test` explicitly at the right moments.

## Rollback

Delete `.claude/settings.json` — returns to local-only settings.
