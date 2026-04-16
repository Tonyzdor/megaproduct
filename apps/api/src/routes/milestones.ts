import type { FastifyInstance } from 'fastify';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';
import {
  LOCK_GATE_ALLOWED,
  API_ERROR_CODES,
  transitionOnLock,
  transitionOnUnlock,
  type RequirementStatus,
} from '@megaproduct/shared';

const READY_FOR_LOCK = [
  ...LOCK_GATE_ALLOWED,
  'archived',
] as const satisfies readonly RequirementStatus[];

// Postgres Serializable isolation can throw 40001 (Prisma P2034) under contention.
// Prisma does not auto-retry, so wrap Serializable txns with a small retry loop.
const MAX_SERIALIZABLE_ATTEMPTS = 3;

async function runSerializable<T>(
  prisma: FastifyInstance['prisma'],
  fn: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  for (let attempt = 1; attempt <= MAX_SERIALIZABLE_ATTEMPTS; attempt++) {
    try {
      return await prisma.$transaction(fn, { isolationLevel: 'Serializable' });
    } catch (e) {
      const isRetryable =
        e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2034';
      if (!isRetryable || attempt === MAX_SERIALIZABLE_ATTEMPTS) throw e;
    }
  }
  // Unreachable: either a successful return or the final-attempt throw above.
  throw new Error('runSerializable exhausted retries without throwing');
}

async function cascadeReqStatus(
  tx: Prisma.TransactionClient,
  childIds: string[],
  params: {
    targetFn: (current: RequirementStatus) => RequirementStatus;
    reason: string;
    userId: string;
  },
): Promise<void> {
  for (const id of childIds) {
    const current = await tx.requirement.findUnique({ where: { id } });
    if (!current) continue;
    const updated = await tx.requirement.update({
      where: { id },
      data: { status: params.targetFn(current.status as RequirementStatus) },
    });
    const count = await tx.requirementVersion.count({
      where: { requirementId: id },
    });
    await tx.requirementVersion.create({
      data: {
        requirementId: id,
        versionNumber: count + 1,
        snapshot: JSON.parse(JSON.stringify(updated)),
        changedBy: 'system',
        changedById: params.userId,
        changeReason: params.reason,
      },
    });
  }
}

// --- Zod schemas ---

const createMilestoneBody = z.object({
  name: z.string().min(1).max(255),
  description: z.string().max(2000).optional(),
  hardCap: z.number().int().min(1).optional(),
  targetDate: z.string().datetime().optional(),
});

const updateMilestoneBody = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().max(2000).optional(),
  hardCap: z.number().int().min(1).optional(),
  targetDate: z.string().datetime().nullable().optional(),
  orderIndex: z.number().int().optional(),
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

