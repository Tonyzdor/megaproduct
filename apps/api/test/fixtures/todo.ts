import type { PrismaClient } from '@prisma/client';
import { seedMilestones, seedReqs, seedEdges } from './helpers.js';
import { todoMilestones, todoReqs, todoEdges } from './todo.data.js';

export async function seedTodoProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<{ projectId: string }> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'Todo App MVP',
      description: 'Classic CRUD productivity demo — illustrates project mid-flight',
    },
  });

  const milestoneIds = await seedMilestones(prisma, project.id, todoMilestones);
  const reqIds = await seedReqs(prisma, project.id, ownerId, todoReqs, milestoneIds);
  await seedEdges(prisma, project.id, todoEdges, reqIds);

  return { projectId: project.id };
}
