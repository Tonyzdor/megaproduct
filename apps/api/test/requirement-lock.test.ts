import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Requirement Lock API', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let projectId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    token = t.token;
    userId = t.user.id;
    const res = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(token), payload: { name: 'Lock Test' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createReq(status: string): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: `Test ${status}` },
    });
    const id = res.json().id;
    if (status !== 'draft') {
      await app.prisma.requirement.update({ where: { id }, data: { status } });
    }
    return id;
  }

  describe('POST /lock', () => {
    it('returns 409 not_lockable_status when status=draft', async () => {
      const id = await createReq('draft');
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('not_lockable_status');
      expect(res.json().details?.status).toBe('draft');
    });

    it.each(['active', 'in_progress'])('returns 409 on status=%s', async (status) => {
      const id = await createReq(status);
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
    });

    it('locks review req, transitions to accepted', async () => {
      const id = await createReq('review');
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('accepted');
      expect(req?.lockedAt).not.toBeNull();
    });

    it('locks accepted req without status change (idempotent)', async () => {
      const id = await createReq('accepted');
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('accepted');
      expect(req?.lockedAt).not.toBeNull();
    });

    it('creates RequirementVersion with changeReason', async () => {
      const id = await createReq('review');
      await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      const versions = await app.prisma.requirementVersion.findMany({
        where: { requirementId: id },
        orderBy: { versionNumber: 'desc' },
      });
      const latest = versions[0];
      expect(latest?.changedBy).toBe('system');
      expect(latest?.changeReason).toContain('lock');
    });

    it('returns 403 for non-owner', async () => {
      const id = await createReq('review');
      const other = await createTestUser(app);
      const res = await app.inject({
        method: 'POST',
        url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(other.token),
      });
      expect(res.statusCode).toBe(403);
      await app.prisma.user.delete({ where: { id: other.user.id } });
    });
  });

  describe('POST /unlock', () => {
    it('unlocks individually-locked req: accepted → review', async () => {
      const id = await createReq('review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/unlock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('review');
      expect(req?.lockedAt).toBeNull();
    });

    it('returns 409 if requirement is in locked milestone', async () => {
      const msRes = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones`,
        headers: authHeaders(token), payload: { name: 'M1', hardCap: 5 },
      });
      const msId = msRes.json().id;
      const id = await createReq('review');
      await app.prisma.requirement.update({
        where: { id }, data: { milestoneId: msId },
      });
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/unlock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().details?.reason).toBe('in_locked_milestone');
    });
  });
});
