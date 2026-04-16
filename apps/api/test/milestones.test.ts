import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Milestone Lock Semantics', () => {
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
      headers: authHeaders(token), payload: { name: 'Milestone Test' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createMs(hardCap = 5): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/milestones`,
      headers: authHeaders(token), payload: { name: `MS-${Date.now()}`, hardCap },
    });
    return res.json().id;
  }

  async function addReqToMs(msId: string, status: string): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: `R-${status}-${Date.now()}-${Math.random()}`, milestoneId: msId },
    });
    const id = res.json().id;
    if (status !== 'draft') {
      await app.prisma.requirement.update({ where: { id }, data: { status } });
    }
    return id;
  }

  describe('POST /lock pre-gate', () => {
    it('returns 400 milestone_has_unready_requirements with draft req', async () => {
      const msId = await createMs();
      await addReqToMs(msId, 'draft');
      await addReqToMs(msId, 'review');
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(400);
      expect(res.json().error).toBe('milestone_has_unready_requirements');
      expect(res.json().details?.unreadyIds).toHaveLength(1);
      expect(res.json().details?.unreadyStatuses).toEqual(['draft']);
    });

    it.each(['active', 'in_progress'])('returns 400 with %s req', async (status) => {
      const msId = await createMs();
      await addReqToMs(msId, status);
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(400);
    });

    it('returns 409 hard_cap_exceeded when review+accepted > cap', async () => {
      const msId = await createMs(2);
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('hard_cap_exceeded');
      expect(res.json().details?.cap).toBe(2);
      expect(res.json().details?.wouldBe).toBe(3);
    });

    it('succeeds with [review, accepted, rejected] — review→accepted, rest unchanged', async () => {
      const msId = await createMs(5);
      const rev = await addReqToMs(msId, 'review');
      const acc = await addReqToMs(msId, 'accepted');
      const rej = await addReqToMs(msId, 'rejected');

      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      expect(res.json().locked).toBe(true);

      const revDb = await app.prisma.requirement.findUnique({ where: { id: rev } });
      expect(revDb?.status).toBe('accepted');

      const accDb = await app.prisma.requirement.findUnique({ where: { id: acc } });
      expect(accDb?.status).toBe('accepted');

      const rejDb = await app.prisma.requirement.findUnique({ where: { id: rej } });
      expect(rejDb?.status).toBe('rejected');
    });

    it('creates RequirementVersion entries for transitioned reqs only', async () => {
      const msId = await createMs(5);
      const rev = await addReqToMs(msId, 'review');
      const rej = await addReqToMs(msId, 'rejected');

      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });

      const revVersions = await app.prisma.requirementVersion.count({
        where: { requirementId: rev, changeReason: { contains: 'milestone locked' } },
      });
      const rejVersions = await app.prisma.requirementVersion.count({
        where: { requirementId: rej, changeReason: { contains: 'milestone locked' } },
      });
      expect(revVersions).toBe(1);
      expect(rejVersions).toBe(0);
    });
  });

  describe('POST /unlock', () => {
    it('transitions accepted → review (not individually locked)', async () => {
      const msId = await createMs(5);
      const r = await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/unlock`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id: r } });
      expect(req?.status).toBe('review');
    });

    it('keeps individually-locked req accepted', async () => {
      const msId = await createMs(5);
      const r = await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements/${r}/lock`,
        headers: authHeaders(token),
      });
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/unlock`,
        headers: authHeaders(token),
      });
      const req = await app.prisma.requirement.findUnique({ where: { id: r } });
      expect(req?.status).toBe('accepted');
      expect(req?.lockedAt).not.toBeNull();
    });
  });

  describe('PATCH hardCap guard', () => {
    it('returns 409 if new cap < current accepted', async () => {
      const msId = await createMs(5);
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'PATCH', url: `/api/projects/${projectId}/milestones/${msId}`,
        headers: authHeaders(token), payload: { hardCap: 2 },
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('cannot_lower_cap_below_accepted');
    });
  });

  describe('DELETE locked milestone', () => {
    it('returns 409', async () => {
      const msId = await createMs(5);
      await addReqToMs(msId, 'review');
      await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/milestones/${msId}/lock`,
        headers: authHeaders(token),
      });
      const res = await app.inject({
        method: 'DELETE', url: `/api/projects/${projectId}/milestones/${msId}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('milestone_locked');
    });
  });
});
