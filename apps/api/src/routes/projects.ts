import type { FastifyInstance } from 'fastify';
import type { Prisma } from '@prisma/client';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';
import { getOwnedProject, respondWithAuthError } from '../lib/authz.js';
import { parseParams, respondValidationError } from '../lib/validate.js';

const createProjectBody = z.object({
  name: z.string().min(1).max(255),
  description: z.string().max(2000).optional(),
});

const updateProjectBody = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().max(2000).optional(),
  settings: z.record(z.unknown()).optional(),
});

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
    const parsedParams = parseParams(req, z.object({ id: z.string().min(1) }));
    if (!parsedParams.ok) return respondValidationError(reply, parsedParams.error);
    const { id } = parsedParams.data;
    // Inline auth: needs findUnique with includes (milestones + _count);
    // uses respondWithAuthError for consistent error shape.
    const project = await app.prisma.project.findUnique({
      where: { id },
      include: {
        milestones: { orderBy: { orderIndex: 'asc' } },
        _count: { select: { requirements: true } },
      },
    });

    if (!project) return respondWithAuthError(reply, 'not_found');
    if (project.ownerId !== req.userId) return respondWithAuthError(reply, 'forbidden');
    return project;
  });

  // PATCH /projects/:id — update project
  app.patch('/projects/:id', async (req, reply) => {
    const parsedParams = parseParams(req, z.object({ id: z.string().min(1) }));
    if (!parsedParams.ok) return respondValidationError(reply, parsedParams.error);
    const { id } = parsedParams.data;
    const authz = await getOwnedProject(app, id, req.userId!);
    if (authz.error) return respondWithAuthError(reply, authz.error);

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
    const parsedParams = parseParams(req, z.object({ id: z.string().min(1) }));
    if (!parsedParams.ok) return respondValidationError(reply, parsedParams.error);
    const { id } = parsedParams.data;
    const authz = await getOwnedProject(app, id, req.userId!);
    if (authz.error) return respondWithAuthError(reply, authz.error);

    await app.prisma.project.delete({ where: { id } });
    return { ok: true };
  });
}
