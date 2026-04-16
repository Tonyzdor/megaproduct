import { describe, it, expect } from 'vitest';
import { ApiErrorSchema, API_ERROR_CODES } from '../src/errors.js';

describe('ApiErrorSchema', () => {
  it('accepts minimal shape with error and message', () => {
    const parsed = ApiErrorSchema.parse({
      error: 'requirement_locked',
      message: 'Cannot edit locked requirement',
    });
    expect(parsed.error).toBe('requirement_locked');
    expect(parsed.message).toBe('Cannot edit locked requirement');
    expect(parsed.details).toBeUndefined();
  });

  it('accepts optional details', () => {
    const parsed = ApiErrorSchema.parse({
      error: 'hard_cap_exceeded',
      message: 'Would exceed cap',
      details: { cap: 10, current: 11 },
    });
    expect(parsed.details).toEqual({ cap: 10, current: 11 });
  });

  it('rejects missing error', () => {
    expect(() => ApiErrorSchema.parse({ message: 'x' })).toThrow();
  });

  it('rejects missing message', () => {
    expect(() => ApiErrorSchema.parse({ error: 'x' })).toThrow();
  });
});

describe('API_ERROR_CODES', () => {
  it('has expected string literals', () => {
    expect(API_ERROR_CODES.REQUIREMENT_LOCKED).toBe('requirement_locked');
    expect(API_ERROR_CODES.MILESTONE_UNREADY).toBe('milestone_has_unready_requirements');
    expect(API_ERROR_CODES.HARD_CAP_EXCEEDED).toBe('hard_cap_exceeded');
    expect(API_ERROR_CODES.INVALID_STATUS_TRANSITION).toBe('invalid_status_transition');
    expect(API_ERROR_CODES.NOT_LOCKABLE_STATUS).toBe('not_lockable_status');
    expect(API_ERROR_CODES.CANNOT_LOWER_CAP).toBe('cannot_lower_cap_below_accepted');
    expect(API_ERROR_CODES.MILESTONE_LOCKED).toBe('milestone_locked');
  });
});
