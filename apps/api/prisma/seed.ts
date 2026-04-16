import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: 'demo@megaproduct.app' },
    update: {},
    create: { email: 'demo@megaproduct.app', displayName: 'Demo User', tier: 'pro' },
  });

  // Create demo project
  const project = await prisma.project.create({
    data: {
      ownerId: user.id,
      name: 'Todo App MVP',
      description: 'A simple todo application — demo project to explore megaProduct',
      settings: { hardCapDefault: 3, defaultView: 'list', mcpEnabled: false },
    },
  });

  // Create milestones
  const v1 = await prisma.milestone.create({
    data: { projectId: project.id, name: 'v1 MVP', hardCap: 3, orderIndex: 0 },
  });
  const v2 = await prisma.milestone.create({
    data: { projectId: project.id, name: 'v2 Enhancements', hardCap: 5, orderIndex: 1 },
  });

  // Create requirements
  const reqs = await Promise.all([
    prisma.requirement.create({ data: { projectId: project.id, title: 'User can add a todo', status: 'accepted', priority: 'must', milestoneId: v1.id, ownerId: user.id } }),
    prisma.requirement.create({ data: { projectId: project.id, title: 'User can mark todo complete', status: 'accepted', priority: 'must', milestoneId: v1.id, ownerId: user.id } }),
    prisma.requirement.create({ data: { projectId: project.id, title: 'User can delete a todo', status: 'accepted', priority: 'must', milestoneId: v1.id, ownerId: user.id } }),
    prisma.requirement.create({ data: { projectId: project.id, title: 'User can edit todo text', status: 'draft', priority: 'should', milestoneId: v2.id, ownerId: user.id } }),
    prisma.requirement.create({ data: { projectId: project.id, title: 'User can archive completed todos', status: 'draft', priority: 'could', milestoneId: v2.id } }),
    prisma.requirement.create({ data: { projectId: project.id, title: 'User can filter by status', status: 'draft', priority: 'should', milestoneId: v2.id } }),
    prisma.requirement.create({ data: { projectId: project.id, title: 'Todo persists through page refresh', status: 'in_progress', priority: 'must', milestoneId: v1.id, ownerId: user.id } }),
  ]);

  // Create edges
  await prisma.edge.createMany({
    data: [
      { projectId: project.id, fromReqId: reqs[0].id, toReqId: reqs[1].id, type: 'depends_on' },
      { projectId: project.id, fromReqId: reqs[0].id, toReqId: reqs[2].id, type: 'depends_on' },
      { projectId: project.id, fromReqId: reqs[3].id, toReqId: reqs[0].id, type: 'depends_on' },
      { projectId: project.id, fromReqId: reqs[4].id, toReqId: reqs[1].id, type: 'depends_on' },
      { projectId: project.id, fromReqId: reqs[5].id, toReqId: reqs[0].id, type: 'relates_to' },
      { projectId: project.id, fromReqId: reqs[6].id, toReqId: reqs[0].id, type: 'depends_on' },
    ],
  });

  console.log(`Seeded: project "${project.name}" with ${reqs.length} requirements`);
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
