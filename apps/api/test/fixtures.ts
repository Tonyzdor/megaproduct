import type { PrismaClient } from '@prisma/client';

export interface DogfoodResult {
  projectId: string;
  milestones: {
    v0Foundation: string;
    v1Crud: string;
    v2Discovery: string;
  };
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

  const v0 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'v0 Foundation Fix',
      description: 'Status enum unification + lock semantics',
      hardCap: 7,
      orderIndex: 0,
      locked: true,
      lockedAt: new Date(),
    },
  });

  const v1 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'v1 CRUD Completion',
      description: 'All missing create/edit/delete operations',
      hardCap: 10,
      orderIndex: 1,
    },
  });

  const v2 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'v2 Discovery & Depth',
      description: 'Search, filters, AC entity, version history, graph editing',
      hardCap: 10,
      orderIndex: 2,
    },
  });

  const reqs: Record<string, string> = {};
  const createReq = async (
    key: string,
    data: {
      title: string;
      description?: string;
      status: string;
      priority?: string;
      milestoneId?: string;
      tags?: string[];
      lockedAt?: Date | null;
    },
  ) => {
    const r = await prisma.requirement.create({
      data: {
        projectId: project.id,
        ownerId,
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority ?? 'should',
        milestoneId: data.milestoneId,
        tags: data.tags ?? [],
        lockedAt: data.lockedAt ?? null,
      },
    });
    reqs[key] = r.id;
    await prisma.requirementVersion.create({
      data: {
        requirementId: r.id,
        versionNumber: 1,
        snapshot: JSON.parse(JSON.stringify(r)),
        changedBy: 'system',
        changedById: ownerId,
        changeReason: 'seed',
      },
    });
    return r;
  };

  // v0 Foundation Fix — 7 accepted (matches hardCap).
  // lockedAt set so unlocking v0 preserves individual lock — these are shipped.
  const shippedAt = new Date();
  await createReq('enum', {
    title: 'Canonical status enum in shared package',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'shared'], lockedAt: shippedAt,
  });
  await createReq('migration', {
    title: 'Prisma migration with CHECK constraint',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'database'], lockedAt: shippedAt,
  });
  await createReq('reqLock', {
    title: 'Individual requirement lock endpoint',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'api'], lockedAt: shippedAt,
  });
  await createReq('mstLock', {
    title: 'Milestone lock with pre-gate and cascade',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'api'], lockedAt: shippedAt,
  });
  await createReq('editGuard', {
    title: 'Edit guard on locked requirements',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'api'], lockedAt: shippedAt,
  });
  await createReq('frontStatus', {
    title: 'Frontend status labels synced to shared',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['frontend'], lockedAt: shippedAt,
  });
  await createReq('dogfoodSeed', {
    title: 'Dogfood seed with 3 projects for integration tests',
    status: 'accepted', milestoneId: v0.id, priority: 'must',
    tags: ['backend', 'testing'], lockedAt: shippedAt,
  });

  // v1 CRUD — in various states
  await createReq('reqDelete', {
    title: 'Requirement delete button in UI',
    status: 'review', milestoneId: v1.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('mstCrud', {
    title: 'Milestone create/edit/delete UI',
    status: 'review', milestoneId: v1.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('projCrud', {
    title: 'Project edit/delete/settings UI',
    status: 'in_progress', milestoneId: v1.id, priority: 'should',
    tags: ['frontend'],
  });
  await createReq('edgeCrud', {
    title: 'Edge CRUD from graph and form',
    status: 'in_progress', milestoneId: v1.id, priority: 'must',
    tags: ['frontend', 'graph'],
  });
  await createReq('tags', {
    title: 'Tag editor on requirement detail',
    status: 'draft', milestoneId: v1.id, priority: 'should',
    tags: ['frontend'],
  });

  // v2 Discovery — early stage
  await createReq('search', {
    title: 'Search requirements by title/description',
    status: 'review', milestoneId: v2.id, priority: 'must',
    tags: ['frontend', 'backend'],
  });
  await createReq('filter', {
    title: 'Filter by status/priority/tags/milestone',
    status: 'in_progress', milestoneId: v2.id, priority: 'must',
    tags: ['frontend'],
  });
  await createReq('ac', {
    title: 'Acceptance criteria as first-class entity',
    status: 'draft', milestoneId: v2.id, priority: 'should',
    tags: ['backend', 'schema'],
  });
  await createReq('versions', {
    title: 'Version history timeline with diff',
    status: 'in_progress', milestoneId: v2.id, priority: 'could',
    tags: ['frontend'],
  });
  await createReq('graphEdit', {
    title: 'Drag-to-connect in graph view',
    status: 'draft', milestoneId: v2.id, priority: 'should',
    tags: ['frontend', 'graph'],
  });

  // Backlog — no milestone
  await createReq('notifications', {
    title: 'Real-time notifications on scope changes',
    status: 'draft', priority: 'could',
    tags: ['future'],
  });
  await createReq('aiAgent', {
    title: 'AI agent suggests new requirements from diffs',
    status: 'draft', priority: 'could',
    tags: ['future', 'ai'],
  });

  // Rejected — explicit decision
  await createReq('projectLock', {
    title: 'Project-level lock (all milestones at once)',
    description: 'Rejected: milestone-level granularity is sufficient for MVP. Adds complexity without clear use case. Revisit post-launch.',
    status: 'rejected', priority: 'wont',
    tags: ['rejected'],
  });

  // Dependency edges (v0 internal chain)
  await prisma.edge.createMany({
    data: [
      { projectId: project.id, fromReqId: reqs.enum, toReqId: reqs.migration, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.migration, toReqId: reqs.reqLock, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.reqLock, toReqId: reqs.mstLock, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.mstLock, toReqId: reqs.editGuard, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.frontStatus, toReqId: reqs.enum, type: 'depends_on', createdBy: 'user' },
      { projectId: project.id, fromReqId: reqs.dogfoodSeed, toReqId: reqs.migration, type: 'depends_on', createdBy: 'user' },
    ],
  });

  return {
    projectId: project.id,
    milestones: { v0Foundation: v0.id, v1Crud: v1.id, v2Discovery: v2.id },
    reqs,
  };
}

export async function seedTodoProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<{ projectId: string }> {
  // Shallow demo — no RequirementVersion rows. Versioning exercised only by dogfood fixtures.
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'Todo App MVP',
      description: 'Classic CRUD example for demo',
    },
  });

  const v1 = await prisma.milestone.create({
    data: {
      projectId: project.id,
      name: 'MVP',
      hardCap: 5,
      orderIndex: 0,
    },
  });

  const createReq = (title: string, status: string, milestoneId?: string, priority = 'should') =>
    prisma.requirement.create({
      data: {
        projectId: project.id,
        ownerId,
        title,
        status,
        priority,
        milestoneId,
      },
    });

  await createReq('Users can create todos', 'review', v1.id, 'must');
  await createReq('Users can mark todos complete', 'review', v1.id, 'must');
  await createReq('Users can delete todos', 'in_progress', v1.id, 'must');
  await createReq('Todos persist across sessions', 'draft', v1.id, 'must');
  await createReq('Todos have due dates', 'draft', undefined, 'should');
  await createReq('Dark mode toggle', 'draft', undefined, 'could');
  await createReq('Offline mode', 'rejected', undefined, 'wont');

  return { projectId: project.id };
}

export async function seedEcommerceProject(
  prisma: PrismaClient,
  ownerId: string,
): Promise<{ projectId: string }> {
  // Shallow demo — no RequirementVersion rows. Versioning exercised only by dogfood fixtures.
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: 'E-commerce Checkout Redesign',
      description: 'Early-stage project, nothing locked yet',
    },
  });

  const createReq = (title: string, status: string, priority = 'should') =>
    prisma.requirement.create({
      data: { projectId: project.id, ownerId, title, status, priority },
    });

  await createReq('Single-page checkout flow', 'in_progress', 'must');
  await createReq('Guest checkout option', 'in_progress', 'must');
  await createReq('Apple Pay integration', 'draft', 'should');
  await createReq('Address autocomplete', 'draft', 'should');
  await createReq('Order summary sidebar', 'draft', 'could');

  return { projectId: project.id };
}
