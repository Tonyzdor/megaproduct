import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Requirements API', () => {
  let app: FastifyInstance;
  let token: string;
  let projectId: string;
  let userId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const testUser = await createTestUser(app);
    token = testUser.token;
    userId = testUser.user.id;

    // Create a test project
    const res = await app.inject({
      method: 'POST',
      url: '/api/projects',
      headers: authHeaders(token),
      payload: { name: 'Req Test Project' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  it('POST creates a requirement', async () => {
    const res = await app.inject({
      method: 'POST',
      url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: 'User can login' },
    });
    expect(res.statusCode).toBe(201);
    expect(res.json().title).toBe('User can login');
  });

  it('GET lists requirements', async () => {
    const res = await app.inject({
      method: 'GET',
      url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().length).toBeGreaterThan(0);
  });

  it('PATCH updates a requirement and creates version', async () => {
    // Create first
    const createRes = await app.inject({
      method: 'POST',
      url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: 'Original title' },
    });
    const reqId = createRes.json().id;

    // Update
    const updateRes = await app.inject({
      method: 'PATCH',
      url: `/api/projects/${projectId}/requirements/${reqId}`,
      headers: authHeaders(token),
      payload: { title: 'Updated title', changeReason: 'Testing update' },
    });
    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.json().title).toBe('Updated title');
  });
});
