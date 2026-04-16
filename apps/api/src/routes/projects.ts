import type { FastifyInstance } from 'fastify';
import type { Prisma } from '@prisma/client';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';

const createProjectBody = z.object({
  name: z.string().min(1).max(255),
  description: z.string().max(2000).optional(),
});

const updateProjectBody = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().max(2000).optional(),
  settings: z.record(z.unknown()).optional(),
});

async function getOwnedProject(
  app: FastifyInstance,
  projectId: string,
  userId: string,
) {
  const project = await app.prisma.project.findUnique({
    where: { id: projectId },
  });

  if (!project) return { project: null, error: 'not_found' as const };
  if (project.ownerId !== userId) return { project: null, error: 'forbidden' as const };
  return { project, error: null };
}

export async function projectRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  // GET /projects — list current user's projects
  app.get('/projects', async (req) => {
    const projects = await app.prisma.project.findMany({
      where: { ownerId: req.userId },
      include: { _count: { select: { requirements: true, milestones: true } } },
      orderBy: { updatedAt: 'desc' },
    });
    return projects;
  });

  // POST /projects — create project
  app.post('/projects', async (req, reply) => {
    const body = createProjectBody.parse(req.body);
    const project = await app.prisma.project.create({
      data: {
        name: body.name,
        description: body.description,
        ownerId: req.userId!,
      },
    });
    return reply.status(201).send(project);
  });

  // GET /projects/:id — get project with milestones and requirement summary
  app.get('/projects/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const { project, error } = await getOwnedProject(app, id, req.userId!);

    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const full = await app.prisma.project.findUnique({
      where: { id },
      include: {
        milestones: { orderBy: { orderIndex: 'asc' } },
        _count: { select: { requirements: true } },
      },
    });
    return full;
  });

  // PATCH /projects/:id — update project
  app.patch('/projects/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const { error } = await getOwnedProject(app, id, req.userId!);

    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const body = updateProjectBody.parse(req.body);
    const updated = await app.prisma.project.update({
      where: { id },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.settings !== undefined && { settings: body.settings as Prisma.InputJsonValue }),
      },
    });
    return updated;
  });

  // DELETE /projects/:id — delete project
  app.delete('/projects/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const { error } = await getOwnedProject(app, id, req.userId!);

    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    await app.prisma.project.delete({ where: { id } });
    return { ok: true };
  });
}
