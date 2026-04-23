import { describe, it, expect } from 'vitest';
import {
  REQUIREMENT_STATUSES,
  RequirementStatusSchema,
  LOCK_GATE_ALLOWED,
  TERMINAL_STATUSES,
  canLockRequirement,
  transitionOnLock,
  transitionOnUnlock,
  isValidTransition,
} from '../src/status.js';

describe('REQUIREMENT_STATUSES', () => {
  it('contains exactly 6 canonical values (active merged into in_progress)', () => {
    expect(REQUIREMENT_STATUSES).toEqual([
      'draft', 'in_progress', 'review',
      'accepted', 'rejected', 'archived',
    ]);
  });
});

describe('RequirementStatusSchema', () => {
  it('accepts every canonical value', () => {
    for (const s of REQUIREMENT_STATUSES) {
      expect(RequirementStatusSchema.parse(s)).toBe(s);
    }
  });

  it.each(['pending', 'deferred', 'in_review', 'done', 'completed', 'active'])(
    'rejects legacy value %s',
    (v) => {
      expect(() => RequirementStatusSchema.parse(v)).toThrow();
    },
  );
});

describe('canLockRequirement', () => {
  it.each(['review', 'accepted', 'rejected'] as const)(
    'allows lock on %s',
    (status) => {
      expect(canLockRequirement({ status })).toBe(true);
    },
  );

  it.each(['draft', 'in_progress', 'archived'] as const)(
    'blocks lock on %s',
    (status) => {
      expect(canLockRequirement({ status })).toBe(false);
    },
  );
});

describe('transitionOnLock', () => {
  it('maps review → accepted', () => {
    expect(transitionOnLock('review')).toBe('accepted');
  });

  it('keeps accepted as accepted', () => {
    expect(transitionOnLock('accepted')).toBe('accepted');
  });

  it('keeps rejected as rejected', () => {
    expect(transitionOnLock('rejected')).toBe('rejected');
  });
});

describe('transitionOnUnlock', () => {
  it('maps accepted → review', () => {
    expect(transitionOnUnlock('accepted')).toBe('review');
  });

  it('keeps review as review', () => {
    expect(transitionOnUnlock('review')).toBe('review');
  });
});

describe('isValidTransition (manual PATCH)', () => {
  it('allows draft → in_progress', () => {
    expect(isValidTransition('draft', 'in_progress')).toBe(true);
  });

  it('allows in_progress → review', () => {
    expect(isValidTransition('in_progress', 'review')).toBe(true);
  });

  it('blocks draft → accepted (must go through review + lock)', () => {
    expect(isValidTransition('draft', 'accepted')).toBe(false);
  });

  it('blocks in_progress → accepted', () => {
    expect(isValidTransition('in_progress', 'accepted')).toBe(false);
  });

  it('blocks review → accepted via PATCH (only via lock)', () => {
    expect(isValidTransition('review', 'accepted')).toBe(false);
  });

  it('blocks accepted → anything-except-archived via PATCH', () => {
    expect(isValidTransition('accepted', 'review')).toBe(false);
    expect(isValidTransition('accepted', 'draft')).toBe(false);
    expect(isValidTransition('accepted', 'archived')).toBe(true);
  });

  it('allows archived → draft (restore)', () => {
    expect(isValidTransition('archived', 'draft')).toBe(true);
  });

  it('allows rejected → review (reopen)', () => {
    expect(isValidTransition('rejected', 'review')).toBe(true);
  });

  it('treats no-op self-transition as valid (idempotent PATCH)', () => {
    expect(isValidTransition('accepted', 'accepted')).toBe(true);
    expect(isValidTransition('draft', 'draft')).toBe(true);
    expect(isValidTransition('archived', 'archived')).toBe(true);
  });
});

describe('TERMINAL_STATUSES & LOCK_GATE_ALLOWED', () => {
  it('terminal includes accepted, rejected, archived', () => {
    expect(TERMINAL_STATUSES).toEqual(['accepted', 'rejected', 'archived']);
  });

  it('lock gate allows review, accepted, rejected', () => {
    expect(LOCK_GATE_ALLOWED).toEqual(['review', 'accepted', 'rejected']);
  });
});
