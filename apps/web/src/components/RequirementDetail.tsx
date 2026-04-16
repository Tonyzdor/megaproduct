import { useState, useEffect, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  LOCK_GATE_ALLOWED,
  REQUIREMENT_STATUSES,
  type RequirementStatus,
} from '@megaproduct/shared';
import {
  apiFetch,
  lockRequirement,
  unlockRequirement,
} from '../lib/api';
import {
  getStatusStyle,
  getStatusLabel,
  PRIORITY_COLORS,
  PRIORITY_LABELS,
} from '../lib/status-colors';

// Editable statuses shown in the dropdown. 'accepted' is only reachable via
// the Lock action; hide it from the manual menu.
const EDITABLE_STATUSES = REQUIREMENT_STATUSES.filter(
  (s) => s !== 'accepted',
) as readonly RequirementStatus[];

// Turn a structured API error body (as thrown by parseLockResponse) into a
// user-facing message. Mirrors the pattern in MilestoneHeader.tsx so each
// known error code surfaces its useful details.
function formatLockError(err: unknown, fallback: string): string {
  if (!err || typeof err !== 'object') return fallback;
  const body = err as {
    error?: string;
    message?: string;
    details?: Record<string, unknown>;
  };
  const msg = body.message ?? fallback;
  if (
    body.error === 'not_lockable_status' &&
    typeof body.details?.status === 'string'
  ) {
    return `${msg} (status: ${body.details.status})`;
  }
  if (
    body.error === 'requirement_locked' &&
    typeof body.details?.unlockHint === 'string'
  ) {
    return `${msg}\n${body.details.unlockHint}`;
  }
  if (body.error === 'invalid_status_transition') {
    const allowed = Array.isArray(body.details?.allowed)
      ? (body.details.allowed as string[]).join(', ')
      : '';
    return allowed ? `${msg}\nAllowed: ${allowed}` : msg;
  }
  return msg;
}

interface EdgeRef {
  id: string;
  title: string;
}

interface Edge {
  id: string;
  type: string;
  toReq?: EdgeRef;
  fromReq?: EdgeRef;
}

interface Version {
  id: string;
  versionNumber: number;
  changedBy: string;
  changeReason: string | null;
  createdAt: string;
}

interface MilestoneRef {
  id: string;
  name: string;
  locked?: boolean;
}

export interface RequirementFull {
  id: string;
  title: string;
  description: string | null;
  type: string;
  status: string;
  priority: string;
  tags: string[];
  milestoneId: string | null;
  milestone: MilestoneRef | null;
  edgesFrom?: Edge[];
  edgesTo?: Edge[];
  versions?: Version[];
  createdAt: string;
  updatedAt: string;
  lockedAt: string | null;
  isLocked: boolean;
}

interface RequirementDetailProps {
  requirement: RequirementFull;
  projectId: string;
  onClose: () => void;
}

