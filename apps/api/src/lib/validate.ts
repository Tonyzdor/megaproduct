import { z } from 'zod';
import type { FastifyRequest, FastifyReply } from 'fastify';
import type { ZodType, ZodError } from 'zod';

export type ParseResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; issues: ZodError['issues'] };

function formatZodError(err: ZodError): string {
  return err.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ');
}

export function parseParams<T>(req: FastifyRequest, schema: ZodType<T>): ParseResult<T> {
  const parsed = schema.safeParse(req.params);
  if (parsed.success) return { ok: true, data: parsed.data };
  return { ok: false, error: formatZodError(parsed.error), issues: parsed.error.issues };
}

export function parseQuery<T>(req: FastifyRequest, schema: ZodType<T>): ParseResult<T> {
  const parsed = schema.safeParse(req.query);
  if (parsed.success) return { ok: true, data: parsed.data };
  return { ok: false, error: formatZodError(parsed.error), issues: parsed.error.issues };
}

export function respondValidationError(reply: FastifyReply, error: string): FastifyReply {
  return reply.status(400).send({ error: `Invalid request: ${error}` });
}

export const projectIdParam = z.object({ projectId: z.string().min(1) });
export const projectIdAndIdParams = z.object({
  projectId: z.string().min(1),
  id: z.string().min(1),
});
