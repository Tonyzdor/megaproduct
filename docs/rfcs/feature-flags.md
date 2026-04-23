# RFC: Feature flag infrastructure for Sprint A/B rollbacks

**Date**: 2026-04-18
**Author**: orchestrator (self-review pre-Sprint-A)
**Status**: Draft — decision pending at Sprint A kickoff
**Related**: `docs/research/phases/12_ux_review/iteration_plan.md` §10 hand-off checklist, `risk_register.md` R-01

## Context

Iteration plan v2 specifies 6 feature flags to gate Sprint A/B changes and allow per-change rollback without redeploy:

| Flag | Gates | Added in |
|---|---|---|
| `ff_status_legend` | A.1 persistent color legend | Sprint A |
| `ff_orphan_tray` | A.3 orphan cluster treatment | Sprint A |
| `ff_status_onboarding` | A.4 status semantics explainer | Sprint A |
| `ff_team_primitives` | B.2 assignees + comments + activity | Sprint B |
| `ff_file_sync` | B.1 CLI push/pull endpoints | Sprint B |
| `ff_graph_layouts` | B.4 swimlane + hierarchical layouts | Sprint B |

Codebase grep 2026-04-18 confirms no existing feature flag module in `apps/web`, `apps/api`, or `packages/shared`. We need one before Sprint A first commit.

## Goals

1. Toggle a feature for all users in <5 minutes via env var change + restart (no code deploy)
2. Per-user override for beta testers (so ex-eng founder cohort sees Sprint B features while broader users stay on safe defaults)
3. Zero runtime dependency on external service (no SPOF)
4. Graceful degradation: if flag system errors, default to "flag off" (conservative)

## Non-goals

