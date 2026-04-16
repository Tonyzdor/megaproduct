import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';
import {
  RequirementStatusSchema,
  canLockRequirement,
  transitionOnLock,
  transitionOnUnlock,
  type RequirementStatus,
} from '@megaproduct/shared';
import {
  computeIsLocked,
  NotLockableStatusError,
  assertNotLocked,
  assertValidTransition,
} from '../lib/requirement.js';
import { respondWithLockError } from '../plugins/lock-guard.js';

// --- Zod schemas ---

const requirementTypeEnum = z.enum([
  'user_story',
  'functional',
  'non_functional',
  'constraint',
]);

const statusEnum = RequirementStatusSchema;

const priorityEnum = z.enum(['must', 'should', 'could', 'wont']);

const createRequirementBody = z.object({
  title: z.string().min(1).max(500),
  description: z.string().max(5000).optional(),
  type: requirementTypeEnum.optional(),
  priority: priorityEnum.optional(),
  milestoneId: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const updateRequirementBody = z.object({
  title: z.string().min(1).max(500).optional(),
  description: z.string().max(5000).optional(),
  type: requirementTypeEnum.optional(),
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
  milestoneId: z.string().nullable().optional(),
  tags: z.array(z.string()).optional(),
  positionX: z.number().optional(),
  positionY: z.number().optional(),
  confidence: z.string().optional(),
  changeReason: z.string().max(1000).optional(),
});

// --- Helpers ---

async function getOwnedProject(
  app: FastifyInstance,
  projectId: string,
  userId: string,
) {
  const project = await app.prisma.project.findUnique({
    where: { id: projectId },
  });

  if (!project) return { project: null, error: 'not_found' as const };
  if (project.ownerId !== userId)
    return { project: null, error: 'forbidden' as const };
  return { project, error: null };
}

// --- Routes ---

export async function requirementRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  // GET /projects/:projectId/requirements — list with optional filters
  app.get(
    '/projects/:projectId/requirements',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const { status, milestoneId, search, priority } = req.query as {
        status?: string;
        milestoneId?: string;
        search?: string;
        priority?: string;
      };

      const where: Record<string, unknown> = { projectId };
      if (status) where.status = status;
      if (milestoneId) where.milestoneId = milestoneId;
      if (priority) where.priority = priority;
      if (search) {
        where.title = { contains: search, mode: 'insensitive' };
      }

      const requirements = await app.prisma.requirement.findMany({
        where,
        include: {
          edgesFrom: { include: { toReq: { select: { id: true, title: true } } } },
          edgesTo: { include: { fromReq: { select: { id: true, title: true } } } },
          milestone: { select: { id: true, name: true, locked: true } },
        },
        orderBy: { updatedAt: 'desc' },
      });

      return requirements.map((r) => ({ ...r, isLocked: computeIsLocked(r) }));
    },
  );

  // POST /projects/:projectId/requirements — create requirement
  app.post(
    '/projects/:projectId/requirements',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const body = createRequirementBody.parse(req.body);

      const requirement = await app.prisma.$transaction(async (tx) => {
        const created = await tx.requirement.create({
          data: {
            projectId,
            ownerId: req.userId!,
            title: body.title,
            description: body.description,
            type: body.type,
            priority: body.priority,
            milestoneId: body.milestoneId,
            tags: body.tags ?? [],
          },
        });

        await tx.requirementVersion.create({
          data: {
            requirementId: created.id,
            versionNumber: 1,
            snapshot: JSON.parse(JSON.stringify(created)),
            changedBy: 'user',
            changedById: req.userId!,
          },
        });

        return created;
      });

      return reply.status(201).send(requirement);
    },
  );

  // GET /projects/:projectId/requirements/:id — get single requirement
  app.get(
    '/projects/:projectId/requirements/:id',
    async (req, reply) => {
      const { projectId, id } = req.params as {
        projectId: string;
        id: string;
      };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const requirement = await app.prisma.requirement.findUnique({
        where: { id },
        include: {
          edgesFrom: {
            include: { toReq: { select: { id: true, title: true } } },
          },
          edgesTo: {
            include: { fromReq: { select: { id: true, title: true } } },
          },
          versions: {
            orderBy: { versionNumber: 'desc' },
            take: 10,
          },
          milestone: true,
        },
      });

      if (!requirement)
        return reply.status(404).send({ error: 'Requirement not found' });
      if (requirement.projectId !== projectId)
        return reply.status(404).send({ error: 'Requirement not found' });

      return { ...requirement, isLocked: computeIsLocked(requirement) };
    },
  );

  // PATCH /projects/:projectId/requirements/:id — update requirement
  app.patch(
    '/projects/:projectId/requirements/:id',
    async (req, reply) => {
      const { projectId, id } = req.params as {
        projectId: string;
        id: string;
      };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      // Verify requirement exists and belongs to this project
      const existing = await app.prisma.requirement.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Requirement not found' });

      const existingWithMs = await app.prisma.requirement.findUnique({
        where: { id }, include: { milestone: true },
      });
      if (!existingWithMs) return reply.status(404).send({ error: 'Requirement not found' });

      const body = updateRequirementBody.parse(req.body);

      try {
        assertNotLocked(existingWithMs, { allowArchiveOnly: true, body: body as Record<string, unknown> });
        if (body.status !== undefined && body.status !== existingWithMs.status) {
          assertValidTransition(existingWithMs.status as RequirementStatus, body.status);
        }
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }

      const { changeReason, ...updateFields } = body;

      // Build update data, only including provided fields
      const data: Record<string, unknown> = {};
      if (updateFields.title !== undefined) data.title = updateFields.title;
      if (updateFields.description !== undefined)
        data.description = updateFields.description;
      if (updateFields.type !== undefined) data.type = updateFields.type;
      if (updateFields.status !== undefined) data.status = updateFields.status;
      if (updateFields.priority !== undefined)
        data.priority = updateFields.priority;
      if (updateFields.milestoneId !== undefined)
        data.milestoneId = updateFields.milestoneId;
      if (updateFields.tags !== undefined) data.tags = updateFields.tags;
      if (updateFields.positionX !== undefined)
        data.positionX = updateFields.positionX;
      if (updateFields.positionY !== undefined)
        data.positionY = updateFields.positionY;
      if (updateFields.confidence !== undefined)
        data.confidence = updateFields.confidence;

      const updatedReq = await app.prisma.requirement.update({
        where: { id },
        data,
      });

      // Create new version
      const versionCount = await app.prisma.requirementVersion.count({
        where: { requirementId: id },
      });
      await app.prisma.requirementVersion.create({
        data: {
          requirementId: id,
          versionNumber: versionCount + 1,
          snapshot: JSON.parse(JSON.stringify(updatedReq)),
          changedBy: 'user',
          changedById: req.userId,
          changeReason,
        },
      });

      return updatedReq;
    },
  );

  // DELETE /projects/:projectId/requirements/:id — delete requirement
  app.delete(
    '/projects/:projectId/requirements/:id',
    async (req, reply) => {
      const { projectId, id } = req.params as {
        projectId: string;
        id: string;
      };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      // Verify requirement exists and belongs to this project
      const existing = await app.prisma.requirement.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Requirement not found' });

      const existingWithMs = await app.prisma.requirement.findUnique({
        where: { id }, include: { milestone: true },
      });
      try {
        assertNotLocked(existingWithMs!);
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }

      await app.prisma.requirement.delete({ where: { id } });
      return { ok: true };
    },
  );

  // POST /projects/:projectId/requirements/:id/lock
  app.post('/projects/:projectId/requirements/:id/lock', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);
    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.requirement.findUnique({
      where: { id }, include: { milestone: true },
    });
    if (!existing || existing.projectId !== projectId)
      return reply.status(404).send({ error: 'Requirement not found' });

    try {
      if (!canLockRequirement({ status: existing.status as RequirementStatus })) {
        throw new NotLockableStatusError(existing.status);
      }

      const result = await app.prisma.$transaction(async (tx) => {
        const newStatus = transitionOnLock(existing.status as RequirementStatus);
        const updated = await tx.requirement.update({
          where: { id },
          data: { status: newStatus, lockedAt: new Date() },
          include: { milestone: true },
        });
        const count = await tx.requirementVersion.count({ where: { requirementId: id } });
        await tx.requirementVersion.create({
          data: {
            requirementId: id,
            versionNumber: count + 1,
            snapshot: JSON.parse(JSON.stringify(updated)),
            changedBy: 'system',
            changedById: req.userId!,
            changeReason: 'auto: requirement locked individually',
          },
        });
        return updated;
      });

      return { ...result, isLocked: computeIsLocked(result) };
    } catch (e) {
      if (respondWithLockError(reply, e)) return;
      throw e;
    }
  });

  // POST /projects/:projectId/requirements/:id/unlock
  app.post('/projects/:projectId/requirements/:id/unlock', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);
    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.requirement.findUnique({
      where: { id }, include: { milestone: true },
    });
    if (!existing || existing.projectId !== projectId)
      return reply.status(404).send({ error: 'Requirement not found' });

    if (existing.milestone?.locked) {
      return reply.status(409).send({
        error: 'requirement_locked',
        message: 'Cannot unlock requirement while milestone is locked. Unlock milestone first.',
        details: {
          reason: 'in_locked_milestone',
          milestoneId: existing.milestone.id,
          milestoneName: existing.milestone.name,
          unlockHint: `POST /api/projects/${projectId}/milestones/${existing.milestone.id}/unlock`,
        },
      });
    }

    const result = await app.prisma.$transaction(async (tx) => {
      const newStatus = transitionOnUnlock(existing.status as RequirementStatus);
      const updated = await tx.requirement.update({
        where: { id },
        data: { status: newStatus, lockedAt: null },
        include: { milestone: true },
      });
      const count = await tx.requirementVersion.count({ where: { requirementId: id } });
      await tx.requirementVersion.create({
        data: {
          requirementId: id,
          versionNumber: count + 1,
          snapshot: JSON.parse(JSON.stringify(updated)),
          changedBy: 'system',
          changedById: req.userId!,
          changeReason: 'auto: requirement unlocked individually',
        },
      });
      return updated;
    });

    return { ...result, isLocked: computeIsLocked(result) };
  });
}
