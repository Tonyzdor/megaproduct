import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';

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

      // Hard cap enforcement: count accepted requirements in this milestone
      const acceptedCount = await app.prisma.requirement.count({
        where: { milestoneId: id, status: 'accepted' },
      });

      if (acceptedCount > existing.hardCap) {
        return reply.status(400).send({
          error: `Too many accepted requirements (${acceptedCount}) for hard cap (${existing.hardCap}). Remove some before locking.`,
        });
      }

      const updated = await app.prisma.milestone.update({
        where: { id },
        data: { locked: true, lockedAt: new Date() },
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

      const updated = await app.prisma.milestone.update({
        where: { id },
        data: { locked: false, lockedAt: null },
      });

      return updated;
    },
  );
}