export async function milestoneRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  // GET /projects/:projectId/milestones — list milestones with requirement counts
  app.get(
    '/projects/:projectId/milestones',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const milestones = await app.prisma.milestone.findMany({
        where: { projectId },
        include: { _count: { select: { requirements: true } } },
        orderBy: { orderIndex: 'asc' },
      });

      return milestones;
    },
  );

  // POST /projects/:projectId/milestones — create milestone
  app.post(
    '/projects/:projectId/milestones',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const body = createMilestoneBody.parse(req.body);

      const milestone = await app.prisma.milestone.create({
        data: {
          projectId,
          name: body.name,
          description: body.description,
          ...(body.hardCap !== undefined && { hardCap: body.hardCap }),
          ...(body.targetDate !== undefined && {
            targetDate: new Date(body.targetDate),
          }),
        },
      });

      return reply.status(201).send(milestone);
    },
  );

  // PATCH /projects/:projectId/milestones/:id — update milestone
  app.patch(
    '/projects/:projectId/milestones/:id',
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

      // Verify milestone exists and belongs to this project
      const existing = await app.prisma.milestone.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Milestone not found' });

      const body = updateMilestoneBody.parse(req.body);

      if (body.hardCap !== undefined && body.hardCap < existing.hardCap) {
        const acceptedCount = await app.prisma.requirement.count({
          where: { milestoneId: id, status: 'accepted' },
        });
        if (body.hardCap < acceptedCount) {
          return reply.status(409).send({
            error: API_ERROR_CODES.CANNOT_LOWER_CAP,
            message: `Cannot lower hard cap (${body.hardCap}) below currently-accepted count (${acceptedCount}).`,
            details: { requested: body.hardCap, currentAccepted: acceptedCount },
          });
        }
      }

      const data: Record<string, unknown> = {};
      if (body.name !== undefined) data.name = body.name;
      if (body.description !== undefined) data.description = body.description;
      if (body.hardCap !== undefined) data.hardCap = body.hardCap;
      if (body.targetDate !== undefined)
        data.targetDate =
          body.targetDate === null ? null : new Date(body.targetDate);
      if (body.orderIndex !== undefined) data.orderIndex = body.orderIndex;

      const updated = await app.prisma.milestone.update({
        where: { id },
        data,
      });

      return updated;
    },
  );

  // DELETE /projects/:projectId/milestones/:id — delete milestone
  app.delete(
    '/projects/:projectId/milestones/:id',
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

      // Verify milestone exists and belongs to this project
      const existing = await app.prisma.milestone.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Milestone not found' });

      if (existing.locked) {
        return reply.status(409).send({
          error: API_ERROR_CODES.MILESTONE_LOCKED,
          message: 'Cannot delete a locked milestone. Unlock it first.',
          details: { milestoneId: id },
        });
      }

      await app.prisma.milestone.delete({ where: { id } });
      return { ok: true };
    },
  );

  // POST /projects/:projectId/milestones/:id/lock — lock milestone
  app.post(
    '/projects/:projectId/milestones/:id/lock',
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

      // Verify milestone exists and belongs to this project
      const existing = await app.prisma.milestone.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Milestone not found' });

      const children = await app.prisma.requirement.findMany({
        where: { milestoneId: id },
        select: { id: true, status: true, title: true },
      });

      const readySet = READY_FOR_LOCK as readonly string[];
      const unready = children.filter((c) => !readySet.includes(c.status));
      if (unready.length > 0) {
        return reply.status(400).send({
          error: API_ERROR_CODES.MILESTONE_UNREADY,
          message: 'Milestone has requirements not ready to lock.',
          details: {
            unreadyIds: unready.map((c) => c.id),
            unreadyStatuses: [...new Set(unready.map((c) => c.status))],
            unready: unready.map((c) => ({ id: c.id, title: c.title, status: c.status })),
          },
        });
      }

      const wouldBe = children.filter(
        (c) => c.status === 'review' || c.status === 'accepted',
      ).length;
      if (wouldBe > existing.hardCap) {
        return reply.status(409).send({
          error: API_ERROR_CODES.HARD_CAP_EXCEEDED,
          message: `Locking would accept ${wouldBe} requirements, exceeding hard cap ${existing.hardCap}.`,
          details: { cap: existing.hardCap, wouldBe },
        });
      }

      const updated = await runSerializable(app.prisma, async (tx) => {
        const toTransition = children
          .filter((c) => c.status === 'review')
          .map((c) => c.id);
        await cascadeReqStatus(tx, toTransition, {
          targetFn: transitionOnLock,
          reason: 'auto: milestone locked',
          userId: req.userId!,
        });

        return tx.milestone.update({
          where: { id },
          data: { locked: true, lockedAt: new Date() },
        });
      });

      return updated;
    },
  );

  // POST /projects/:projectId/milestones/:id/unlock — unlock milestone
  app.post(
    '/projects/:projectId/milestones/:id/unlock',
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

      // Verify milestone exists and belongs to this project
      const existing = await app.prisma.milestone.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Milestone not found' });

      const updated = await runSerializable(app.prisma, async (tx) => {
        const cascadeChildren = await tx.requirement.findMany({
          where: { milestoneId: id, status: 'accepted', lockedAt: null },
          select: { id: true },
        });

        await cascadeReqStatus(
          tx,
          cascadeChildren.map((c) => c.id),
          {
            targetFn: transitionOnUnlock,
            reason: 'auto: milestone unlocked',
            userId: req.userId!,
          },
        );

        return tx.milestone.update({
          where: { id },
          data: { locked: false, lockedAt: null },
        });
      });

      return updated;
    },
  );
}
