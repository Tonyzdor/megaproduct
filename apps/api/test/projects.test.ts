import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Projects API', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const testUser = await createTestUser(app);
    token = testUser.token;
    userId = testUser.user.id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  it('POST /api/projects creates a project', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/projects',
      headers: authHeaders(token),
      payload: { name: 'Test Project', description: 'A test' },
    });
    expect(res.statusCode).toBe(201);
    const body = res.json();
    expect(body.name).toBe('Test Project');
    expect(body.id).toBeDefined();
  });

  it('GET /api/projects lists user projects', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/projects',
      headers: authHeaders(token),
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.length).toBeGreaterThan(0);
  });

  it('GET /api/projects returns 401 without auth', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/projects' });
    expect(res.statusCode).toBe(401);
  });
});
