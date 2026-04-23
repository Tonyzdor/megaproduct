import { useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EDGE_CONFIG } from '@megaproduct/shared';
import { createEdge } from '../../lib/api';
import type {
  EdgeType,
  RequirementFull,
  RequirementListItem,
} from '../../lib/types';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';
import { StatusBadge } from '../StatusBadge';

interface Props {
  projectId: string;
  currentReq: RequirementFull;
  requirements: RequirementListItem[];
  onSuccess: () => void;
  onCancel: () => void;
}

type Direction = 'outgoing' | 'incoming';

interface ServerError {
  error?: string;
  message?: string;
}

const EDGE_TYPES = Object.keys(EDGE_CONFIG) as EdgeType[];

export function EdgeCreateForm({
  projectId,
  currentReq,
  requirements,
  onSuccess,
  onCancel,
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
    onError: (err: ServerError | Error) => {
      const e = err as ServerError;
      if (
        e.error === 'Circular dependency detected' ||
        e.message?.includes('Circular')
      ) {
        setError(
          'This would create a circular dependency. Pick a different requirement, or use "relates to".',
        );
      } else if (e.error === 'requirement_locked') {
        setError('This requirement is locked. Unlock it to add dependencies.');
      } else {
        setError(e.message ?? e.error ?? 'Could not create dependency');
      }
    },
  });

  const canSubmit = targetId !== null && !mutation.isPending;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) {
          setError(null);
          mutation.mutate();
        }
      }}
      className="flex flex-col gap-4 p-4"
    >
      {error && (
        <ErrorBanner kind="error" message={error} onDismiss={() => setError(null)} />
      )}

      <div
        role="radiogroup"
        aria-label="Dependency direction"
        className="flex rounded border border-slate-700 bg-slate-800"
      >
        <button
          type="button"
          role="radio"
          aria-checked={direction === 'outgoing'}
          onClick={() => setDirection('outgoing')}
          className={`flex-1 px-3 py-2 text-sm ${
            direction === 'outgoing'
              ? 'bg-violet-600/30 text-white'
              : 'text-slate-400'
          }`}
        >
          This → Other
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={direction === 'incoming'}
          onClick={() => setDirection('incoming')}
          className={`flex-1 px-3 py-2 text-sm ${
            direction === 'incoming'
              ? 'bg-violet-600/30 text-white'
              : 'text-slate-400'
          }`}
        >
          Other → This
        </button>
      </div>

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
            <button
              type="button"
              onClick={() => setTargetId(null)}
              aria-label="Clear target"
              className="text-slate-400 hover:text-white"
            >
              ×
            </button>
          </div>
        ) : (
          <>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search requirements\u2026"
              className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
            />
            {candidates.length > 0 && (
              <ul className="max-h-40 overflow-y-auto rounded border border-slate-700 bg-slate-800">
                {candidates.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setTargetId(r.id);
                        setQuery('');
                      }}
                      className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-slate-700"
                    >
                      <StatusBadge status={r.status} />
                      <span className="truncate text-slate-200">{r.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {candidates.length === 0 && query.trim() !== '' && (
              <span className="text-xs text-slate-500">No matches.</span>
            )}
          </>
        )}
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Type
        </span>
        <select
          value={edgeType}
          onChange={(e) => setEdgeType(e.target.value as EdgeType)}
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        >
          {EDGE_TYPES.map((key) => (
            <option key={key} value={key}>
              {EDGE_CONFIG[key].label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Description
        </span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={2000}
          placeholder="Optional — why this dependency exists"
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        />
      </label>

      <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={!canSubmit}>
          {mutation.isPending ? 'Creating\u2026' : 'Create dependency'}
        </Button>
      </div>
    </form>
  );
}
