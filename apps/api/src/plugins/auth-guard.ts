import type { FastifyRequest, FastifyReply } from 'fastify';
import { env } from '../env.js';

let cachedDevUserId: string | null = null;

async function resolveDevUserId(req: FastifyRequest): Promise<string> {
  if (cachedDevUserId) return cachedDevUserId;
  const devUser = await req.server.prisma.user.upsert({
    where: { email: 'demo@megaproduct.app' },
    update: {},
    create: { email: 'demo@megaproduct.app', displayName: 'Local Dev', tier: 'pro' },
  });
  cachedDevUserId = devUser.id;
  return cachedDevUserId;
}

export async function requireAuth(req: FastifyRequest, reply: FastifyReply) {
  if (env.DEV_AUTH_BYPASS && process.env.NODE_ENV !== 'test') {
    req.userId = await resolveDevUserId(req);
    return;
  }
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
