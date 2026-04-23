import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { lockMilestone, unlockMilestone } from '../lib/api';
import { isFlagEnabled } from '../lib/feature-flags';
import type { Milestone } from '../lib/types';
import { Button } from './Button';
import { Drawer } from './Drawer';
import { ErrorBanner } from './ErrorBanner';
import { KebabMenu } from './KebabMenu';
import { MilestoneCreateForm } from './MilestoneCreateForm';

interface MilestoneHeaderProps {
  milestones: Milestone[];
  projectId: string;
  selectedMilestoneId: string | null;
  onSelectMilestone: (id: string | null) => void;
}

interface LockErrorBody {
  error?: string;
  message?: string;
  details?: {
    unreadyIds?: string[];
    wouldBe?: number;
    cap?: number;
  };
}

export function MilestoneHeader({
  milestones,
  projectId,
  selectedMilestoneId,
  onSelectMilestone,
}: MilestoneHeaderProps) {
  const qc = useQueryClient();
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const createEnabled = isFlagEnabled('ff_milestone_create_ui');

  const createDrawer = createEnabled ? (
    <Drawer
      open={createOpen}
      onClose={() => setCreateOpen(false)}
      title="New milestone"
      width="sm"
    >
      <MilestoneCreateForm
        projectId={projectId}
        onSuccess={(id) => {
          setCreateOpen(false);
          onSelectMilestone(id);
        }}
        onCancel={() => setCreateOpen(false)}
      />
    </Drawer>
  ) : null;

  const lockMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'lock' | 'unlock' }) =>
      action === 'lock'
        ? lockMilestone(projectId, id)
        : unlockMilestone(projectId, id),
    onSuccess: () => {
      setErrorBanner(null);
      qc.invalidateQueries({ queryKey: ['milestones', projectId] });
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
    },
    onError: (err: LockErrorBody | Error) => {
      const body = err as LockErrorBody;
      const msg = body.message ?? 'Lock failed';
      const detail = body.details;
      let full = msg;
      if (
        body.error === 'milestone_has_unready_requirements' &&
        detail?.unreadyIds
      ) {
        full += `\nMove ${detail.unreadyIds.length} requirement(s) to review/accepted/rejected first.`;
      }
      if (body.error === 'hard_cap_exceeded') {
        full += `\nWould be ${detail?.wouldBe} accepted, cap is ${detail?.cap}.`;
      }
      setErrorBanner(full);
    },
  });

  if (milestones.length === 0) {
    return (
      <>
        <div className="flex items-center justify-center gap-3 border-b border-slate-800 bg-slate-900/50 px-4 py-2">
          <span className="text-sm text-slate-500">No milestones yet</span>
          {createEnabled && (
            <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
              + Add milestone
            </Button>
          )}
        </div>
        {createDrawer}
      </>
    );
  }

  return (
    <div className="border-b border-slate-800 bg-slate-900/50">
      {errorBanner && (
        <div className="px-4 pt-2">
          <ErrorBanner
            kind="error"
            message={<pre className="whitespace-pre-wrap font-sans">{errorBanner}</pre>}
            onDismiss={() => setErrorBanner(null)}
          />
        </div>
      )}
      <div className="flex items-center gap-2 overflow-x-auto px-4 py-2">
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
                {m.locked ? '\uD83D\uDD12' : '\uD83D\uDD13'}{' '}
                {m._count?.requirements ?? 0} of {m.hardCap} max
              </span>
            </button>
            <KebabMenu
              label={`Milestone ${m.name} actions`}
              items={[
                {
                  id: 'lock',
                  label: m.locked ? 'Unlock milestone' : 'Lock milestone',
                  disabled: lockMutation.isPending,
                  onClick: () =>
                    lockMutation.mutate({
                      id: m.id,
                      action: m.locked ? 'unlock' : 'lock',
                    }),
                },
              ]}
            />
          </div>
        ))}
        {createEnabled && (
          <button
            onClick={() => setCreateOpen(true)}
            aria-label="Add milestone"
            className="shrink-0 rounded-md px-2 py-1 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            + Add
          </button>
        )}
      </div>
      {createDrawer}
    </div>
  );
}
