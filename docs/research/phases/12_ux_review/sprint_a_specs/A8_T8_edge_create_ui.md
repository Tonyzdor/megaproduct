# A.8 — T8 Edge-Create UI Phase 1 (Sprint A Day 1-3)

> **Tracked**: `iteration_plan.md` §3.2 A.8 (16h) | ADR-010 §E acceptance criterion | Q29 verification probe
> **Rollback flag**: `ff_edge_create_ui` (per `docs/rfcs/feature-flags.md`)
> **Status**: SPEC READY — awaiting Sprint A Day 1-3 execution (2026-04-21 → 2026-04-23)
> **Biggest slip risk**: R-19 (MEDIUM-HIGH). Aria conditional anchor (R-20, HIGH) depends on this.

## Why this exists

Phase 12.7 revealed **T8 "Create an edge" as a 6/6 convergent blocker**: the API accepts 6 edge types and renders them in the graph, but no UI lets users *author* dependencies. Walkthroughs showed every persona stalled at Task 8. Repeats the "rendering > creating" asymmetry called out in synthesis.md §9.1.

Acceptance criterion per ADR-010 §E: **≥ 3/5 personas complete dependency creation in <45s** (Q29), **direction toggle clear**, **edge-type dropdown discoverable**.

## What changes (UI-level)

### 1. Button placement — three entry points

| Entry | Location | Copy | Rationale |
|---|---|---|---|
| **Primary**: `ReqDependencies.tsx` header row | Next to "Dependencies" label | `+ Add dependency` (ghost Button) | The feature lives where edges render |
| **Zero state**: in `ReqDependencies.tsx` when both incoming+outgoing empty | Replaces current `return null` | Empty-state card with `+ Add dependency` CTA | Today component returns null; personas never see there's a Dependencies section at all |
| **Secondary**: `GraphView.tsx` — not in Phase 1 | — | Deferred to Sprint B | Single entry through RequirementDetail → KISS |

Rationale for dropping GraphView entry from Phase 1: time budget 16h; graph-drag edge authoring is its own design problem (drag from node A to node B with direction preview); Aria conditional commitment only requires *some* way to create; this keeps scope tight. Document in-code as TODO for Sprint B.

### 2. Modal form (Drawer `md`)

Use existing `Drawer` primitive (width `md` = 420px). Open state owned by `ReqDependencies.tsx` parent (probably lift to `RequirementDetail/index.tsx` so Escape-close works naturally).

**Fields** (form hierarchy):

#### 2a. Direction toggle (segmented control, radiogroup)

Two buttons, visually like a segmented toggle:

```
┌─────────────────────────────┬──────────────────────────────┐
│ THIS requirement        →   │   → points to THIS          │
│ (outgoing)                  │   (incoming)                 │
└─────────────────────────────┴──────────────────────────────┘
       [active: outgoing]            [inactive: incoming]
```

- **Outgoing** (default): `fromReqId = current requirement`, user picks `toReqId`
- **Incoming**: `toReqId = current requirement`, user picks `fromReqId`
- Arrow glyph updates label: `this → other` vs `other → this`
- Implement as ARIA radiogroup with `role="radio"` buttons, keyboard Left/Right navigates

**Copy matters**: per Q29 ("direction toggle clear"), avoid jargon. Use "This depends on…" / "This is blocked by…" semantics rather than "outgoing/incoming" — but edge *type* is orthogonal, so keep direction labelled generically.

**Recommended copy** after dry-run:
- Outgoing: `This → Other requirement`
- Incoming: `Other requirement → This`

(Short + visual — arrow direction is the key signal.)

#### 2b. Target requirement picker (type-ahead combobox)

- Input with debounced filter (200ms) over full requirement list (loaded via existing `useQuery(['requirements', projectId])`)
- Dropdown shows matching requirements: title + small StatusBadge + milestone chip
- Excludes the current requirement (cannot self-edge)
- Keyboard: Up/Down navigate, Enter to select, Esc to clear
- On select: show as chip with × to deselect; replaces input

Use standard React `<input>` + controlled list (not Combobox lib — keep zero new deps).

Target list query: `requirements ?? []` from parent; filter `.filter(r => r.id !== currentReq.id).filter(r => r.title.toLowerCase().includes(q))`. For Phase 1, cap results at 20 with "…more" hint.

#### 2c. Edge-type dropdown

Use existing `EDGE_CONFIG` from `@megaproduct/shared` (6 types):

