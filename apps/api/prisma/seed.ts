import { PrismaClient } from '@prisma/client';
import { seedDogfoodProject, seedTodoProject, seedEcommerceProject } from '../test/fixtures.js';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@megaproduct.app' },
    update: { lastActiveAt: new Date() },
    create: {
      email: 'demo@megaproduct.app',
      displayName: 'Demo User',
      tier: 'pro',
    },
  });

  // Clean old projects for idempotency
  await prisma.project.deleteMany({ where: { ownerId: demoUser.id } });

  const dogfood = await seedDogfoodProject(prisma, demoUser.id);
  const todo = await seedTodoProject(prisma, demoUser.id);
  const ecom = await seedEcommerceProject(prisma, demoUser.id);

  const reqCount = await prisma.requirement.count({ where: { project: { ownerId: demoUser.id } } });

  console.log(`Demo user: ${demoUser.email}`);
  console.log(`Projects: megaProduct MVP (${dogfood.projectId}), Todo App (${todo.projectId}), E-commerce (${ecom.projectId})`);
  console.log(`Requirements: ${reqCount}`);
  console.log(`v0 Foundation Fix locked with 7 accepted requirements`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
