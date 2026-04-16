import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import { getOwnedProject } from '../src/lib/authz.js';
import type { FastifyInstance } from 'fastify';

describe('getOwnedProject', () => {
  let app: FastifyInstance;
  let ownerId: string;
  let otherId: string;
  let projectId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const o = await createTestUser(app);
    const x = await createTestUser(app);
    ownerId = o.user.id;
    otherId = x.user.id;
    const pRes = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(o.token), payload: { name: 'authz-test' },
    });
    projectId = pRes.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: { in: [ownerId, otherId] } } });
    await app.prisma.user.deleteMany({ where: { id: { in: [ownerId, otherId] } } });
  });

  it('returns project for owner', async () => {
    const res = await getOwnedProject(app, projectId, ownerId);
    expect(res.error).toBeNull();
    expect(res.project?.id).toBe(projectId);
  });

  it('returns forbidden for non-owner', async () => {
    const res = await getOwnedProject(app, projectId, otherId);
    expect(res.error).toBe('forbidden');
    expect(res.project).toBeNull();
  });

  it('returns not_found for missing id', async () => {
    const res = await getOwnedProject(app, 'nonexistent-id', ownerId);
    expect(res.error).toBe('not_found');
  });
});