- Real-time A/B test measurement (we use PostHog for that; flags are for kill-switch, not experiments)
- Percentage rollout (a flag is either on or off for a given user; we don't need 10%/25%/50%)
- Flag history/audit (git log of env var changes is enough for v1)

## Options considered

### Option A — GrowthBook self-hosted
- Pros: full UI, audit log, percentage rollout, targeting rules
- Cons: +1 infra component (Docker service, Postgres schema), ~2 days to set up, overkill for 6 flags
- Verdict: REJECT for Sprint A; reconsider at 20+ flags (post-Phase-13)

### Option B — LaunchDarkly SaaS
- Pros: fully managed, great DX
- Cons: $300/mo minimum, external SPOF, vendor lock-in, data residency questions for EU users
- Verdict: REJECT at current stage; revisit if scaling past 10k users

### Option C — In-house env-var based module (RECOMMENDED)
- Pros: zero external deps, 2 hours to implement, defaults conservative, per-user override via user.betaFeatures JSON column
- Cons: no UI for toggling (must edit env + restart); no percentage rollout
- Verdict: ADOPT for Sprint A/B; upgrade path to GrowthBook if we outgrow

## Design: Option C

### File: `packages/shared/src/featureFlags.ts`

```ts
export const KNOWN_FLAGS = [
  "ff_status_legend",
  "ff_orphan_tray",
  "ff_status_onboarding",
  "ff_team_primitives",
  "ff_file_sync",
  "ff_graph_layouts",
] as const;

export type FeatureFlag = (typeof KNOWN_FLAGS)[number];

export interface FlagContext {
  userId?: string;
  userBetaFeatures?: string[]; // user-specific overrides from DB
  envOverrides?: Record<FeatureFlag, boolean>; // for tests
}

export function isFlagEnabled(flag: FeatureFlag, ctx: FlagContext = {}): boolean {
  // 1. Test override wins
  if (ctx.envOverrides && flag in ctx.envOverrides) {
    return ctx.envOverrides[flag];
  }
  // 2. User-level beta opt-in
  if (ctx.userBetaFeatures?.includes(flag)) return true;
  // 3. Global env var (process.env[`FF_${flag.toUpperCase()}`] === "true")
  const envKey = `FF_${flag.toUpperCase()}`;
  return process.env[envKey] === "true";
}
```

### Web side: `apps/web/src/lib/flags.ts`

On app bootstrap, fetch `/api/me` which includes `user.betaFeatures: string[]` and `featureFlags: Record<string, boolean>` (server-computed for current user). Store in zustand store `useFlags()`. React hook:

```ts
export function useFlag(flag: FeatureFlag): boolean {
  return useFlags(state => state.flags[flag] ?? false);
}
```

Server computes flags once per request to avoid client-side env-var exposure.

### API side: `apps/api/src/middleware/flags.ts`

Fastify plugin injects `request.flags: Record<FeatureFlag, boolean>` computed from current user context. Downstream handlers gate new endpoints:

```ts
server.post("/api/requirements/:id/comments", async (req, reply) => {
  if (!req.flags.ff_team_primitives) {
    return reply.code(404).send({ error: "feature_not_available" });
  }
  // ... handler
});
```

### DB schema add (Sprint A migration)

```prisma
model User {
  // existing fields
  betaFeatures String[] @default([])  // user-level opt-in for specific flags
}
```

Migration is additive-only; safe per R-05.

### Environment variables (per deploy)

`.env.production` example:
```
FF_FF_STATUS_LEGEND=true
FF_FF_ORPHAN_TRAY=true
FF_FF_STATUS_ONBOARDING=true
FF_FF_TEAM_PRIMITIVES=false    # off until Sprint B exit
FF_FF_FILE_SYNC=false
FF_FF_GRAPH_LAYOUTS=false
```

(Yes, the double-prefix looks odd; the convention is `FF_<UPPERCASE_FLAG_NAME>` where the flag name already contains `ff_` — acceptable for clarity that it's an env-level override.)

### Beta user flow

1. User signs up via Sprint C recruit campaign → auto-added to beta cohort
2. Admin (founder) runs SQL:
   ```sql
   UPDATE "User" SET "betaFeatures" = ARRAY['ff_team_primitives', 'ff_graph_layouts']
   WHERE email IN ('<beta_user_emails>');
   ```
3. On next page load, user sees the feature enabled; others don't

### Kill-switch flow

1. PostHog shows issue (e.g., team_primitives causing 500s on comment post)
2. Founder ssh to prod box: `FF_FF_TEAM_PRIMITIVES=false pm2 restart api`
3. Feature disabled globally in <2 minutes
4. No rollback of code or DB needed

## Testing

- Unit test `isFlagEnabled` with each of 3 resolution paths (env override, user beta, env var)
- E2E test: spin up API with `FF_FF_STATUS_LEGEND=true` → verify legend renders; restart with `=false` → verify legend hidden
- CI: lint rule prevents new code referencing string literals like `"ff_xxx"`; must use `FeatureFlag` type

## Rollout

- Day 1 Sprint A: this RFC merged + `packages/shared/src/featureFlags.ts` + migration + 3 Sprint A flags defined as off
- Day 2 Sprint A: first ship (A.1 legend) gated behind `ff_status_legend`, toggled on in prod immediately after deploy
- Day 14 Sprint A: all Sprint A flags ON in prod; if any issue, flip off via env in <2 min
- Sprint B start: B.1-B.4 flags added with defaults OFF; toggled on after internal testing

## Open questions

1. **Deploy automation**: pm2 restart on env change is manual. Phase 13 nice-to-have: GitHub Action that takes "flag state" as input and handles restart. Out of Sprint A scope.
2. **Beta user self-service**: should users see a `/settings/beta-features` page to opt in? Sprint B could add. v1 = admin-only via SQL.
3. **Flag lifecycle**: when do we remove a flag? Rule: once feature is >90% adoption for 30 days with no rollback, remove flag and delete code paths. Phase 13 cleanup sprint.

## Effort

- Core module + tests: 2 hours
- Migration + Prisma types regen: 1 hour
- Web zustand integration + hook: 1 hour
- API middleware: 1 hour
- Docs: 30 minutes

**Total**: ~5.5 hours (half a day). Fits in Sprint A day 1.

## Decision

Adopt Option C (in-house env-var module). Ship on Sprint A day 1 before any feature work. Revisit if we hit >15 flags OR percentage rollout becomes needed.
