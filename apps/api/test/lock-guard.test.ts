import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Lock Guard (edit protection)', () => {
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
      headers: authHeaders(token), payload: { name: 'Guard Test' },
    });
    projectId = res.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createLockedReq(): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token), payload: { title: 'Guard test' },
    });
    const id = res.json().id;
    await app.prisma.requirement.update({ where: { id }, data: { status: 'review' } });
    await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements/${id}/lock`,
      headers: authHeaders(token),
    });
    return id;
  }

  describe('PATCH on locked requirement', () => {
    it('returns 409 on title change', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { title: 'New title' },
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe('requirement_locked');
      expect(res.json().details?.reason).toBe('individual');
      expect(res.json().details?.unlockHint).toContain('unlock');
    });

    it('returns 409 on title+status=archived combined', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { title: 'x', status: 'archived' },
      });
      expect(res.statusCode).toBe(409);
    });

    it('returns 200 on status=archived alone', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { status: 'archived' },
      });
      expect(res.statusCode).toBe(200);
      const req = await app.prisma.requirement.findUnique({ where: { id } });
      expect(req?.status).toBe('archived');
    });

    it('returns 409 on priority change', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { priority: 'could' },
      });
      expect(res.statusCode).toBe(409);
    });
  });

  describe('DELETE on locked requirement', () => {
    it('returns 409', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'DELETE',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
    });
  });

  describe('Invalid transitions via PATCH', () => {
    it('returns 400 when trying to PATCH status=accepted directly', async () => {
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'transition test' },
      });
      const id = res.json().id;
      await app.prisma.requirement.update({ where: { id }, data: { status: 'review' } });

      const patchRes = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { status: 'accepted' },
      });
      expect(patchRes.statusCode).toBe(400);
      expect(patchRes.json().error).toBe('invalid_status_transition');
    });

    it('returns 400 on draft → accepted', async () => {
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'draft to accepted' },
      });
      const id = res.json().id;
      const patchRes = await app.inject({
        method: 'PATCH',
        url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
        payload: { status: 'accepted' },
      });
      expect(patchRes.statusCode).toBe(400);
    });
  });

  describe('Edges on locked requirement', () => {
    it('POST /edges returns 409 when from is locked', async () => {
      const from = await createLockedReq();
      const toRes = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'unlocked target' },
      });
      const to = toRes.json().id;
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/edges`,
        headers: authHeaders(token),
        payload: { fromReqId: from, toReqId: to, type: 'depends_on' },
      });
      expect(res.statusCode).toBe(409);
    });

    it('DELETE /edges/:id returns 409 when endpoints locked', async () => {
      const from = await createLockedReq();
      const to = await createLockedReq();
      const edge = await app.prisma.edge.create({
        data: { projectId, fromReqId: from, toReqId: to, type: 'depends_on', createdBy: 'user' },
      });
      const res = await app.inject({
        method: 'DELETE',
        url: `/api/projects/${projectId}/edges/${edge.id}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(409);
    });
  });

  describe('GET responses expose computed isLocked', () => {
    it('list returns isLocked=true for locked req, false for unlocked', async () => {
      const locked = await createLockedReq();
      const unlockedRes = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token), payload: { title: 'unlocked' },
      });
      const unlocked = unlockedRes.json().id;

      const res = await app.inject({
        method: 'GET', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      const items = res.json();
      expect(items.find((r: any) => r.id === locked)?.isLocked).toBe(true);
      expect(items.find((r: any) => r.id === unlocked)?.isLocked).toBe(false);
    });

    it('single returns isLocked=true for locked req', async () => {
      const id = await createLockedReq();
      const res = await app.inject({
        method: 'GET', url: `/api/projects/${projectId}/requirements/${id}`,
        headers: authHeaders(token),
      });
      expect(res.statusCode).toBe(200);
      expect(res.json().isLocked).toBe(true);
    });
  });
});
