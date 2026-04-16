import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../lib/api';
import {
  STATUS_COLORS,
  STATUS_LABELS,
  PRIORITY_COLORS,
  PRIORITY_LABELS,
} from '../lib/status-colors';

// The actual status values the API accepts for PATCH
const EDITABLE_STATUSES = ['draft', 'active', 'completed', 'archived'] as const;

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
}

interface RequirementFull {
  id: string;
  title: string;
  description: string | null;
  type: string;
  status: string;
  priority: string;
  tags: string[];
  milestoneId: string | null;
  milestone: MilestoneRef | null;
  edgesFrom: Edge[];
  edgesTo: Edge[];
  versions: Version[];
  createdAt: string;
  updatedAt: string;
}

interface RequirementDetailProps {
  requirementId: string | null;
  projectId: string;
}

export function RequirementDetail({
  requirementId,
  projectId,
}: RequirementDetailProps) {
  if (!requirementId) {
    return (
      <div className="flex flex-1 items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="mb-2 text-lg text-slate-500">No requirement selected</div>
          <div className="text-sm text-slate-600">
            Select a requirement from the list or create a new one
          </div>
        </div>
      </div>
    );
  }

  return (
    <RequirementDetailInner
      requirementId={requirementId}
      projectId={projectId}
    />
  );
}

function RequirementDetailInner({
  requirementId,
  projectId,
}: {
  requirementId: string;
  projectId: string;
}) {
  const qc = useQueryClient();

  const { data: requirement, isLoading } = useQuery({
    queryKey: ['requirement', projectId, requirementId],
    queryFn: () =>
      apiFetch<RequirementFull>(
        `/projects/${projectId}/requirements/${requirementId}`,
      ),
  });

  const updateMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      apiFetch(`/projects/${projectId}/requirements/${requirementId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ['requirement', projectId, requirementId],
      });
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
    },
  });

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center bg-slate-950">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  if (!requirement) {
    return (
      <div className="flex flex-1 items-center justify-center bg-slate-950">
        <div className="text-slate-500">Requirement not found</div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-slate-950 p-6">
      {/* Title */}
      <EditableTitle
        value={requirement.title}
        onSave={(title) => updateMutation.mutate({ title })}
      />

      {/* Status + Priority + Type badges */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusBadge
          status={requirement.status}
          onChangeStatus={(status) => updateMutation.mutate({ status })}
        />
        <PriorityBadge
          priority={requirement.priority}
          onChangePriority={(priority) => updateMutation.mutate({ priority })}
        />
        <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
          {requirement.type.replace('_', ' ')}
        </span>
        {requirement.milestone && (
          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-violet-300">
            {requirement.milestone.name}
          </span>
        )}
      </div>

      {/* Description */}
      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-400">Description</h3>
        <EditableDescription
          value={requirement.description ?? ''}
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
        {requirement.edgesFrom.length === 0 &&
        requirement.edgesTo.length === 0 ? (
          <div className="text-sm text-slate-600">No dependencies</div>
        ) : (
          <div className="space-y-1">
            {requirement.edgesFrom.map((edge) => (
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
            {requirement.edgesTo.map((edge) => (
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
        {requirement.versions.length === 0 ? (
          <div className="text-sm text-slate-600">No history</div>
        ) : (
          <div className="space-y-1">
            {requirement.versions.slice(0, 3).map((v) => (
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
  onSave,
}: {
  value: string;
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
  onSave,
}: {
  value: string;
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
  onChangeStatus,
}: {
  status: string;
  onChangeStatus: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const color = STATUS_COLORS[status] ?? '#64748B';
  const label = STATUS_LABELS[status] ?? status;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium hover:bg-slate-800"
        style={{ color }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        {label}
      </button>
      {open && (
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
                  backgroundColor: STATUS_COLORS[s] ?? '#64748B',
                }}
              />
              {STATUS_LABELS[s] ?? s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PriorityBadge({
  priority,
  onChangePriority,
}: {
  priority: string;
  onChangePriority: (p: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const color = PRIORITY_COLORS[priority] ?? '#64748B';
  const label = PRIORITY_LABELS[priority] ?? priority;

  const priorities = ['must', 'should', 'could', 'wont'] as const;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-md px-2 py-0.5 text-xs font-medium hover:bg-slate-800"
        style={{ color }}
      >
        {label}
      </button>
      {open && (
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
