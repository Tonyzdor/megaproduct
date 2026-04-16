import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import type { FastifyInstance } from 'fastify';

describe('Guest Links locked_only scope', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let projectId: string;
  let lockedMsId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    token = t.token;
    userId = t.user.id;

    const pRes = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(token), payload: { name: 'Guest Link Test' },
    });
    projectId = pRes.json().id;

    const msRes = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/milestones`,
      headers: authHeaders(token), payload: { name: 'v0', hardCap: 10 },
    });
    lockedMsId = msRes.json().id;

    async function addReq(title: string, status: string): Promise<string> {
      const res = await app.inject({
        method: 'POST', url: `/api/projects/${projectId}/requirements`,
        headers: authHeaders(token),
        payload: { title, milestoneId: lockedMsId },
      });
      const id = res.json().id;
      if (status !== 'draft') {
        await app.prisma.requirement.update({ where: { id }, data: { status } });
      }
      return id;
    }

    await addReq('accepted-req', 'accepted');
    await addReq('rejected-req', 'rejected');
    await addReq('review-req', 'review');
    await addReq('draft-req', 'draft');
    await addReq('archived-req', 'archived');

    await app.prisma.milestone.update({
      where: { id: lockedMsId },
      data: { locked: true, lockedAt: new Date() },
    });
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  async function createGuestLink(scope: 'locked_only' | 'all_with_status'): Promise<string> {
    const res = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/guest-links`,
      headers: authHeaders(token), payload: { viewScope: scope },
    });
    return res.json().slug;
  }

  it('locked_only shows accepted + rejected from locked milestones only', async () => {
    const slug = await createGuestLink('locked_only');
    const res = await app.inject({
      method: 'GET', url: `/api/shared/${slug}`,
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.viewScope).toBe('locked_only');
    const statuses = body.requirements.map((r: { status: string }) => r.status).sort();
    expect(statuses).toEqual(['accepted', 'rejected']);
  });

  it('locked_only excludes review/draft/archived even from locked milestone', async () => {
    const slug = await createGuestLink('locked_only');
    const res = await app.inject({
      method: 'GET', url: `/api/shared/${slug}`,
    });
    const titles = res.json().requirements.map((r: { title: string }) => r.title);
    expect(titles).not.toContain('review-req');
    expect(titles).not.toContain('draft-req');
    expect(titles).not.toContain('archived-req');
  });

  it('all_with_status excludes only archived', async () => {
    const slug = await createGuestLink('all_with_status');
    const res = await app.inject({
      method: 'GET', url: `/api/shared/${slug}`,
    });
    const statuses = res.json().requirements.map((r: { status: string }) => r.status).sort();
    expect(statuses).toEqual(['accepted', 'draft', 'rejected', 'review']);
  });

  it('locked_only excludes requirements from unlocked milestones', async () => {
    const unlockedMsRes = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/milestones`,
      headers: authHeaders(token), payload: { name: 'unlocked', hardCap: 5 },
    });
    const unlockedMsId = unlockedMsRes.json().id;

    const acceptedRes = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(token),
      payload: { title: 'accepted-in-unlocked', milestoneId: unlockedMsId },
    });
    await app.prisma.requirement.update({
      where: { id: acceptedRes.json().id },
      data: { status: 'accepted' },
    });

    const slug = await createGuestLink('locked_only');
    const res = await app.inject({
      method: 'GET', url: `/api/shared/${slug}`,
    });
    const titles = res.json().requirements.map((r: { title: string }) => r.title);
    expect(titles).not.toContain('accepted-in-unlocked');
  });
});
