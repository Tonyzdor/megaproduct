import type { FastifyInstance } from 'fastify';

export async function createTestUser(app: FastifyInstance) {
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const user = await app.prisma.user.create({
    data: {
      email: `test-${uid}@test.com`,
      githubId: `gh-${uid}`,
      displayName: 'Test User',
    },
  });
  const token = app.jwt.sign({ userId: user.id, email: user.email }, { expiresIn: '1h' });
  return { user, token };
}

export function authHeaders(token: string) {
  return { cookie: `token=${token}` };
}
