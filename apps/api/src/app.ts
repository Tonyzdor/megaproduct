import Fastify from 'fastify';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import jwt from '@fastify/jwt';
import { ZodError } from 'zod';
import prismaPlugin from './plugins/prisma.js';
import { respondWithLockError } from './plugins/lock-guard.js';
import { healthRoutes } from './routes/health.js';
import { authRoutes } from './routes/auth.js';
import { projectRoutes } from './routes/projects.js';
import { requirementRoutes } from './routes/requirements.js';
import { milestoneRoutes } from './routes/milestones.js';
import { edgeRoutes } from './routes/edges.js';
import { exportRoutes } from './routes/export.js';
import { guestLinkRoutes, sharedRoutes } from './routes/guest-links.js';
import { env } from './env.js';

export async function buildApp() {
  const app = Fastify({ logger: true });

  app.setErrorHandler((error: Error & { statusCode?: number }, _req, reply) => {
    if (error instanceof ZodError) {
      reply.status(400).send({ error: 'Validation error', issues: error.issues });
      return;
    }
    if (respondWithLockError(reply, error)) return;
    reply.status(error.statusCode ?? 500).send({ error: error.message });
  });

  await app.register(cors, { origin: env.WEB_URL, credentials: true });
  await app.register(cookie);
  await app.register(jwt, { secret: env.JWT_SECRET });
  await app.register(prismaPlugin);
  await app.register(healthRoutes, { prefix: '/api' });
  await app.register(authRoutes, { prefix: '/api' });
  await app.register(projectRoutes, { prefix: '/api' });
  await app.register(requirementRoutes, { prefix: '/api' });
  await app.register(milestoneRoutes, { prefix: '/api' });
  await app.register(edgeRoutes, { prefix: '/api' });
  await app.register(exportRoutes, { prefix: '/api' });
  await app.register(guestLinkRoutes, { prefix: '/api' });
  await app.register(sharedRoutes, { prefix: '/api' });

  return app;
}
