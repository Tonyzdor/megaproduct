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

export const LOCK_GATE_ALLOWED: RequirementStatus[] = [
  'review',
  'accepted',
  'rejected',
];

export const TERMINAL_STATUSES: RequirementStatus[] = [
  'accepted',
  'rejected',
  'archived',
];

export const LEGAL_MANUAL_TRANSITIONS: Record<RequirementStatus, RequirementStatus[]> = {
  draft: ['active', 'archived'],
  active: ['in_progress', 'review', 'rejected', 'archived'],
  in_progress: ['review', 'active', 'rejected', 'archived'],
  review: ['active', 'rejected', 'archived'],
  accepted: ['archived'],
  rejected: ['review', 'archived'],
  archived: ['draft'],
};

export function canLockRequirement(req: { status: RequirementStatus }): boolean {
  return LOCK_GATE_ALLOWED.includes(req.status);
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
  if (from === to) return true;
  return LEGAL_MANUAL_TRANSITIONS[from]?.includes(to) ?? false;
}
