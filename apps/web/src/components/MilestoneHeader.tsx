import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../lib/api';

interface Milestone {
  id: string;
  name: string;
  hardCap: number;
  locked: boolean;
  lockedAt: string | null;
  targetDate: string | null;
  _count: { requirements: number };
}

interface MilestoneHeaderProps {
  milestones: Milestone[];
  projectId: string;
  selectedMilestoneId: string | null;
  onSelectMilestone: (id: string | null) => void;
}

export function MilestoneHeader({
  milestones,
  projectId,
  selectedMilestoneId,
  onSelectMilestone,
}: MilestoneHeaderProps) {
  const qc = useQueryClient();

  const lockMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'lock' | 'unlock' }) =>
      apiFetch(`/projects/${projectId}/milestones/${id}/${action}`, {
        method: 'POST',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['milestones', projectId] });
    },
  });

  if (milestones.length === 0) {
    return (
      <div className="flex items-center border-b border-slate-800 bg-slate-900/50 px-4 py-2">
        <span className="text-sm text-slate-500">No milestones yet</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-800 bg-slate-900/50 px-4 py-2">
      <button
        onClick={() => onSelectMilestone(null)}
        className={`shrink-0 rounded-md px-3 py-1 text-sm font-medium transition ${
          selectedMilestoneId === null
            ? 'bg-violet-600/20 text-violet-300'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        All
      </button>
      {milestones.map((m) => (
        <div key={m.id} className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => onSelectMilestone(m.id)}
            className={`flex items-center gap-2 rounded-md px-3 py-1 text-sm font-medium transition ${
              selectedMilestoneId === m.id
                ? 'bg-violet-600/20 text-violet-300'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>{m.name}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-900/40 px-2 py-0.5 text-xs text-violet-300">
              {m.locked ? '\uD83D\uDD12' : '\uD83D\uDD13'} {m._count.requirements} of{' '}
              {m.hardCap} max
            </span>
          </button>
          <button
            onClick={() =>
              lockMutation.mutate({
                id: m.id,
                action: m.locked ? 'unlock' : 'lock',
              })
            }
            className="rounded px-1.5 py-0.5 text-xs text-slate-500 hover:bg-slate-700 hover:text-white"
            title={m.locked ? 'Unlock milestone' : 'Lock milestone'}
          >
            {m.locked ? 'Unlock' : 'Lock'}
          </button>
        </div>
      ))}
    </div>
  );
}
