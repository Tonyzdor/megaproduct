import { z } from 'zod';

export const REQUIREMENT_STATUSES = [
  'draft',
  'active',
  'in_progress',
  'review',
  'accepted',
  'rejected',
  'archived',
] as const;

export type RequirementStatus = (typeof REQUIREMENT_STATUSES)[number];

export const RequirementStatusSchema = z.enum(REQUIREMENT_STATUSES);

export const LOCK_GATE_ALLOWED = ['review', 'accepted', 'rejected'] as const satisfies readonly RequirementStatus[];

export const TERMINAL_STATUSES = ['accepted', 'rejected', 'archived'] as const satisfies readonly RequirementStatus[];

export const LEGAL_MANUAL_TRANSITIONS: Readonly<Record<RequirementStatus, readonly RequirementStatus[]>> = {
  draft: ['active', 'archived'],
  active: ['in_progress', 'review', 'rejected', 'archived'],
  in_progress: ['review', 'active', 'rejected', 'archived'],
  review: ['active', 'rejected', 'archived'],
  accepted: ['archived'],
  rejected: ['review', 'archived'],
  archived: ['draft'],
};

export function canLockRequirement(req: { status: RequirementStatus }): boolean {
  return (LOCK_GATE_ALLOWED as readonly RequirementStatus[]).includes(req.status);
}

export function transitionOnLock(status: RequirementStatus): RequirementStatus {
  return status === 'review' ? 'accepted' : status;
}

export function transitionOnUnlock(status: RequirementStatus): RequirementStatus {
  return status === 'accepted' ? 'review' : status;
}

export function isValidTransition(
  from: RequirementStatus,
  to: RequirementStatus,
): boolean {
  // Idempotent PATCH: a no-op status change is always valid (standard HTTP semantics).
  if (from === to) return true;
  return LEGAL_MANUAL_TRANSITIONS[from]?.includes(to) ?? false;
}
