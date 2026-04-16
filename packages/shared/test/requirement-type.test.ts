import { describe, it, expect } from 'vitest';
import { REQUIREMENT_TYPES, RequirementTypeSchema } from '../src/requirement-type.js';

describe('REQUIREMENT_TYPES', () => {
  it('has exactly 5 canonical types', () => {
    expect(REQUIREMENT_TYPES).toEqual([
      'user_story',
      'functional',
      'acceptance_criterion',
      'constraint',
      'decision',
    ]);
  });

  it('rejects legacy non_functional', () => {
    const parsed = RequirementTypeSchema.safeParse('non_functional');
    expect(parsed.success).toBe(false);
  });

  it('accepts all canonical types', () => {
    for (const t of REQUIREMENT_TYPES) {
      expect(RequirementTypeSchema.safeParse(t).success).toBe(true);
    }
  });
});
