import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { requireAuth } from '../plugins/auth-guard.js';
import { assertNotLocked } from '../lib/requirement.js';
import { respondWithLockError } from '../plugins/lock-guard.js';

// --- Zod schemas ---

const edgeTypeEnum = z.enum([
  'parent_of',
  'depends_on',
  'blocks',
  'relates_to',
  'conflicts_with',
  'refines',
]);

const createEdgeBody = z.object({
  fromReqId: z.string().min(1),
  toReqId: z.string().min(1),
  type: edgeTypeEnum,
  description: z.string().max(2000).optional(),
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

/**
 * Cycle detection for depends_on edges.
 * Uses BFS from toReqId following depends_on edges to check
 * if we can reach fromReqId. If so, adding this edge would create a cycle.
 */
async function wouldCreateCycle(
  app: FastifyInstance,
  projectId: string,
  fromReqId: string,
  toReqId: string,
): Promise<boolean> {
  // Self-referencing edge is always a cycle
  if (fromReqId === toReqId) return true;

  const visited = new Set<string>();
  const queue: string[] = [toReqId];

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current === fromReqId) return true;
    if (visited.has(current)) continue;
    visited.add(current);

    // Follow outgoing depends_on edges from current node
    const outgoingEdges = await app.prisma.edge.findMany({
      where: {
        projectId,
        fromReqId: current,
        type: 'depends_on',
      },
      select: { toReqId: true },
    });

    for (const edge of outgoingEdges) {
      if (!visited.has(edge.toReqId)) {
        queue.push(edge.toReqId);
      }
    }
  }

  return false;
}

// --- Routes ---

export async function edgeRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  // GET /projects/:projectId/edges — list all edges for project
  app.get(
    '/projects/:projectId/edges',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const edges = await app.prisma.edge.findMany({
        where: { projectId },
        include: {
          fromReq: { select: { id: true, title: true, status: true } },
          toReq: { select: { id: true, title: true, status: true } },
        },
        orderBy: { createdAt: 'desc' },
      });

      return edges;
    },
  );

  // POST /projects/:projectId/edges — create edge
  app.post(
    '/projects/:projectId/edges',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const body = createEdgeBody.parse(req.body);

      // Validate both requirements belong to this project
      const [fromReq, toReq] = await Promise.all([
        app.prisma.requirement.findUnique({
          where: { id: body.fromReqId },
          select: { id: true, projectId: true },
        }),
        app.prisma.requirement.findUnique({
          where: { id: body.toReqId },
          select: { id: true, projectId: true },
        }),
      ]);

      if (!fromReq || fromReq.projectId !== projectId)
        return reply
          .status(400)
          .send({ error: 'fromReqId does not belong to this project' });
      if (!toReq || toReq.projectId !== projectId)
        return reply
          .status(400)
          .send({ error: 'toReqId does not belong to this project' });

      // Cycle detection for depends_on edges
      if (body.type === 'depends_on') {
        const hasCycle = await wouldCreateCycle(
          app,
          projectId,
          body.fromReqId,
          body.toReqId,
        );
        if (hasCycle) {
          return reply
            .status(400)
            .send({ error: 'Circular dependency detected' });
        }
      }

      const fromReqFull = await app.prisma.requirement.findUnique({
        where: { id: body.fromReqId }, include: { milestone: true },
      });
      const toReqFull = await app.prisma.requirement.findUnique({
        where: { id: body.toReqId }, include: { milestone: true },
      });
      try {
        if (fromReqFull) assertNotLocked(fromReqFull);
        if (toReqFull) assertNotLocked(toReqFull);
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }

      const edge = await app.prisma.edge.create({
        data: {
          projectId,
          fromReqId: body.fromReqId,
          toReqId: body.toReqId,
          type: body.type,
          description: body.description,
        },
      });

      return reply.status(201).send(edge);
    },
  );

  // DELETE /projects/:projectId/edges/:id — delete edge
  app.delete(
    '/projects/:projectId/edges/:id',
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

      // Verify edge exists and belongs to this project
      const existing = await app.prisma.edge.findUnique({
        where: { id },
      });
      if (!existing || existing.projectId !== projectId)
        return reply.status(404).send({ error: 'Edge not found' });

      const fromReq = await app.prisma.requirement.findUnique({
        where: { id: existing.fromReqId }, include: { milestone: true },
      });
      const toReq = await app.prisma.requirement.findUnique({
        where: { id: existing.toReqId }, include: { milestone: true },
      });
      try {
        if (fromReq) assertNotLocked(fromReq);
        if (toReq) assertNotLocked(toReq);
      } catch (e) {
        if (respondWithLockError(reply, e)) return;
        throw e;
      }

      await app.prisma.edge.delete({ where: { id } });
      return { ok: true };
    },
  );
}
