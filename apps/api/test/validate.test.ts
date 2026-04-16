import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { parseParams, parseQuery } from '../src/lib/validate.js';

const schema = z.object({ projectId: z.string().min(1) });

describe('parseParams', () => {
  it('returns parsed params on valid input', () => {
    const result = parseParams({ params: { projectId: 'abc' } } as never, schema);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.projectId).toBe('abc');
  });

  it('returns error envelope on missing field', () => {
    const result = parseParams({ params: {} } as never, schema);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/projectId/);
  });
});

describe('parseQuery', () => {
  it('returns parsed query', () => {
    const result = parseQuery({ query: { projectId: 'xyz' } } as never, schema);
    expect(result.ok).toBe(true);
  });
});
