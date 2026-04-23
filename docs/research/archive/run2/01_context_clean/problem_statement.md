# Problem Statement (Run 2, enforcement-first framing)

## Problem (одним предложением, re-framed)

При AI-вайб-кодинге существующие mechanisms (CLAUDE.md rules, .cursorrules, commit messages) **не enforce** scope на технологическом уровне — AI-агенты их игнорируют несмотря на наличие. Code-level enforcement (hooks, CI blocks) — единственный proven подход, но его **нет в mainstream tooling для requirements-scope**.

## Shift vs Run 1

**Run 1**: "Требования дрейфуют → нужна visualization + enforcement".
**Run 2**: "Prompts fundamentally fail → нужен enforcement layer. Visualization — useful supplement, not primary."

## Key evidence (Phase 2 desk, re-read через enforcement lens)

- Q29 "200 lines of rules for Claude Code. It Ignored Them All" — prompt-rules fundamental failure
- Q30 "I can read them. I can recite them. I just don't follow them. The failure isn't knowledge — it's execution."
- Q31 "Hooks enforce via code, not prompts. Claude doesn't get to choose whether to comply."
- Q4 "completely ignoring rules files"
- Q32 subagents don't propagate CLAUDE.md rules — even when they supposedly work, they don't
- Q33-34 Linear-daemon pattern — people build enforcement wrappers around Linear because Linear doesn't enforce

**Pattern**: Teams building DIY enforcement (pre-commit hooks, daemon-based review loops, hardcoded scope caps в Specd). **Enforcement is emerging grassroots need**; existing tools treat requirements as suggestions.

## Кто страдает (re-framed personas)

Primary (enforcement-first):
- **Team leads** setting policy для AI-using teams (P06 Maya, P08 Luna — both had enforcement at team-level)
- **Senior engineers** mentoring juniors на AI workflows (P04 Kim "I trust automation over trust")
- **Agency / contract teams** needing audit trail (P07 Carlos — "compliance-critical")

Secondary:
- Solo vibe-coders who've been burned by AI-drift (P01, P04)
- DIY enforcement-builders (Specd-, OpenSpec-authors type)

## Keywords для desk (run-2 specific)

`hooks enforcement AI`, `pre-commit AI`, `CI block AI`, `claude code hooks api`, `cursor rules enforcement`, `AI code review enforcement`, `git hooks scope`, `lefthook AI`, `pre-commit.com`, `husky AI coding`, `code quality gates AI`, `PR block AI`, `Codacy AI`, `requirement CI integration`, `automated scope check`.

## Run 2 hypothesis seed (replaces primary H1)

**H1'** (Run 2 primary): "Для teams с 2+ разработчиками, code-level enforcement (hooks) — not just desirable но **adoption blocker** — без него scope discipline невозможна regardless of other features."

## Целевой результат

Проверить:
- Enforcement-first positioning привлекает team tier primarily (vs. solo-first per Run 1 ADR-005)
- Visualization становится secondary feature (graph-first H1 50% might collapse без primary draw)
- WTP at team-tier ($30-100/user/mo) makes up for smaller TAM
- Different competitor landscape (CI/CD ecosystem)

→ compare with Run 1 results в Stage D consolidation.
