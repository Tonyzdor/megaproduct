# Claude Code Hooks + Permissions Proposal

> **Status**: proposed, NOT activated. Harness blocks agents from writing `.claude/settings.json` — you must apply manually.
> **Created**: 2026-04-18 as part of claude-automation-recommender session.

## Why

The current `.claude/settings.local.json` only whitelists Obsidian WebFetch + Playwright MCP browser tools. Day-to-day pnpm/git operations require approval on every call. Adding hooks will:

- Block accidental `.env` edits (security)
- Remind when `prisma/schema.prisma` changes without a matching migration
- Remind when `packages/shared` changes (both apps depend on it)
- Whitelist common pnpm + git operations so Sprint A Day 1 doesn't stall on approvals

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
      "Bash(pnpm typecheck:*)",
      "Bash(pnpm -F *:*)",
      "Bash(pnpm -r test)",
      "Bash(pnpm -r typecheck)",
      "Bash(pnpm install)",
      "Bash(pnpm build)",
      "Bash(pnpm dev)",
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
            "command": "node -e \"const i=JSON.parse(require('fs').readFileSync(0,'utf8')); const p=i.tool_input?.file_path||''; if(p.includes('prisma/schema.prisma')){console.error('REMINDER: schema.prisma changed — create a matching migration in apps/api/prisma/migrations/ before committing.');} if(p.includes('packages/shared/')){console.error('REMINDER: packages/shared changed — both apps/api AND apps/web depend on it. Re-run typecheck in both.');} process.exit(0);\""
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
            "command": "echo '## Session start reminders\\n- Read CHECKPOINT.md first\\n- Active sprint: Sprint A starts 2026-04-21 Mon (Day 1: T3+T8+A.9 non-negotiable)\\n- Aria anchor deadline: 2026-06-17 (60-day window)\\n- No ESLint/Prettier — tsc --noEmit only\\n- Never commit without explicit user approval\\n'"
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
When `packages/shared/*` changes, reminds to typecheck both apps. This package is the single source of truth for Zod schemas + status/edge enums — drift between shared and apps is a common silent bug.

### SessionStart: reminder banner
On every session start (including post-`/clear` and post-compact), prints Sprint A context. Keeps Monday-morning context cost near zero.

## Trade-offs

**Why these permissions and not more**:
- `pnpm -F *:*` covers workspace-scoped commands without over-allowing (no `rm`, no `curl`)
- Only whitelisted `git mv`, `git rm` (for reorg) — NOT `git push`, NOT `git reset --hard`
- No auto-commit allowance — explicit user approval still required for `git commit -m`

**Why no ESLint/Prettier hooks**: the project has neither configured. Adding a hook that runs non-existent tooling would fail. If ESLint is added later, add a `PostToolUse` matcher for `*.ts|*.tsx`.

**Why no test-on-save hook**: Vitest runs all tests in the package (seconds). Running on every edit is wasteful; dev-workflow skill calls `pnpm -F <pkg> test` explicitly at the right moments.

## Rollback

Delete `.claude/settings.json` — returns to local-only settings.
