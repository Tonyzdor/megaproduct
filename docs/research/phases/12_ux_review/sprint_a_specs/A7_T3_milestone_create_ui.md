# A.7 — T3 Milestone-Create UI (Sprint A Day 1-3)

> **Tracked**: `iteration_plan.md` §3.2 A.7 (8h) | ADR-010 §E acceptance criterion | Q28 verification probe
> **Rollback flag**: `ff_milestone_create_ui` (per `docs/rfcs/feature-flags.md`)
> **Status**: SPEC READY — awaiting Sprint A Day 1 execution (2026-04-21)

## Why this exists

Phase 12.7 task-based study exposed T3 as a 6/6 convergent blocker: **API supports milestone creation but UI has no surface for it**. Personas hit a wall on Task 3 of every walkthrough. P16 Aria's conditional [a] Very signal hinges on this shipping within the 60-day window ending 2026-06-17.

Acceptance criterion per ADR-010 §E: **≥ 3/5 re-interviewed personas complete milestone creation in <30s without prompting** (measured in Q28 of sprint_a_reinterview_plan.md v2).

## What changes (UI-level)

### 1. Button in `MilestoneHeader.tsx`

**Two placements** — both show the same `onClick`:

| State | Placement | Copy | Visual |
|---|---|---|---|
| `milestones.length === 0` | Replaces "No milestones yet" text | `+ Add milestone` | violet-600 primary Button; centered in empty bar |
| `milestones.length > 0` | Right-side of chip row | `+ Add` (icon only on narrow) | ghost Button with `+` icon, same row as chips, `shrink-0` |

Button component already exists at `apps/web/src/components/Button.tsx` — use `variant="primary"` for empty state, `variant="ghost"` for inline. No new primitive needed.

### 2. Drawer-based form

Use existing `Drawer` primitive (`apps/web/src/components/Drawer.tsx`, width `sm`). Pattern matches Export/Share drawer already in `ProjectDetail.tsx:219-250`.

**Fields** (form hierarchy, top → bottom):

| Field | Type | Required | Default | Validation | Helper text |
|---|---|---|---|---|---|
| `name` | text input | Yes | empty | `.min(1).max(255)` via Zod client-mirror | "e.g. MVP, Beta, Q2 Release" |
| `description` | textarea (3 rows) | No | empty | `.max(2000)` | "Optional context for this batch of work" |
| `hardCap` | number input | No | `7` (visible default, server default) | int ≥ 1 | "Max accepted requirements. Default 7 (Miller's law)." |
| `targetDate` | date input (native) | No | empty | ISO datetime | "Optional deadline" |

**Submit button**: `Create milestone` — disabled while `name.trim() === ''` OR mutation `isPending`.
**Cancel button**: secondary — closes drawer, resets form.

**Error handling**:
- 400 Zod → ErrorBanner at top of form with field-level highlight
- Network → generic "Could not reach server"
- On 201 success → close drawer, `qc.invalidateQueries(['milestones', projectId])`, set selected milestone to the new one (auto-focus the new chip)

### 3. API client method in `apps/web/src/lib/api.ts`

Extend existing file (currently 55 lines, only lock/unlock helpers). Add:

```ts
export async function createMilestone(
  projectId: string,
  body: { name: string; description?: string; hardCap?: number; targetDate?: string },
) {
  return apiFetch<Milestone>(`/projects/${projectId}/milestones`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}
```

(Type `Milestone` imported from `./types`.) No new endpoint — the API already exists at `apps/api/src/routes/milestones.ts:91-116`.

## Files to create / modify

| File | Action | What |
|---|---|---|
| `apps/web/src/components/MilestoneHeader.tsx` | Modify | Add button in both empty state + chip row; add Drawer open state; render `<MilestoneCreateForm />` inside Drawer |
| `apps/web/src/components/MilestoneCreateForm.tsx` | Create | Controlled form, Zod validation mirror, mutation, error banner |
| `apps/web/src/lib/api.ts` | Modify | Add `createMilestone()` helper |
| `apps/web/src/lib/feature-flags.ts` | Modify (if exists per docs/rfcs/feature-flags.md) | Add `ff_milestone_create_ui` flag, default ON |
| `apps/web/src/components/MilestoneHeader.test.tsx` | Create | Cover: empty-state CTA renders, chip-row button opens drawer, valid submit creates + invalidates, empty name disables submit, error 400 shown |
| `apps/web/src/components/MilestoneCreateForm.test.tsx` | Create | Cover: required-field validation, hardCap default = 7 displayed, mutation success, mutation 400/409 error paths |

**Nothing to change in API** — server already accepts the body shape.

## Acceptance criteria (exit gate per iteration_plan.md §3.2)

1. Empty-state CTA ("No milestones yet" → `+ Add milestone`) visible and clickable.
2. Click opens Drawer with form; name input auto-focused (Drawer auto-focus already implemented).
3. Submit with `name` only succeeds → milestone appears in chip row immediately (optimistic reinvalidation).
4. Cap default 7 pre-filled; user can change; `< 1` shows inline error.
5. Escape closes drawer without submitting; Tab-trap works (already part of Drawer).
6. Unit tests pass; TS `--noEmit` clean; existing 116 tests still green.
7. **Phase 12.7 Q28 probe**: ≥ 3/5 personas complete task in <30s without hint (measured in Sprint A exit gate Day 15-21).

