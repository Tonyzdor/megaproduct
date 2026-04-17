import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  apiFetch,
  lockRequirement,
  unlockRequirement,
} from '../../lib/api';
import type { RequirementFull } from '../../lib/types';

interface MutationInput {
  projectId: string;
  requirementId: string;
}

interface PatchInput {
  patch: Partial<
    Pick<
      RequirementFull,
      'title' | 'description' | 'status' | 'priority' | 'milestoneId' | 'tags' | 'type'
    >
  >;
  changeReason?: string;
}

function invalidate(qc: ReturnType<typeof useQueryClient>, projectId: string, requirementId: string) {
  qc.invalidateQueries({ queryKey: ['requirements', projectId] });
  qc.invalidateQueries({ queryKey: ['requirement', projectId, requirementId] });
}

export function useReqPatch({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: PatchInput) =>
      apiFetch<RequirementFull>(`/projects/${projectId}/requirements/${requirementId}`, {
        method: 'PATCH',
        body: JSON.stringify({ ...vars.patch, changeReason: vars.changeReason }),
      }),
    onSuccess: () => invalidate(qc, projectId, requirementId),
  });
}

export function useReqDelete({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<void>(`/projects/${projectId}/requirements/${requirementId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requirements', projectId] });
    },
  });
}

// Use lockRequirement/unlockRequirement (not apiFetch) so the structured
// error body (error code + details) survives to onError. apiFetch throws
// a plain Error and loses the shape needed by formatLockError.
export function useReqLock({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => lockRequirement(projectId, requirementId),
    onSuccess: () => invalidate(qc, projectId, requirementId),
  });
}

export function useReqUnlock({ projectId, requirementId }: MutationInput) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => unlockRequirement(projectId, requirementId),
    onSuccess: () => invalidate(qc, projectId, requirementId),
  });
}
