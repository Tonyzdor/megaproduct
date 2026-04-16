import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { createTestUser, authHeaders } from './helpers.js';
import { writeRequirementVersion } from '../src/lib/versions.js';
import type { FastifyInstance } from 'fastify';

describe('writeRequirementVersion', () => {
  let app: FastifyInstance;
  let ownerId: string;
  let reqId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const t = await createTestUser(app);
    ownerId = t.user.id;
    const pRes = await app.inject({
      method: 'POST', url: '/api/projects',
      headers: authHeaders(t.token), payload: { name: 'versions-test' },
    });
    const projectId = pRes.json().id;
    const rRes = await app.inject({
      method: 'POST', url: `/api/projects/${projectId}/requirements`,
      headers: authHeaders(t.token), payload: { title: 'a' },
    });
    reqId = rRes.json().id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId } });
    await app.prisma.user.delete({ where: { id: ownerId } });
  });

  it('increments versionNumber monotonically', async () => {
    const r = await app.prisma.requirement.findUniqueOrThrow({ where: { id: reqId } });
    await writeRequirementVersion(app.prisma, reqId, ownerId, 'manual-1', r);
    await writeRequirementVersion(app.prisma, reqId, ownerId, 'manual-2', r);
    const versions = await app.prisma.requirementVersion.findMany({
      where: { requirementId: reqId }, orderBy: { versionNumber: 'asc' },
    });
    const nums = versions.map((v) => v.versionNumber);
    expect(nums).toEqual([1, 2, 3]);
  });

  it('handles concurrent writes via Serializable retry', async () => {
    const r = await app.prisma.requirement.findUniqueOrThrow({ where: { id: reqId } });
    await Promise.all([
      writeRequirementVersion(app.prisma, reqId, ownerId, 'c-a', r),
      writeRequirementVersion(app.prisma, reqId, ownerId, 'c-b', r),
      writeRequirementVersion(app.prisma, reqId, ownerId, 'c-c', r),
    ]);
    const versions = await app.prisma.requirementVersion.findMany({
      where: { requirementId: reqId }, orderBy: { versionNumber: 'asc' },
    });
    const nums = versions.map((v) => v.versionNumber);
    expect(new Set(nums).size).toBe(nums.length);
    expect(nums[nums.length - 1]).toBe(nums.length);
  });
});
