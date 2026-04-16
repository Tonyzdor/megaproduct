import type { FastifyInstance } from 'fastify';

export async function healthRoutes(app: FastifyInstance) {
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  app.get('/health/db', async () => {
    await app.prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', db: 'connected' };
  });
}