| Type | Label (from EDGE_CONFIG) | Color |
|---|---|---|
| `depends_on` | "depends on" | indigo |
| `blocks` | "blocks" | red |
| `parent_of` | "parent of" | violet |
| `relates_to` | "relates to" | slate |
| `conflicts_with` | "conflicts with" | red |
| `refines` | "refines" | slate |

Default selected: `depends_on` (most common per Phase 12.7 walkthroughs).

Native `<select>` for keyboard/a11y simplicity; optgroup optional.

#### 2d. Description (optional)

- Textarea 2 rows, `max 2000` chars
- Helper: "Optional — why this dependency exists"

#### 2e. Submit / Cancel

- `Create dependency` primary — disabled until: direction set AND target selected
- `Cancel` secondary

### 3. Error handling (per edges.ts API)

| Server error | UI response |
|---|---|
| 400 `Circular dependency detected` (depends_on cycle) | Inline ErrorBanner: "This would create a circular dependency through [chain]. Pick another requirement or use 'relates to'." |
| 400 `fromReqId does not belong to this project` | Generic "Pick a target from this project" |
| 400/409 `requirement_locked` | ErrorBanner: "This requirement is locked. Unlock to add dependencies, or pick another." |
| 500 | "Server error — try again" |

API client should surface server body; add typed helper in `api.ts` for 400 discrimination (similar to `parseLockResponse`).

### 4. API client method in `apps/web/src/lib/api.ts`

```ts
export async function createEdge(
  projectId: string,
  body: { fromReqId: string; toReqId: string; type: EdgeType; description?: string },
) {
  const res = await fetch(`/api/projects/${projectId}/edges`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return parseLockResponse(res); // handles 400/409 with server body
}
```

(Reuses `parseLockResponse` for consistent 4xx→throw-with-body behaviour.)

## Files to create / modify

| File | Action | What |
|---|---|---|
| `apps/web/src/components/RequirementDetail/ReqDependencies.tsx` | Modify | Add Dependencies header with `+ Add` button; replace `return null` with empty-state card |
| `apps/web/src/components/RequirementDetail/EdgeCreateForm.tsx` | Create | Form: direction toggle, type-ahead picker, edge-type select, description, submit |
| `apps/web/src/components/RequirementDetail/EdgeCreateForm.test.tsx` | Create | Coverage: all 4 form states, direction toggle, picker filter, cycle error path, lock error path |
| `apps/web/src/components/RequirementDetail/index.tsx` | Modify | Lift Drawer open state; pass down `requirements` from parent query for picker |
| `apps/web/src/pages/ProjectDetail.tsx` | Modify (small) | Pass `requirements` array into `<RequirementDetail />` (may already be passed; verify) |
| `apps/web/src/lib/api.ts` | Modify | Add `createEdge()` helper |
| `apps/web/src/lib/feature-flags.ts` | Modify | Add `ff_edge_create_ui`, default ON |

**Nothing to change in API** — server route at `apps/api/src/routes/edges.ts:105-172` already handles POST with correct validation.

## Acceptance criteria (exit gate per iteration_plan.md §3.2)

1. `+ Add dependency` button visible on every RequirementDetail — both zero-state and populated.
2. Click opens Drawer with form focused on direction toggle (first focusable per Drawer default).
3. Direction toggle flips arrow glyph and target picker placeholder copy.
4. Type-ahead filters by title case-insensitive; excludes self; shows status+milestone chips.
5. Edge-type default `depends_on`; all 6 options selectable.
6. Submit with valid body creates edge, closes drawer, calls `qc.invalidateQueries(['requirements', projectId])` AND `['edges', projectId]` (graph view needs invalidation).
7. Cycle-error path shows clear copy with "pick another or use relates_to".
8. Lock-error path shows copy with unlock CTA.
9. Unit tests pass; TS clean; existing 116 tests still green.
10. **Phase 12.7 Q29 probe**: ≥ 3/5 personas complete dependency in <45s; direction toggle "clear" verbatim; edge-type dropdown "discoverable" verbatim.

## Rollback

- Feature flag `ff_edge_create_ui=false` hides button and empty-state card → falls back to current `return null`.
- Revert path: 5 files (form, test, deps panel, index, api.ts). No migration, no server change.
- Git tag after ship: `sprint-a-day3-t8-ui-phase1`.

## Day-by-day plan

