import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../lib/api';
import type {
  RequirementFull,
  Milestone,
  RequirementListItem,
} from '../../lib/types';
import { ReqHeader } from './ReqHeader';
import { ReqBody } from './ReqBody';
import { ReqMeta } from './ReqMeta';
import { ReqDependencies } from './ReqDependencies';
import { ReqLockPanel } from './ReqLockPanel';
import { Button } from '../Button';
import { ConfirmDialog } from '../ConfirmDialog';
import {
  useReqPatch,
  useReqDelete,
  useReqLock,
  useReqUnlock,
} from './useReqMutation';

// Re-export for back-compat: existing consumers (ProjectDetail, GuestProjectView)
// import RequirementFull from this module. Canonical definition lives in lib/types.
export type { RequirementFull } from '../../lib/types';

interface Props {
  requirement: RequirementFull;
  projectId: string;
  requirements?: RequirementListItem[];
  onClose: () => void;
  onSelect?: (id: string) => void;
}

export function RequirementDetail({
  requirement,
  projectId,
  requirements = [],
  onClose,
  onSelect,
}: Props) {
  const patch = useReqPatch({ projectId, requirementId: requirement.id });
  const del = useReqDelete({ projectId, requirementId: requirement.id });
  const lock = useReqLock({ projectId, requirementId: requirement.id });
  const unlock = useReqUnlock({ projectId, requirementId: requirement.id });
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Dedupes with ProjectDetail's query of the same queryKey.
  const { data: milestones } = useQuery({
    queryKey: ['milestones', projectId],
    queryFn: () => apiFetch<Milestone[]>(`/projects/${projectId}/milestones`),
  });

  const isLocked = requirement.isLocked === true;

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-slate-950">
      <ReqHeader
        requirement={requirement}
        isLocked={isLocked}
        onClose={onClose}
        onSave={(p) => patch.mutate({ patch: p })}
      />
      <ReqBody
        requirement={requirement}
        isLocked={isLocked}
        onSave={(description) => patch.mutate({ patch: { description } })}
      />
      <ReqMeta
        requirement={requirement}
        isLocked={isLocked}
        milestones={milestones ?? []}
        onSave={(p) => patch.mutate({ patch: p })}
      />
      <ReqDependencies
        requirement={requirement}
        projectId={projectId}
        requirements={requirements}
        onSelect={onSelect}
      />
      <ReqLockPanel
        requirement={requirement}
        onLock={async () => { await lock.mutateAsync(); }}
        onUnlock={async () => { await unlock.mutateAsync(); }}
      />
      <div className="mt-auto border-t border-slate-800 p-4">
        <Button
          variant="danger"
          onClick={() => setConfirmDelete(true)}
          disabled={isLocked}
        >
          Delete requirement
        </Button>
      </div>
      <ConfirmDialog
        open={confirmDelete}
        title="Delete requirement?"
        message={`"${requirement.title}" will be permanently removed along with its version history.`}
        confirmLabel="Delete"
        onConfirm={() => {
          del.mutate();
          setConfirmDelete(false);
          onClose();
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}
