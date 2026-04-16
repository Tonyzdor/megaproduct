import type { FastifyRequest, FastifyReply } from 'fastify';

export async function requireAuth(req: FastifyRequest, reply: FastifyReply) {
  const token = req.cookies.token;
  if (!token) {
    return reply.status(401).send({ error: 'Not authenticated' });
  }
  try {
    const payload = req.server.jwt.verify<{ userId: string }>(token);
    req.userId = payload.userId;
  } catch {
    return reply.status(401).send({ error: 'Invalid token' });
  }
}

declare module 'fastify' {
  interface FastifyRequest {
    userId?: string;
  }
}