## Rollback

- Feature flag `ff_milestone_create_ui=false` hides both buttons and restores "No milestones yet" text.
- Revert path: three files (component, form, api.ts); no migration, no server change.
- Git tag after ship: `sprint-a-day1-t3-ui`.

## Day-by-day plan

| Day | Hours | Deliverable |
|---|---|---|
| Day 1 (2026-04-21 Mon) | 3h | `MilestoneCreateForm.tsx` skeleton + Zod validation + unit tests |
| Day 1 | 2h | `createMilestone()` in api.ts + integration test in form |
| Day 2 | 2h | Wire `MilestoneHeader.tsx` buttons + Drawer + `MilestoneHeader.test.tsx` coverage |
| Day 3 | 1h | Manual dogfood in browser (3 scenarios: empty, 3 milestones, 7+ milestones); adjust copy/a11y |

**Slip signal**: if Day 1 evening doesn't have passing form tests → escalate R-19 (per risk_register.md), kill A.3/A.4 polish to preserve T3.

## Out of scope (deferred to Sprint B or later)

- Inline-edit of existing milestone name (B.2)
- Reorder milestones via drag (B.2)
- Milestone delete button from this UI (already in kebab after Lock; keep out)
- Bulk milestone create (no persona demand)

## Open questions (non-blocking, annotate on impl)

- Should milestone auto-select on create, or stay on "All"? **Recommend auto-select** — signals success, matches mental model.
- Should targetDate default to +2 weeks? **Recommend empty** — forcing a date reduces to 30s goal only if prefilled correctly; empty is safer for unknown projects.

---

## Appendix A — JSX sketch for form component

```tsx
// apps/web/src/components/MilestoneCreateForm.tsx
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createMilestone } from '../lib/api';
import { Button } from './Button';
import { ErrorBanner } from './ErrorBanner';

interface Props {
  projectId: string;
  onSuccess: (milestoneId: string) => void;
  onCancel: () => void;
}

export function MilestoneCreateForm({ projectId, onSuccess, onCancel }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [hardCap, setHardCap] = useState(7);
  const [targetDate, setTargetDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: () =>
      createMilestone(projectId, {
        name: name.trim(),
        ...(description.trim() && { description: description.trim() }),
        ...(hardCap !== 7 && { hardCap }),
        ...(targetDate && { targetDate: new Date(targetDate).toISOString() }),
      }),
    onSuccess: (milestone) => {
      qc.invalidateQueries({ queryKey: ['milestones', projectId] });
      onSuccess(milestone.id);
    },
    onError: (err: Error) => setError(err.message ?? 'Create failed'),
  });

  const canSubmit = name.trim().length > 0 && !mutation.isPending;

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (canSubmit) mutation.mutate(); }}
      className="flex flex-col gap-4 p-4"
    >
      {error && <ErrorBanner kind="error" message={error} onDismiss={() => setError(null)} />}

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Name *</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. MVP, Beta, Q2 Release"
          maxLength={255}
          required
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Description</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="Optional context for this batch of work"
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        />
      </label>

      <div className="flex gap-3">
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Hard cap</span>
          <input
            type="number"
            min={1}
            value={hardCap}
            onChange={(e) => setHardCap(Math.max(1, Number(e.target.value) || 1))}
            className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
          />
          <span className="text-xs text-slate-500">Max accepted reqs. Default 7.</span>
        </label>

        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Target date</span>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
          />
          <span className="text-xs text-slate-500">Optional deadline</span>
        </label>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit" disabled={!canSubmit}>
          {mutation.isPending ? 'Creating…' : 'Create milestone'}
        </Button>
      </div>
    </form>
  );
}
```

## Appendix B — MilestoneHeader diff sketch

```tsx
// Add at top of component:
const [createOpen, setCreateOpen] = useState(false);

// Empty state replacement:
if (milestones.length === 0) {
  return (
    <>
      <div className="flex items-center justify-center gap-3 border-b border-slate-800 bg-slate-900/50 px-4 py-2">
        <span className="text-sm text-slate-500">No milestones yet</span>
        <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
          + Add milestone
        </Button>
      </div>
      <Drawer open={createOpen} onClose={() => setCreateOpen(false)} title="New milestone" width="sm">
        <MilestoneCreateForm
          projectId={projectId}
          onSuccess={(id) => { setCreateOpen(false); onSelectMilestone(id); }}
          onCancel={() => setCreateOpen(false)}
        />
      </Drawer>
    </>
  );
}

// Inside chip row (after the last milestone map):
<button
  onClick={() => setCreateOpen(true)}
  aria-label="Add milestone"
  className="shrink-0 rounded-md px-2 py-1 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
>
  + Add
</button>
```

(Drawer lives at the component root regardless of empty/populated state.)
