import type { FastifyInstance, FastifyReply } from 'fastify';
import type { Project } from '@prisma/client';

export type AuthzError = 'not_found' | 'forbidden';

export async function getOwnedProject(
  app: FastifyInstance,
  projectId: string,
  userId: string,
): Promise<
  | { project: Project; error: null }
  | { project: null; error: AuthzError }
> {
  const project = await app.prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return { project: null, error: 'not_found' };
  if (project.ownerId !== userId) return { project: null, error: 'forbidden' };
  return { project, error: null };
}

export function respondWithAuthError(reply: FastifyReply, error: AuthzError): FastifyReply {
  if (error === 'not_found') {
    return reply.status(404).send({ error: 'Project not found' });
  }
  return reply.status(403).send({ error: 'Forbidden' });
}
