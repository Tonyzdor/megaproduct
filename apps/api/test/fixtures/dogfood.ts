import type { PrismaClient } from '@prisma/client';
import { seedMilestones, seedReqs, seedEdges } from './helpers.js';
import { dogfoodMilestones, dogfoodReqs, dogfoodEdges } from './dogfood.data.js';

export interface DogfoodResult {
  projectId: string;
  milestones: {
    v0Foundation: string;
    v1Crud: string;
    v2Discovery: string;
  };
  /** All req ids keyed by their seed key (e.g. 'enum', 't3Mst'). */
  reqs: Record<string, string>;
}

export async function seedDogfoodProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<DogfoodResult> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'megaProduct MVP',
      description: 'Dogfood — this product tracking itself as requirements',
    },
  });

  const milestoneIds = await seedMilestones(prisma, project.id, dogfoodMilestones);
  const reqIds = await seedReqs(prisma, project.id, ownerId, dogfoodReqs, milestoneIds, {
    withVersions: true,
  });
  await seedEdges(prisma, project.id, dogfoodEdges, reqIds);

  return {
    projectId: project.id,
    milestones: {
      v0Foundation: milestoneIds.get('v0')!,
      v1Crud: milestoneIds.get('v1')!,
      v2Discovery: milestoneIds.get('v2')!,
    },
    reqs: Object.fromEntries(reqIds),
  };
}
