import type { PrismaClient, Requirement } from '@prisma/client';

const MAX_RETRIES = 8;

export async function writeRequirementVersion(
  prisma: PrismaClient,
  requirementId: string,
  changedById: string,
  changeReason: string | null,
  snapshot: Requirement,
  changedBy: string = 'user',
): Promise<void> {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      await prisma.$transaction(
        async (tx) => {
          const last = await tx.requirementVersion.findFirst({
            where: { requirementId },
            orderBy: { versionNumber: 'desc' },
            select: { versionNumber: true },
          });
          const nextVersion = (last?.versionNumber ?? 0) + 1;
          await tx.requirementVersion.create({
            data: {
              requirementId,
              versionNumber: nextVersion,
              snapshot: JSON.parse(JSON.stringify(snapshot)),
              changedBy,
              changedById,
              changeReason,
            },
          });
        },
        { isolationLevel: 'Serializable' },
      );
      return;
    } catch (e) {
      const code = (e as { code?: string } | null)?.code;
      if (code === 'P2034' && attempt < MAX_RETRIES - 1) {
        // Exponential backoff with jitter to avoid thundering-herd re-collision.
        const delayMs = Math.floor(Math.random() * (1 << attempt) * 5);
        await new Promise((r) => setTimeout(r, delayMs));
        continue;
      }
      throw e;
    }
  }
}
