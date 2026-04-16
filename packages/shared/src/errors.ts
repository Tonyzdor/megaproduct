import { z } from 'zod';

export const ApiErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
  details: z.record(z.unknown()).optional(),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;

export const API_ERROR_CODES = {
  REQUIREMENT_LOCKED: 'requirement_locked',
  MILESTONE_UNREADY: 'milestone_has_unready_requirements',
  HARD_CAP_EXCEEDED: 'hard_cap_exceeded',
  INVALID_STATUS_TRANSITION: 'invalid_status_transition',
  NOT_LOCKABLE_STATUS: 'not_lockable_status',
  CANNOT_LOWER_CAP: 'cannot_lower_cap_below_accepted',
  MILESTONE_LOCKED: 'milestone_locked',
} as const;