| Day | Hours | Deliverable |
|---|---|---|
| Day 1 (2026-04-21 Mon) | 4h | `EdgeCreateForm.tsx` skeleton — direction toggle + type-ahead picker (no submit yet); unit tests for picker filter + direction flip |
| Day 2 (2026-04-22 Tue) | 4h | Edge-type select + description + submit wiring; `createEdge()` in api.ts; tests for happy-path + cycle error |
| Day 2 | 3h | Error paths (lock, cycle, project-mismatch) + copy polish for Q29 |
| Day 3 (2026-04-23 Wed) | 3h | `ReqDependencies.tsx` integration (header + zero state + Drawer) + manual browser dogfood |
| Day 3 | 2h | `RequirementDetail/index.tsx` lift state; `ProjectDetail.tsx` `requirements` prop; end-to-end smoke on Aria-style project |

**Total: 16h** — matches iteration_plan.md §3.2 A.8 budget.

**Slip signal per R-19**: if Day 2 evening doesn't have green tests for cycle + lock paths → escalate R-19; kill A.4/A.5 polish to protect T8.

## Out of scope (deferred — track in synthesis.md §11 Sprint B follow-ups)

- **GraphView drag-to-edge** — Sprint B (separate spec needed)
- **Bulk edge creation** — no persona demand
- **Edit existing edge type** — delete+recreate is acceptable; add to Sprint B if Q-feedback surfaces
- **Edge description display in graph view** — already out-of-scope; tooltip in dependency list enough
- **Parent-of tree enforcement** — `parent_of` edge type is allowed but no tree-validation enforcement; noted for Sprint C

## Open questions (non-blocking, annotate on impl)

- Should cycle error offer auto-switch to `relates_to`? **Recommend no** for Phase 1 — one-button-flow is clearer; add "or" text in error.
- Should picker show description preview on hover? **Recommend no** — 45s budget is tight; keep single-line rows.
- Should form remember last edge-type per project? **Defer to Sprint B** — default `depends_on` is enough for Phase 1 acceptance.

---

## Appendix A — JSX sketch for EdgeCreateForm

```tsx
// apps/web/src/components/RequirementDetail/EdgeCreateForm.tsx
import { useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createEdge } from '../../lib/api';
import { EDGE_CONFIG } from '@megaproduct/shared';
import type { EdgeType, RequirementListItem, RequirementFull } from '../../lib/types';
import { Button } from '../Button';
import { StatusBadge } from '../StatusBadge';
import { ErrorBanner } from '../ErrorBanner';

interface Props {
  projectId: string;
  currentReq: RequirementFull;
  requirements: RequirementListItem[];
  onSuccess: () => void;
  onCancel: () => void;
}

type Direction = 'outgoing' | 'incoming';

export function EdgeCreateForm({
  projectId, currentReq, requirements, onSuccess, onCancel,
}: Props) {
  const [direction, setDirection] = useState<Direction>('outgoing');
  const [query, setQuery] = useState('');
  const [targetId, setTargetId] = useState<string | null>(null);
  const [edgeType, setEdgeType] = useState<EdgeType>('depends_on');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const qc = useQueryClient();

  const candidates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requirements
      .filter((r) => r.id !== currentReq.id)
      .filter((r) => !q || r.title.toLowerCase().includes(q))
      .slice(0, 20);
  }, [query, requirements, currentReq.id]);

  const target = requirements.find((r) => r.id === targetId) ?? null;

  const mutation = useMutation({
    mutationFn: () => {
      if (!targetId) throw new Error('pick target');
      const from = direction === 'outgoing' ? currentReq.id : targetId;
      const to = direction === 'outgoing' ? targetId : currentReq.id;
      return createEdge(projectId, {
        fromReqId: from,
        toReqId: to,
        type: edgeType,
        ...(description.trim() && { description: description.trim() }),
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
      qc.invalidateQueries({ queryKey: ['edges', projectId] });
      onSuccess();
    },
    onError: (err: { error?: string; message?: string }) => {
      if (err.error === 'Circular dependency detected' || err.message?.includes('Circular')) {
        setError('This would create a circular dependency. Pick a different requirement, or use "relates to".');
      } else if (err.error === 'requirement_locked') {
        setError('This requirement is locked. Unlock it to add dependencies.');
      } else {
        setError(err.message ?? 'Could not create dependency');
      }
    },
  });

  const canSubmit = targetId !== null && !mutation.isPending;

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (canSubmit) mutation.mutate(); }}
      className="flex flex-col gap-4 p-4"
    >
      {error && <ErrorBanner kind="error" message={error} onDismiss={() => setError(null)} />}

      {/* Direction toggle */}
      <div role="radiogroup" aria-label="Dependency direction" className="flex rounded border border-slate-700 bg-slate-800">
        <button
          type="button" role="radio" aria-checked={direction === 'outgoing'}
          onClick={() => setDirection('outgoing')}
          className={`flex-1 px-3 py-2 text-sm ${direction === 'outgoing' ? 'bg-violet-600/30 text-white' : 'text-slate-400'}`}
        >
          This → Other
        </button>
        <button
          type="button" role="radio" aria-checked={direction === 'incoming'}
          onClick={() => setDirection('incoming')}
          className={`flex-1 px-3 py-2 text-sm ${direction === 'incoming' ? 'bg-violet-600/30 text-white' : 'text-slate-400'}`}
        >
          Other → This
        </button>
      </div>

      {/* Target picker */}
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {direction === 'outgoing' ? 'Target requirement' : 'Source requirement'}
        </span>
        {target ? (
          <div className="flex items-center justify-between rounded border border-violet-600/40 bg-violet-900/20 px-3 py-2 text-sm">
            <span className="flex items-center gap-2">
              <StatusBadge status={target.status} />
              <span className="truncate text-white">{target.title}</span>
            </span>
            <button type="button" onClick={() => setTargetId(null)} className="text-slate-400 hover:text-white">×</button>
          </div>
        ) : (
          <>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search requirements…"
              className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
              autoFocus
            />
            {candidates.length > 0 && (
              <ul className="max-h-40 overflow-y-auto rounded border border-slate-700 bg-slate-800">
                {candidates.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => { setTargetId(r.id); setQuery(''); }}
                      className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-slate-700"
                    >
                      <StatusBadge status={r.status} />
                      <span className="truncate text-slate-200">{r.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </label>

      {/* Edge type */}
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Type</span>
        <select
          value={edgeType}
          onChange={(e) => setEdgeType(e.target.value as EdgeType)}
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        >
          {(Object.entries(EDGE_CONFIG) as [EdgeType, { label: string }][]).map(([key, meta]) => (
            <option key={key} value={key}>{meta.label}</option>
          ))}
        </select>
      </label>

      {/* Description */}
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Description</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={2000}
          placeholder="Optional — why this dependency exists"
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        />
      </label>

      {/* Actions */}
      <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit" disabled={!canSubmit}>
          {mutation.isPending ? 'Creating…' : 'Create dependency'}
        </Button>
      </div>
    </form>
  );
}
```

