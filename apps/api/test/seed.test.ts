import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getTestApp } from './setup.js';
import { seedDogfoodProject, seedTodoProject, seedEcommerceProject } from './fixtures.js';
import { REQUIREMENT_STATUSES } from '@megaproduct/shared';
import type { FastifyInstance } from 'fastify';

describe('Seed fixtures', () => {
  let app: FastifyInstance;
  let userId: string;

  beforeAll(async () => {
    app = await getTestApp();
    const user = await app.prisma.user.create({
      data: { email: `seed-test-${Date.now()}@test.com`, displayName: 'Seed Test' },
    });
    userId = user.id;
  });

  afterAll(async () => {
    await app.prisma.project.deleteMany({ where: { ownerId: userId } });
    await app.prisma.user.delete({ where: { id: userId } });
  });

  it('seedDogfoodProject creates megaProduct project with 20+ requirements', async () => {
    const { projectId, milestones } = await seedDogfoodProject(app.prisma, userId);
    expect(projectId).toBeTruthy();
    const reqs = await app.prisma.requirement.findMany({ where: { projectId } });
    expect(reqs.length).toBeGreaterThanOrEqual(20);
    expect(milestones.v0Foundation).toBeTruthy();
  });

  it('dogfood v0 milestone is locked with 7 accepted requirements', async () => {
    const user2 = await app.prisma.user.create({
      data: { email: `seed-test2-${Date.now()}@test.com`, displayName: 'Seed Test 2' },
    });
    const { milestones } = await seedDogfoodProject(app.prisma, user2.id);
    const v0 = await app.prisma.milestone.findUnique({ where: { id: milestones.v0Foundation } });
    expect(v0?.locked).toBe(true);
    const accepted = await app.prisma.requirement.count({
      where: { milestoneId: milestones.v0Foundation, status: 'accepted' },
    });
    expect(accepted).toBe(7);
    await app.prisma.project.deleteMany({ where: { ownerId: user2.id } });
    await app.prisma.user.delete({ where: { id: user2.id } });
  });

  it('all requirements use canonical statuses only', async () => {
    const user3 = await app.prisma.user.create({
      data: { email: `seed-test3-${Date.now()}@test.com`, displayName: 'Seed Test 3' },
    });
    await seedDogfoodProject(app.prisma, user3.id);
    await seedTodoProject(app.prisma, user3.id);
    await seedEcommerceProject(app.prisma, user3.id);

    const reqs = await app.prisma.requirement.findMany({
      where: { project: { ownerId: user3.id } },
    });
    const nonCanonical = reqs.filter(
      (r) => !(REQUIREMENT_STATUSES as readonly string[]).includes(r.status),
    );
    expect(nonCanonical).toEqual([]);

    await app.prisma.project.deleteMany({ where: { ownerId: user3.id } });
    await app.prisma.user.delete({ where: { id: user3.id } });
  });

  it('dogfood has at least 1 rejected requirement (context of decisions)', async () => {
    const user4 = await app.prisma.user.create({
      data: { email: `seed-test4-${Date.now()}@test.com`, displayName: 'Seed Test 4' },
    });
    const { projectId } = await seedDogfoodProject(app.prisma, user4.id);
    const rejected = await app.prisma.requirement.count({
      where: { projectId, status: 'rejected' },
    });
    expect(rejected).toBeGreaterThanOrEqual(1);
    await app.prisma.project.deleteMany({ where: { ownerId: user4.id } });
    await app.prisma.user.delete({ where: { id: user4.id } });
  });
});
