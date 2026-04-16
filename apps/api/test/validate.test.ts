import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { parseParams, parseQuery, respondValidationError } from '../src/lib/validate.js';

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

  it('returns error envelope on malformed query', () => {
    const result = parseQuery({ query: {} } as never, schema);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/projectId/);
  });
});

describe('formatZodError (via parseParams)', () => {
  it('joins multiple issues with semicolons', () => {
    const multi = z.object({ a: z.string(), b: z.string() });
    const result = parseParams({ params: {} } as never, multi);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toMatch(/a:/);
      expect(result.error).toMatch(/b:/);
      expect(result.error).toMatch(/; /);
    }
  });
});

describe('respondValidationError', () => {
  it('sends 400 with Invalid request prefix', () => {
    const chain = {
      status: (code: number) => {
        expect(code).toBe(400);
        return {
          send: (body: { error: string }) => {
            expect(body.error).toMatch(/^Invalid request: /);
            return 'sent';
          },
        };
      },
    };
    const result = respondValidationError(chain as never, 'x: required');
    expect(result).toBe('sent');
  });
});
