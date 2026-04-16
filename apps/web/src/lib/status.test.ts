import { describe, it, expect } from 'vitest';
import { STATUS_COLORS, STATUS_LABELS } from './status-colors.js';
import { REQUIREMENT_STATUSES } from '@megaproduct/shared';

describe('status-colors frontend sync', () => {
  it('has exactly canonical 7 status labels', () => {
    expect(Object.keys(STATUS_LABELS).sort()).toEqual([...REQUIREMENT_STATUSES].sort());
  });

  it('has exactly canonical 7 status colors', () => {
    expect(Object.keys(STATUS_COLORS).sort()).toEqual([...REQUIREMENT_STATUSES].sort());
  });

  it('has no legacy labels (pending, deferred, etc.)', () => {
    expect(STATUS_LABELS).not.toHaveProperty('pending');
    expect(STATUS_LABELS).not.toHaveProperty('deferred');
    expect(STATUS_LABELS).not.toHaveProperty('in_review');
    expect(STATUS_LABELS).not.toHaveProperty('done');
    expect(STATUS_LABELS).not.toHaveProperty('completed');
  });
});