export function RequirementDetail({
  requirement,
  projectId,
  onClose,
}: RequirementDetailProps) {
  const qc = useQueryClient();
  const [lockError, setLockError] = useState<string | null>(null);

  const invalidate = () => {
    qc.invalidateQueries({
      queryKey: ['requirement', projectId, requirement.id],
    });
    qc.invalidateQueries({ queryKey: ['requirements', projectId] });
  };

  const updateMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      apiFetch(`/projects/${projectId}/requirements/${requirement.id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    onSuccess: invalidate,
  });

  const lockMutation = useMutation({
    mutationFn: () => lockRequirement(projectId, requirement.id),
    onSuccess: () => {
      setLockError(null);
      invalidate();
    },
    onError: (err) => setLockError(formatLockError(err, 'Lock failed')),
  });

  const unlockMutation = useMutation({
    mutationFn: () => unlockRequirement(projectId, requirement.id),
    onSuccess: () => {
      setLockError(null);
      invalidate();
    },
    onError: (err) => setLockError(formatLockError(err, 'Unlock failed')),
  });

  const canLock = (LOCK_GATE_ALLOWED as readonly string[]).includes(
    requirement.status,
  );
  const locked = requirement.isLocked;
  const isIndividuallyLocked =
    requirement.lockedAt != null && !requirement.milestone?.locked;

  const edgesFrom = requirement.edgesFrom ?? [];
  const edgesTo = requirement.edgesTo ?? [];
  const versions = requirement.versions ?? [];

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-slate-950 p-6">
      {/* Error banner */}
      {lockError && (
        <div
          role="alert"
          className="mb-2 whitespace-pre-wrap rounded border border-red-200 bg-red-50 p-2 text-red-800"
        >
          {lockError}
        </div>
      )}

      {/* Action buttons */}
      <div className="mb-3 flex gap-2">
        {!locked && (
          <button
            onClick={() => lockMutation.mutate()}
            disabled={!canLock || lockMutation.isPending}
            title={
              canLock ? 'Lock scope — prevents edits' : 'Move to review first'
            }
            className="rounded bg-green-600 px-3 py-1 text-white disabled:opacity-40"
          >
            {'\uD83D\uDD12'} Lock
          </button>
        )}
        {locked && isIndividuallyLocked && (
          <button
            onClick={() => unlockMutation.mutate()}
            disabled={unlockMutation.isPending}
            className="rounded bg-amber-600 px-3 py-1 text-white disabled:opacity-40"
          >
            {'\uD83D\uDD13'} Unlock
          </button>
        )}
        {locked && (
          <button
            onClick={() => updateMutation.mutate({ status: 'archived' })}
            disabled={updateMutation.isPending}
            className="rounded bg-red-600 px-3 py-1 text-white disabled:opacity-40"
          >
            Archive
          </button>
        )}
        <button
          onClick={onClose}
          className="ml-auto rounded px-2 py-1 text-xs text-slate-500 hover:bg-slate-800 hover:text-white"
          title="Close detail"
        >
          Close
        </button>
      </div>

      {/* Title */}
      <EditableTitle
        value={requirement.title}
        disabled={locked}
        onSave={(title) => updateMutation.mutate({ title })}
      />

      {/* Status + Priority + Type badges */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusBadge
          status={requirement.status}
          disabled={locked}
          onChangeStatus={(status) => updateMutation.mutate({ status })}
        />
        <PriorityBadge
          priority={requirement.priority}
          disabled={locked}
          onChangePriority={(priority) => updateMutation.mutate({ priority })}
        />
        <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
          {requirement.type.replace('_', ' ')}
        </span>
        {requirement.milestone && (
          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-violet-300">
            {requirement.milestone.name}
            {requirement.milestone.locked ? ' 🔒' : ''}
          </span>
        )}
      </div>

      {/* Description */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-400">Description</h3>
        <EditableDescription
          value={requirement.description ?? ''}
          disabled={locked}
          onSave={(description) => updateMutation.mutate({ description })}
        />
      </div>

      {/* Tags */}
      {requirement.tags.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-2 text-sm font-semibold text-slate-400">Tags</h3>
          <div className="flex flex-wrap gap-1">
            {requirement.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Acceptance Criteria placeholder */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-400">
          Acceptance Criteria
        </h3>
        <div className="rounded-lg border border-dashed border-slate-700 p-4 text-center text-sm text-slate-500">
          Add acceptance criteria
        </div>
      </div>

      {/* Dependencies */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-400">Dependencies</h3>
        {edgesFrom.length === 0 && edgesTo.length === 0 ? (
          <div className="text-sm text-slate-600">No dependencies</div>
        ) : (
          <div className="space-y-1">
            {edgesFrom.map((edge) => (
              <div
                key={edge.id}
                className="flex items-center gap-2 rounded-md bg-slate-900 px-3 py-1.5 text-sm"
              >
                <span className="text-slate-500">{edge.type.replace('_', ' ')}</span>
                <span className="text-slate-300">
                  {edge.toReq?.title ?? 'Unknown'}
                </span>
              </div>
            ))}
            {edgesTo.map((edge) => (
              <div
                key={edge.id}
                className="flex items-center gap-2 rounded-md bg-slate-900 px-3 py-1.5 text-sm"
              >
                <span className="text-slate-500">
                  {edge.type.replace('_', ' ')} (from)
                </span>
                <span className="text-slate-300">
                  {edge.fromReq?.title ?? 'Unknown'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Version History */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-400">History</h3>
        {versions.length === 0 ? (
          <div className="text-sm text-slate-600">No history</div>
        ) : (
          <div className="space-y-1">
            {versions.slice(0, 3).map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between rounded-md bg-slate-900 px-3 py-1.5 text-sm"
              >
                <span className="text-slate-400">v{v.versionNumber}</span>
                <span className="text-xs text-slate-500">
                  {v.changeReason ?? v.changedBy} &middot;{' '}
                  {new Date(v.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-600">
        Created {new Date(requirement.createdAt).toLocaleDateString()} &middot;
        Updated {new Date(requirement.updatedAt).toLocaleDateString()}
      </div>
    </div>
  );
}

/* ---- Inline editable components ---- */

function EditableTitle({
  value,
  disabled,
  onSave,
}: {
  value: string;
  disabled: boolean;
  onSave: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = useCallback(() => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) {
      onSave(trimmed);
    }
    setEditing(false);
  }, [draft, value, onSave]);

  // When locked, render a disabled input (never enters editing mode) so that
  // assistive tech + `getByDisplayValue` work and the control is visibly
  // inert.
  if (disabled) {
    return (
      <input
        value={value}
        readOnly
        disabled
        aria-label="Requirement title (locked)"
        className="w-full cursor-not-allowed rounded bg-slate-900 px-2 py-1 text-xl font-bold text-slate-400"
      />
    );
  }

  if (editing) {
    return (
      <input
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') {
            setDraft(value);
            setEditing(false);
          }
        }}
        className="w-full rounded border border-violet-500 bg-slate-900 px-2 py-1 text-xl font-bold text-white focus:outline-none"
      />
    );
  }

  return (
    <h2
      onClick={() => setEditing(true)}
      className="cursor-pointer rounded px-2 py-1 text-xl font-bold text-white hover:bg-slate-900"
      title="Click to edit"
    >
      {value}
    </h2>
  );
}

function EditableDescription({
  value,
  disabled,
  onSave,
}: {
  value: string;
  disabled: boolean;
  onSave: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = useCallback(() => {
    if (draft !== value) {
      onSave(draft);
    }
    setEditing(false);
  }, [draft, value, onSave]);

  if (disabled) {
    return (
      <textarea
        value={value}
        readOnly
        disabled
        rows={4}
        aria-label="Requirement description (locked)"
        className="w-full cursor-not-allowed rounded bg-slate-900 px-3 py-2 text-sm text-slate-400"
      />
    );
  }

  if (editing) {
    return (
      <textarea
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        rows={4}
        className="w-full rounded border border-violet-500 bg-slate-900 px-3 py-2 text-sm text-slate-300 focus:outline-none"
        placeholder="Add a description..."
      />
    );
  }

  return (
    <div
      onClick={() => setEditing(true)}
      className="min-h-[60px] cursor-pointer rounded bg-slate-900 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
      title="Click to edit"
    >
      {value || (
        <span className="text-slate-600">Click to add a description...</span>
      )}
    </div>
  );
}

/* ---- Badge components ---- */

function StatusBadge({
  status,
  disabled,
  onChangeStatus,
}: {
  status: string;
  disabled: boolean;
  onChangeStatus: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const color = getStatusStyle(status);
  const label = getStatusLabel(status);

  return (
    <div className="relative">
      <button
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
        className="flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium hover:bg-slate-800 disabled:opacity-60"
        style={{ color }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        {label}
      </button>
      {open && !disabled && (
        <div className="absolute left-0 top-full z-10 mt-1 rounded-lg border border-slate-700 bg-slate-800 py-1 shadow-xl">
          {EDITABLE_STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => {
                onChangeStatus(s);
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-slate-300 hover:bg-slate-700"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: getStatusStyle(s),
                }}
              />
              {getStatusLabel(s)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PriorityBadge({
  priority,
  disabled,
  onChangePriority,
}: {
  priority: string;
  disabled: boolean;
  onChangePriority: (p: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const color = PRIORITY_COLORS[priority] ?? '#64748B';
  const label = PRIORITY_LABELS[priority] ?? priority;

  const priorities = ['must', 'should', 'could', 'wont'] as const;

  return (
    <div className="relative">
      <button
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
        className="rounded-md px-2 py-0.5 text-xs font-medium hover:bg-slate-800 disabled:opacity-60"
        style={{ color }}
      >
        {label}
      </button>
      {open && !disabled && (
        <div className="absolute left-0 top-full z-10 mt-1 rounded-lg border border-slate-700 bg-slate-800 py-1 shadow-xl">
          {priorities.map((p) => (
            <button
              key={p}
              onClick={() => {
                onChangePriority(p);
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs hover:bg-slate-700"
              style={{ color: PRIORITY_COLORS[p] ?? '#64748B' }}
            >
              {PRIORITY_LABELS[p] ?? p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
