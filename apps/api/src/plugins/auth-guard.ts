import type { FastifyRequest, FastifyReply } from 'fastify';

export async function requireAuth(req: FastifyRequest, reply: FastifyReply) {
  const token = req.cookies.token;
  if (!token) {
    return reply.status(401).send({ error: 'Not authenticated', reason: 'missing_token' });
  }
  try {
    const payload = req.server.jwt.verify<{ userId: string }>(token);
    req.userId = payload.userId;
  } catch (e) {
    req.log.warn({ err: e }, 'jwt verify failed');
    return reply.status(401).send({ error: 'Not authenticated', reason: 'invalid_token' });
  }
}

declare module 'fastify' {
  interface FastifyRequest {
    userId?: string;
  }
}
