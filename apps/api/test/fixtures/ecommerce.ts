import type { PrismaClient } from '@prisma/client';
import { seedMilestones, seedReqs, seedEdges } from './helpers.js';
import { ecommerceMilestones, ecommerceReqs, ecommerceEdges } from './ecommerce.data.js';

export async function seedEcommerceProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<{ projectId: string }> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'E-commerce Checkout Redesign',
      description: 'Greenfield checkout — funnel, payments, tax, subs, ops, a11y',
    },
  });

  const milestoneIds = await seedMilestones(prisma, project.id, ecommerceMilestones);
  const reqIds = await seedReqs(prisma, project.id, ownerId, ecommerceReqs, milestoneIds);
  await seedEdges(prisma, project.id, ecommerceEdges, reqIds);

  return { projectId: project.id };
}
