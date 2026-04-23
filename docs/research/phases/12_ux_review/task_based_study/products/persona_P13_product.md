# Product for P13 Finn (DevTools PM, Austin) — RateScope

## Why this product fits Finn

Finn is a DevTools PM at a small Austin startup. On his Phase 12.3 persona he spins up Cursor prototypes on Saturdays and by Monday hands them to engineering. His primary gap is turning a prototype into a formal spec his engineers translate to Linear tickets. An API rate-limit observability tool is Finn-native — he'd personally want it to exist, he'd prototype it in Cursor over a weekend, and he'd hand it off knowing the spec needs dependencies + acceptance criteria before engineering picks it up.

## Product concept

**RateScope** — SaaS dashboard that plugs into a team's Cloudflare, Fastly, or Stripe accounts via API keys and shows real-time rate-limit consumption per endpoint, per API key, and per tenant. Target: small B2B SaaS teams (10–50 eng) who are hitting mysterious 429 errors in production and don't know which customer is the top burner. Differentiator vs Datadog/Grafana: zero-setup (paste API key, see dashboard in 60 seconds), built specifically for rate-limit metrics (not a generic metrics tool). Finn is the PM, two engineers on the team would build it; Finn would prototype the dashboard in Cursor first.

## Project name (for T2)

`RateScope`

## Project description (for T2)

> Real-time rate-limit observability dashboard for small B2B SaaS teams. Plug in Cloudflare/Fastly/Stripe API keys, see which customers are burning your quotas.

## Milestones (for T3)

### M1: v0.1 Prototype dashboard (Cursor one-pager)
- **Goal**: Finn's Saturday prototype — React + Vite, read-only fake data, top-5 customer burn chart, per-endpoint table. Deployable to Vercel.
- **Target**: weekend 1

### M2: v0.5 Real integration + auth
- **Goal**: OAuth to Cloudflare, real-time data pull every 60s, team accounts, Slack webhook on threshold breach.
- **Target**: week 4

### M3: v1.0 Multi-provider + billing
- **Goal**: Fastly + Stripe providers, usage-based billing ($20/mo per 1M req tracked), onboarding flow for first 10 customers.
- **Target**: week 8

## Requirements (for T4 — quick-add batch, title only)

1. `User pastes Cloudflare API token on onboarding screen`
2. `Dashboard shows top-5 customers by request count last 24h`
3. `Per-endpoint table shows rate-limit % consumed`
4. `Chart updates every 60 seconds`

## Requirements (for T5 — flesh-out batch)

### R5. `OAuth 2.0 flow with Cloudflare (redirect + token exchange)`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Cloudflare OAuth app registered. Callback URL receives code, exchanges for access_token + refresh_token, stores encrypted in Supabase. Scopes: analytics:read, zone:read.

### R6. `Team accounts with 3 roles: owner, admin, viewer`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Owner can invite, billing. Admin can connect integrations. Viewer read-only on dashboards. Invitation via email link.

### R7. `Slack webhook alert when any customer hits 80% of daily rate limit`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: Per-team Slack webhook URL. Every 5 minutes, scan latest counts, if any {customer, endpoint} > 80% send Slack message with link to dashboard.

### R8. `Add Fastly provider (same OAuth pattern)`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Parallel to R5 but for Fastly API. Abstract provider interface so adding new ones is ~1 week each.

### R9. `Stripe provider for API-rate-limit surfaces on Stripe-published APIs`
- **Priority**: SHOULD
- **Milestone**: M3
- **Description**: Use Stripe's rate limit headers (X-Stripe-*) exposed via their API. Shown under "Stripe API usage" tab.

### R10. `Usage-based pricing: $20/mo per 1M requests tracked`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Stripe metered billing. Report usage via Stripe subscription items API. Free tier: 100k req/mo. Overage: $20 per additional 1M.

### R11. `CSV export of top-100 customers over selected date range`
- **Priority**: COULD
- **Milestone**: M3
- **Description**: Export button on dashboard. Generates CSV with {customer_id, customer_name, req_count, peak_endpoint}. Email link on >10k row exports.

### R12. `Onboarding tour: 3-tooltip walkthrough of the dashboard`
- **Priority**: SHOULD
- **Milestone**: M3
- **Description**: On first login, show 3 tooltips: (1) this is your top-5 customers, (2) click a row to drill down, (3) set up Slack alerts here. Dismissable; state persisted per user.

## Dependencies (for T8)

1. **R2 (top-5 chart) depends on R1 (API token pasted)** — chart needs live data source.
2. **R5 (OAuth flow) blocks R6 (team accounts)** — auth must exist before team concept makes sense.
3. **R6 (team accounts) blocks R7 (Slack alerts)** — webhook is per-team setting.
4. **R8 (Fastly) and R9 (Stripe) both depend on R5 (OAuth pattern abstracted)** — provider interface must be generalized first.
5. **R10 (billing) depends on R6 (team accounts)** — usage metered per team.

## Status changes (for T6)

- Mark **R1** as Accepted — Cursor prototype accepts token, passes to backend.
- Mark **R2** as Accepted — top-5 chart renders with real Cloudflare data.
- Mark **R5** as In Review — OAuth end-to-end working in staging; needs security review before ship.

## Expected frictions this product exposes

- **T3 (milestones)**: Finn expects to click a "+" on milestone bar; no such button. Blocker.
- **T4 (quick-add)**: Finn wants priority + acceptance criteria at quick-add; gets neither.
- **T5 (flesh-out)**: No "Acceptance criteria" field — Finn lists this in Phase 12.3 Q8 as table-stakes. Major friction.
- **T5**: No Linear integration or "push to Linear" button — Finn's #1 platform gap.
- **T7 (graph)**: Finn is bullish on graph in Phase 12.3 ("Obsidian meets dep DAG"). Will rate high but flag "needs legend + swimlane".
- **T8 (dependencies)**: No drag-to-connect, no "+ add dependency" control. Blocker.
- **T9 (blocked reqs)**: Finn compares to Linear "has blocker" filter — tool has no filter. Major.
- **T11 (assign/comment)**: Finn explicitly calls out in Phase 12.3 Q8 as missing. Major. Would block handoff.
- **T12 (export)**: Finn's ideal export is a "generate Linear tickets from accepted requirements" — not present. Only .cursorrules etc., which don't fit his engineering team's Linear workflow.