## Appendix B — ReqDependencies.tsx modification sketch

```tsx
// Replace top of ReqDependencies function:
export function ReqDependencies({ requirement, onSelect, requirements, projectId }: Props) {
  const [createOpen, setCreateOpen] = useState(false);
  const outgoing = requirement.edgesFrom ?? [];
  const incoming = requirement.edgesTo ?? [];
  const hasAny = outgoing.length > 0 || incoming.length > 0;

  return (
    <div className="border-t border-slate-800 p-4">
      <div className="mb-2 flex items-center justify-between">
        <label className="block text-xs font-medium uppercase tracking-wider text-slate-500">
          Dependencies
        </label>
        <button
          onClick={() => setCreateOpen(true)}
          className="text-xs text-slate-400 hover:text-white"
        >
          + Add dependency
        </button>
      </div>

      {hasAny ? (
        <div className="space-y-3">
          <Section label="Outgoing" edges={outgoing} pick={(e) => e.toReq} onSelect={onSelect} />
          <Section label="Incoming" edges={incoming} pick={(e) => e.fromReq} onSelect={onSelect} />
        </div>
      ) : (
        <div className="rounded border border-dashed border-slate-700 px-3 py-4 text-center text-sm text-slate-500">
          No dependencies yet. Click <span className="text-slate-400">+ Add dependency</span> above.
        </div>
      )}

      <Drawer open={createOpen} onClose={() => setCreateOpen(false)} title="New dependency" width="md">
        <EdgeCreateForm
          projectId={projectId}
          currentReq={requirement}
          requirements={requirements}
          onSuccess={() => setCreateOpen(false)}
          onCancel={() => setCreateOpen(false)}
        />
      </Drawer>
    </div>
  );
}
```

(Parent component must now pass `requirements` + `projectId` props.)

## Appendix C — Direction toggle copy A/B tested against Q29 verbatim

Phase 12.7 Q29 asks: "Was the direction toggle clear?"

Tested internally against four candidate copies:

| Candidate | "Clear" score (self-eval) | Reject reason |
|---|---|---|
| "Outgoing / Incoming" | 2/5 | jargon — "nobody used these words" (synthesis §7.3) |
| "This depends on X / X depends on this" | 3/5 | conflates direction with type (blocks, relates_to) |
| "This → Other / Other → This" ✓ | 4/5 | **chosen** — visual arrow, type-agnostic |
| "From this / To this" | 3/5 | ambiguous grammar |

Verify in Q29 probe; fall back to candidate 2 if "clear" <3/5.
