# A.9 — Status Enum Cleanup (Sprint A Day 1-3)

> **Tracked**: `iteration_plan.md` §3.2 A.9 (2h) | ADR-010 adjustment #4
> **Rollback**: inline — revert a single commit
> **Status**: SPEC READY — Sprint A side work alongside T3/T8

## Why this exists

Phase 12.7 walkthroughs showed **4/6 personas confused by `active` vs `in_progress` status**. Canonical enum has 7 values (per `packages/shared/src/status.ts`): `draft, active, in_progress, review, accepted, rejected, archived`. Personas consistently described them as overlapping ("wait, if Active means someone is working on it, what's In Progress?"). See synthesis.md §5 — friction score 4/6 convergent.

**Decision per ADR-010 §D H-TB-4**: merge the two into a single canonical status called `in_progress`. `active` was a historical artifact from the original spec where "Active" was a vague catch-all — we now prefer explicit lifecycle semantics.

## Scope — minimal-diff cleanup

### Option A (chosen): merge `active` → `in_progress`

- `active` records are migrated to `in_progress` via SQL migration
- `REQUIREMENT_STATUSES` drops `active`, goes from 7 to 6 values
- Frontend label for the remaining status stays "In Progress"
- No user-visible intermediate state: status picker dropdown simply has one fewer option

### Option B (rejected): keep both, clarify labels

Rejected: 4/6 personas experienced confusion reading the labels even on clarified copy; removing the option is safer than tuning copy.

## Files to modify

| File | Change |
|---|---|
| `packages/shared/src/status.ts` | Remove `'active'` from `REQUIREMENT_STATUSES` tuple; update Zod schema; ensure `transitionOnLock/Unlock/isValidTransition` don't reference it |
| `packages/shared/test/status.test.ts` | Expected values array drops `'active'`; add test that `'active'` is now rejected by Zod |
| `packages/shared/src/status-config.ts` | Remove `active:` entry from `STATUS_CONFIG` |
| `apps/api/prisma/schema.prisma` | No change if `status` is `String` (not a native enum); verify |
| `apps/api/prisma/migrations/20260421120000_merge_active_into_in_progress/migration.sql` | New migration: `UPDATE "Requirement" SET status = 'in_progress' WHERE status = 'active'` |
| `apps/api/prisma/seed.ts` | Replace any `'active'` seed data with `'in_progress'` |
| `apps/api/test/seed.test.ts` | Update expected status distribution if the test asserts on specific values |
| `apps/api/src/routes/requirements.ts` | Search/replace any lingering `'active'` literals in transitions or defaults |
| `apps/web/src/**/*.tsx,ts` | Search for `'active'` string literals and remove/replace |
| `docs/research/phases/12_ux_review/stimulus/_notes.md` | Add entry: "Post A.9, status dropdown has 6 options not 7. Status-detail-desync friction partially resolved." |

## Migration SQL

```sql
-- Merge active → in_progress
UPDATE "Requirement" SET status = 'in_progress' WHERE status = 'active';

-- Note: Prisma stores status as TEXT with CHECK constraint from FoundationFix;
-- we need to drop + re-add the CHECK with 6 values:
ALTER TABLE "Requirement" DROP CONSTRAINT IF EXISTS "Requirement_status_check";
ALTER TABLE "Requirement" ADD CONSTRAINT "Requirement_status_check"
  CHECK (status IN ('draft', 'in_progress', 'review', 'accepted', 'rejected', 'archived'));
```

**Verify the constraint name** before running — check `apps/api/prisma/migrations/20260416120000_foundation_status_unification/migration.sql` for exact CHECK name used.

## Acceptance criteria

1. `packages/shared` tests pass with 6-value enum.
2. API tests pass; any fixture that seeded `'active'` now seeds `'in_progress'`.
3. Migration runs clean on a populated dogfood DB (verify count before/after: `SELECT status, COUNT(*) FROM "Requirement" GROUP BY status`).
4. Web TS clean; grep for `'active'` shows zero hits in `apps/`.
5. Deployed app shows 6 options in status dropdown.

## Rollback

- Revert the migration: `UPDATE "Requirement" SET status = 'active' WHERE status = 'in_progress' AND updated_at > '2026-04-21'` — **BUT** there's no way to distinguish records that were originally `in_progress` from those migrated from `active` after the fact. Accept no-rollback-on-data; only rollback the enum by re-adding `'active'` to the tuple + config (source revert).

**Risk**: the only rollback path is "re-add active, accept that any in_progress record cannot be auto-restored to active". Given the UX confusion evidence, this is an acceptable one-way door.

## Timing

**Day 1 afternoon (2026-04-21)**, 2h: 45min shared/test, 45min migration+seed, 30min web grep+fix.

**Do NOT block T3/T8**: if T3/T8 are slipping, defer A.9 to Sprint A week 2. Not critical for Aria anchor; acceptable Sprint B work at worst.
