# Product Requirements Document — Run 2 MVP (Enforcement-First)

**Version**: Run 2 / v0
**Date**: 2026-04-15
**Status**: Compact PRD for Run 2 enforcement-first framing

## Executive Summary

**megaProduct (Team Edition)** — enforcement platform для AI-assisted software teams. Locked requirements enforce at commit time via auto-generated hooks across Husky, GitHub Actions, Claude Code, Cursor. Full audit trail; policy-tunable; integrates with existing CI ecosystem.

**Vs. Run 1**: Team-focused, graph secondary, audit primary. Higher WTP ($50/user/mo), smaller TAM but tighter product-market fit for indie/agency small teams.

## Target segment

Indie/agency teams 2-10 developers using AI-assistants. Team lead / senior engineer / DevOps lead = buying persona.

## JTBDs

1. **JTBD-1**: When my team deploys AI-generated code, I want commit-time enforcement so AI can't silently expand scope.
2. **JTBD-2**: When my team has compliance/audit requirements, I want a full trail of what was approved и by whom.
3. **JTBD-3**: When my team uses existing CI (Husky, GitHub Actions, Danger), I want integration, не replacement.

## User stories (10)

### US-1 Team workspace
As a team lead, I can create a team workspace, invite members с roles (viewer, approver, admin), so we collaborate on requirements.
- AC: roles enforce — viewers read-only, approvers approve pending reqs, admins manage workspace.

### US-2 Lock scope для milestone (team)
As a team lead, I lock a milestone with up to 3 requirements, so enforcement activates for team-wide commits.
- AC: hard cap 3 default, per-workspace configurable. Force trade-off UI if exceeded.

### US-3 Auto-generate hooks (team)
As a team, once scope locked, hook-configs auto-generate for team's primary CI (Husky, GitHub Actions, Claude Code, Cursor) based on workspace settings.
- AC: Hook fails → commit blocks. Manual override via `#scope-override: reason` — auditable.

### US-4 Policy-tunable enforcement
As a team lead, I configure enforcement per-project: warn-only (development), block-hard (production), mixed (warn 2 weeks, then block).
- AC: Enforcement mode visible in project header. Switch requires admin role.

### US-5 Audit trail
As a team admin, I see full audit log of: req changes, lock/unlock events, override usages, MCP-suggestions accepted/rejected.
- AC: Filterable by user, date, event-type. Exportable CSV.

### US-6 Integration API + plugins
As a team lead, I install megaProduct's Husky plugin / GitHub Action / lefthook config through one-click integration setup.
- AC: Installation verifies connection. Telemetry confirms hooks operational.

### US-7 Multi-export
As a team, I auto-export CLAUDE.md, .cursorrules, AGENTS.md, JSON to our repo on requirement changes.
- AC: Debounced 30-sec. Git-committed via GitHub App.

### US-8 MCP integration (Pro)
As a team member, my Claude Code session auto-syncs with team's accepted scope via MCP.
- AC: OAuth once per member. AI-proposed reqs → pending, batch-review UI.

### US-9 Audit stream to observability
As a team admin, I configure audit events to stream to Slack webhook / Datadog / generic webhook.
- AC: Setup takes <2 minutes. Events flow в near-realtime.

### US-10 Pricing tier selection
As a new team, I can start Free (individual trial) or Team Starter ($50/user/mo for ≥3 users).
- AC: Upgrade path via Stripe. Enterprise = "Contact sales".

## Non-goals (Run 2 specific)

- Graph view as primary feature (hidden in advanced settings)
- Guest Link (solo/founder feature, не team)
- Demo mode for individuals (teams onboard via workspace creation)
- Mobile app
- Founder Translation Mode
- Solo-pricing tier (individual = Free only in Run 2)

См. Run 1 `non_goals.md` для extended list.

## Success metrics (Run 2)

| Metric | Target (6 months) |
|--------|-------------------|
| Team sign-ups | 50+ (small but high-quality) |
| Paying teams (≥$50/user/mo) | 15+ |
| MRR | $3,000+ |
| Enforcement-active teams | ≥70% |
| Integration plugins installed | ≥80% |
| Audit-stream configured | ≥50% (advanced users) |
| Team retention (month 3) | ≥60% |
| NPS (team lead) | ≥40 |

## Architecture

- Multi-tenant workspaces
- Roles: viewer, approver, admin
- Integration adapter API + plugins (Husky, GitHub Actions в MVP; lefthook, pre-commit, Danger — v1.5)
- Audit events via append-only log + webhooks to external
- MCP-server same as Run 1

## Timeline

- Week 1-2: Data layer + multi-tenant workspaces + auth
- Week 3-4: Requirements CRUD + team-locking flows
- Week 5-6: Hook-gen + integration adapter + Husky/GitHub Action plugins
- Week 7-8: Audit trail + audit streaming
- Week 9-10: MCP + pricing + sales-touch flows
- Week 11-12: Polish + beta launch (12-week MVP, 2 weeks longer than Run 1)

## Risks (Run 2 specific)

- Fr2-1 team abandon (HIGH) → policy-tunable + 2-week ramp in onboarding
- Fr2-2 integration fragility → automated integration testing
- Fr2-4 niche too narrow → monitor TAM signal, ready to broaden scope to "any small team"
- Fr2-5 self-serve conversion → hybrid PLG + founder-led sales for первых 30 customers

## Comparison с Run 1 PRD

| Dimension | Run 1 | Run 2 |
|-----------|-------|-------|
| Segment | Solo vibe-coders | Indie/agency teams 2-10 |
| Primary JTBD | Scope drift protection (visualization+enforcement) | Enforcement at commit time (audit-ready) |
| Primary feature | Graph + hard cap + hook-gen | Integration API + policy-tunable enforcement + audit |
| Pricing | $10 Pro solo | $50/user/mo team |
| MVP size | 10 stories (solo-tier) | 10 stories (team-tier) |
| Graph | Hero feature | Hidden in advanced settings |
| Guest Link | Yes (minor feature) | Not in MVP |
| GTM | PLG self-serve | PLG + sales-touch |

## Status

Run 2 complete. Awaiting Run 3 + consolidation + Pencil design.
