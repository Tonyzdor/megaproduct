import { randomBytes } from 'crypto';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';
import { env } from '../env.js';

// --- Zod schemas ---

const createGuestLinkBody = z.object({
  viewScope: z.enum(['locked_only', 'all_with_status']).optional(),
  expiresAt: z.string().datetime().optional(),
});

// --- Helpers ---

function generateSlug(): string {
  return randomBytes(6).toString('base64url').slice(0, 8);
}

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

// --- Auth-protected routes: CRUD for guest links ---

export async function guestLinkRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  // POST /projects/:projectId/guest-links — create guest link
  app.post('/projects/:projectId/guest-links', async (req, reply) => {
    const { projectId } = req.params as { projectId: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);

    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const body = createGuestLinkBody.parse(req.body);

    // Generate unique slug with retry on collision
    let slug: string | null = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate = generateSlug();
      const existing = await app.prisma.guestLink.findUnique({ where: { slug: candidate } });
      if (!existing) {
        slug = candidate;
        break;
      }
    }
    if (!slug) {
      return reply.status(500).send({ error: 'Failed to generate unique slug' });
    }

    const guestLink = await app.prisma.guestLink.create({
      data: {
        projectId,
        slug,
        viewScope: body.viewScope ?? 'locked_only',
        expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
      },
    });

    const url = `${env.WEB_URL}/shared/${slug}`;

    return reply.status(201).send({ ...guestLink, url });
  });

  // GET /projects/:projectId/guest-links — list all guest links for project
  app.get('/projects/:projectId/guest-links', async (req, reply) => {
    const { projectId } = req.params as { projectId: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);

    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const links = await app.prisma.guestLink.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });

    return links.map((link) => ({
      ...link,
      url: `${env.WEB_URL}/shared/${link.slug}`,
    }));
  });

  // DELETE /projects/:projectId/guest-links/:id — revoke guest link
  app.delete('/projects/:projectId/guest-links/:id', async (req, reply) => {
    const { projectId, id } = req.params as { projectId: string; id: string };
    const { error } = await getOwnedProject(app, projectId, req.userId!);

    if (error === 'not_found') return reply.status(404).send({ error: 'Project not found' });
    if (error === 'forbidden') return reply.status(403).send({ error: 'Forbidden' });

    const existing = await app.prisma.guestLink.findUnique({ where: { id } });
    if (!existing || existing.projectId !== projectId) {
      return reply.status(404).send({ error: 'Guest link not found' });
    }

    await app.prisma.guestLink.delete({ where: { id } });
    return { ok: true };
  });
}

// --- Public route: no auth ---

export async function sharedRoutes(app: FastifyInstance) {
  // GET /shared/:slug — public endpoint, no auth
  app.get('/shared/:slug', async (req, reply) => {
    const { slug } = req.params as { slug: string };

    const guestLink = await app.prisma.guestLink.findUnique({
      where: { slug },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            owner: { select: { displayName: true, email: true } },
          },
        },
      },
    });

    if (!guestLink) {
      return reply.status(404).send({ error: 'Not found' });
    }

    // Check expiry before incrementing viewCount
    if (guestLink.expiresAt && guestLink.expiresAt < new Date()) {
      return reply.status(410).send({ error: 'This link has expired' });
    }

    // Increment viewCount atomically
    await app.prisma.guestLink.update({
      where: { id: guestLink.id },
      data: { viewCount: { increment: 1 } },
    });

    const projectId = guestLink.projectId;
    const viewScope = guestLink.viewScope;

    // Build requirement filter based on viewScope
    let requirementWhere: Record<string, unknown> = { projectId };

    if (viewScope === 'locked_only') {
      // Only accepted (active/completed) requirements in locked milestones
      requirementWhere = {
        projectId,
        status: { in: ['active', 'completed'] },
        milestone: { locked: true },
      };
    } else {
      // all_with_status: all non-archived requirements
      requirementWhere = {
        projectId,
        status: { not: 'archived' },
      };
    }

    const requirements = await app.prisma.requirement.findMany({
      where: requirementWhere,
      select: {
        id: true,
        title: true,
        status: true,
        priority: true,
        milestoneId: true,
        milestone: { select: { id: true, name: true, locked: true } },
      },
      orderBy: { createdAt: 'asc' },
    });

    // Collect requirement IDs for edge filtering
    const reqIds = new Set(requirements.map((r) => r.id));

    // Fetch only parent_of + depends_on edges between visible requirements
    const edges = await app.prisma.edge.findMany({
      where: {
        projectId,
        type: { in: ['parent_of', 'depends_on'] },
        fromReqId: { in: [...reqIds] },
        toReqId: { in: [...reqIds] },
      },
      select: {
        id: true,
        fromReqId: true,
        toReqId: true,
        type: true,
      },
    });

    const ownerName =
      guestLink.project.owner.displayName ?? guestLink.project.owner.email;

    return {
      projectName: guestLink.project.name,
      ownerName,
      viewScope,
      requirements,
      edges,
    };
  });
}
