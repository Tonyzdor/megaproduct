import type { Requirement, Milestone } from '@prisma/client';
import type { RequirementStatus } from '@megaproduct/shared';
import {
  LEGAL_MANUAL_TRANSITIONS,
  isValidTransition as sharedIsValidTransition,
} from '@megaproduct/shared';

export type ReqWithMilestone = Requirement & {
  milestone?: Pick<Milestone, 'id' | 'name' | 'locked'> | null;
};

export function computeIsLocked(req: ReqWithMilestone): boolean {
  return req.lockedAt != null || req.milestone?.locked === true;
}

export class RequirementLockedError extends Error {
  code = 'requirement_locked' as const;
  constructor(
    public reason: 'milestone' | 'individual',
    public milestoneId?: string,
    public milestoneName?: string,
  ) {
    super(`Requirement is locked (${reason})`);
    this.name = 'RequirementLockedError';
  }
}

export class NotLockableStatusError extends Error {
  code = 'not_lockable_status' as const;
  constructor(public status: string) {
    super(`Status ${status} is not lockable`);
    this.name = 'NotLockableStatusError';
  }
}

export class MilestoneLockedError extends Error {
  code = 'milestone_locked' as const;
  constructor(public milestoneId: string) {
    super(`Milestone ${milestoneId} is locked`);
    this.name = 'MilestoneLockedError';
  }
}

export class InvalidTransitionError extends Error {
  code = 'invalid_status_transition' as const;
  constructor(
    public from: RequirementStatus,
    public to: RequirementStatus,
    public allowed: RequirementStatus[],
  ) {
    super(`Cannot transition ${from} → ${to}`);
    this.name = 'InvalidTransitionError';
  }
}

export function assertValidTransition(
  from: RequirementStatus,
  to: RequirementStatus,
): void {
  if (!sharedIsValidTransition(from, to)) {
    throw new InvalidTransitionError(from, to, [
      ...(LEGAL_MANUAL_TRANSITIONS[from] ?? []),
    ]);
  }
}

export function assertNotLocked(
  req: ReqWithMilestone,
  opts?: {
    allowArchiveOnly?: boolean;
    body?: Record<string, unknown>;
  },
): void {
  const locked = computeIsLocked(req);
  if (!locked) return;

  // Allow PATCH with body === {status: 'archived'} exactly (one field)
  if (
    opts?.allowArchiveOnly &&
    opts.body &&
    Object.keys(opts.body).length === 1 &&
    opts.body.status === 'archived'
  ) {
    return;
  }

  const reason = req.lockedAt ? 'individual' : 'milestone';
  throw new RequirementLockedError(reason, req.milestone?.id, req.milestone?.name);
}
