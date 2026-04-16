import type { FastifyReply } from 'fastify';
import {
  RequirementLockedError,
  MilestoneLockedError,
  NotLockableStatusError,
  InvalidTransitionError,
} from '../lib/requirement.js';

export function respondWithLockError(
  reply: FastifyReply,
  err: unknown,
): boolean {
  if (err instanceof MilestoneLockedError) {
    reply.status(409).send({
      error: 'milestone_locked',
      message: 'Cannot delete a locked milestone. Unlock it first.',
      details: { milestoneId: err.milestoneId },
    });
    return true;
  }
  if (err instanceof RequirementLockedError) {
    reply.status(409).send({
      error: 'requirement_locked',
      message:
        err.reason === 'milestone'
          ? `Requirement is in locked milestone${err.milestoneName ? ` "${err.milestoneName}"` : ''}. Unlock milestone first or archive.`
          : 'Requirement is individually locked. Unlock first or archive.',
      details: {
        reason: err.reason,
        milestoneId: err.milestoneId,
        milestoneName: err.milestoneName,
        unlockHint:
          err.reason === 'milestone'
            ? `POST /api/projects/:pid/milestones/${err.milestoneId}/unlock`
            : 'POST /api/projects/:pid/requirements/:rid/unlock',
      },
    });
    return true;
  }
  if (err instanceof NotLockableStatusError) {
    reply.status(409).send({
      error: 'not_lockable_status',
      message: `Status "${err.status}" is not lockable. Must be review, accepted, or rejected.`,
      details: { status: err.status, allowed: ['review', 'accepted', 'rejected'] },
    });
    return true;
  }
  if (err instanceof InvalidTransitionError) {
    reply.status(400).send({
      error: 'invalid_status_transition',
      message: `Cannot transition ${err.from} → ${err.to}.`,
      details: { from: err.from, to: err.to, allowed: err.allowed },
    });
    return true;
  }
  return false;
}
