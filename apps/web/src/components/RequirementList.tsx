import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../lib/api';
import { getStatusStyle, getStatusLabel } from '../lib/status-colors';
import type { RequirementListItem as Requirement } from '../lib/types';
import { Tooltip } from './Tooltip';

interface RequirementListProps {
  requirements: Requirement[];
  projectId: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
  milestoneFilter: string | null;
}

export function RequirementList({
  requirements,
  projectId,
  selectedId,
  onSelect,
  milestoneFilter,
}: RequirementListProps) {
  const [quickAddTitle, setQuickAddTitle] = useState('');
  const qc = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (title: string) =>
      apiFetch<Requirement>(`/projects/${projectId}/requirements`, {
        method: 'POST',
        body: JSON.stringify({ title }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
      setQuickAddTitle('');
    },
  });

  const handleQuickAdd = () => {
    const trimmed = quickAddTitle.trim();
    if (!trimmed) return;
    createMutation.mutate(trimmed);
  };

  // Filter by milestone if selected
  const filtered =
    milestoneFilter !== null
      ? requirements.filter((r) => r.milestoneId === milestoneFilter)
      : requirements;

  // Group by milestone
  const grouped = new Map<string, { name: string; items: Requirement[] }>();
  const ungrouped: Requirement[] = [];

  for (const req of filtered) {
    if (req.milestoneId && req.milestone) {
      const existing = grouped.get(req.milestoneId);
      if (existing) {
        existing.items.push(req);
      } else {
        grouped.set(req.milestoneId, {
          name: req.milestone.name,
          items: [req],
        });
      }
    } else {
      ungrouped.push(req);
    }
  }

  return (
    <div className="flex h-full w-[280px] shrink-0 flex-col border-r border-slate-800 bg-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
        <span className="text-sm font-semibold text-slate-300">
          Requirements
        </span>
        <span className="text-xs text-slate-500">{filtered.length}</span>
      </div>

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 && (
          <div className="p-4 text-center text-sm text-slate-500">
            No requirements yet
          </div>
        )}

        {/* Grouped by milestone */}
        {Array.from(grouped.entries()).map(([msId, group]) => (
          <div key={msId}>
            <div className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {group.name}
            </div>
            {group.items.map((req) => (
              <RequirementItem
                key={req.id}
                requirement={req}
                isSelected={req.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        ))}

        {/* Ungrouped */}
        {ungrouped.length > 0 && (
          <div>
            {grouped.size > 0 && (
              <div className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Unassigned
              </div>
            )}
            {ungrouped.map((req) => (
              <RequirementItem
                key={req.id}
                requirement={req}
                isSelected={req.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick-add */}
      <div className="border-t border-slate-800 p-2">
        <input
          type="text"
          value={quickAddTitle}
          onChange={(e) => setQuickAddTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleQuickAdd();
          }}
          placeholder="Type title, press Enter"
          disabled={createMutation.isPending}
          className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none disabled:opacity-50"
        />
      </div>
    </div>
  );
}

function RequirementItem({
  requirement,
  isSelected,
  onSelect,
}: {
  requirement: Requirement;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const color = getStatusStyle(requirement.status);
  const label = getStatusLabel(requirement.status);

  return (
    <button
      onClick={() => onSelect(requirement.id)}
      className={`flex w-full items-start gap-2 px-3 py-2 text-left transition ${
        isSelected
          ? 'bg-violet-600/10 border-l-2 border-violet-500'
          : 'border-l-2 border-transparent hover:bg-slate-800/50'
      }`}
    >
      <span
        className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
        title={label}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <div
            className={`truncate text-sm ${
              isSelected ? 'font-medium text-white' : 'text-slate-300'
            }`}
          >
            {requirement.title}
          </div>
          {(requirement.isLocked || requirement.lockedAt) && (
            <Tooltip
              content={
                requirement.lockedAt
                  ? 'Individually locked'
                  : 'Locked via milestone'
              }
              side="right"
            >
              <span aria-label="locked" className="shrink-0 text-amber-400">
                🔒
              </span>
            </Tooltip>
          )}
        </div>
      </div>
    </button>
  );
}
