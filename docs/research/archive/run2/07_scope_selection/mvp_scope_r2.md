# Run 2 MVP Scope (team + enforcement primary)

## Primary segment
**Indie/agency teams of 2-10** using AI-assistants. Team lead / senior engineer / DevOps lead buying persona.

## Primary JTBD
**Enforcement at commit time** — block AI from out-of-scope changes, team-policy-tunable.

## Secondary JTBDs
- Context preservation (MCP) — unchanged
- Scope discipline via hard cap — unchanged

## NOT in Run 2 MVP (vs Run 1)
- Graph view — **deferred** (H-r2-4 секretarily). Adaptive UI still used, but graph option hidden в advanced settings.
- Guest Link — NOT a primary feature for team segment (deferred to optional)
- Demo mode — self-serve onboarding with sample workspace instead

## Run 2 MVP Features (10)

1. **Requirements management** (entities, edges, CRUD) — same as Run 1
2. **Locked scope + hard cap** — same as Run 1
3. **Hook-config generator** (Claude Code + Cursor) — same as Run 1 (beta)
4. **Integration adapter API + plugins** (Husky, GitHub Actions primary; lefthook, pre-commit, Danger — phase 2) — NEW for Run 2
5. **Audit trail** (who approved, when locked, change diffs) — NEW for Run 2 (from H-r2-7)
6. **Policy-tunable enforcement** (warn / block per-project, override with justification) — NEW for Run 2 (Fr2-1 mitigation)
7. **Multi-export** — same as Run 1 (CLAUDE.md, .cursorrules, AGENTS.md, JSON)
8. **MCP integration** (Claude Code) — same as Run 1 (Beta)
9. **Audit stream to external observability** (Slack webhook, Datadog, generic webhook) — NEW for Run 2 (Fr2-3 mitigation)
10. **Team workspaces** (multi-user, role-based — viewer/approver/admin) — NEW for Run 2

**Total**: 10 user stories target — at limit (F14 mitigation).

## Pricing (Run 2)

- **Free**: individual, 1 project, 30 reqs — same as Run 1
- **Team Starter $50/user/mo** (3-5 users): 5 projects, unlimited reqs, all features including enforcement + audit
- **Team Growth $80/user/mo** (6-15 users): advanced policy, extended audit retention, multi-project templates
- **Enterprise**: contact sales — compliance features, SSO, self-hosted option

## Positioning

**Primary tagline candidates**:
1. "Enforcement for AI-assisted teams. Audit-ready from day one."
2. "Your team's AI honors locked scope. Or the commit blocks."

**Non-primary** (solo positioning, если solo customer comes):
- "Lock your scope. Your AI assistant honors it." (Run 1 tagline — still valid for solo tier)

## GTM

- Primary channel: dev-ops / senior engineer networks, Reddit r/devops, HN Show HN, lobste.rs
- Secondary: Linear partnership (our Linear-bridge integration), GitHub Marketplace listing
- Sales-touch tier: for Teams tier + Enterprise — self-scheduling calendly, one founder-led sales

## Out of scope (Run 2 specific)
- Graph visualization as primary feature (deferred to advanced)
- Guest Link (deferred — team-internal product, не client-facing)
- Founder Translation Mode (never — team product)
- Mobile (desktop-optimized, some team members use mobile for approvals — limited mobile view)

## Success metrics (Run 2, overrides some Run 1)

| Metric | Target (6 months) |
|--------|-------------------|
| Team sign-ups | 50+ (smaller number, bigger deal size) |
| Paying teams (Starter+) | 15+ |
| MRR | $3,000+ |
| Enforcement toggled on | ≥70% of paying teams (Fr2-1 check) |
| Audit events per month | avg 100+ per team (health signal) |
| Integration plugins installed | ≥80% teams use at least one |

## Run 2 ADR: scope decision

Decision: **team-first MVP scope**, deferring graph + Guest Link + demo-for-individuals.

Rationale: enforcement-first framing with team validation (H-r2-1..H-r2-8 mostly validated) yields clearer differentiation, higher WTP, smaller but tighter TAM.

Tradeoff: lose solo-indie segment initially. Those customers могут use Free tier with limited features.

**Vs Run 1 Option C (solo + Guest Link)**: different product. Consolidation (Stage D) will decide whether to ship both, pick one, или create hybrid.
