import type { PrismaClient, Prisma, Requirement } from '@prisma/client';

const MAX_RETRIES = 8;

type Db = PrismaClient | Prisma.TransactionClient;

function isFullClient(db: Db): db is PrismaClient {
  return '$transaction' in db && typeof (db as PrismaClient).$transaction === 'function';
}

async function writeVersionRow(
  db: Db,
  requirementId: string,
  changedById: string,
  changeReason: string | null,
  snapshot: Requirement,
  changedBy: string,
): Promise<void> {
  const last = await db.requirementVersion.findFirst({
    where: { requirementId },
    orderBy: { versionNumber: 'desc' },
    select: { versionNumber: true },
  });
  const nextVersion = (last?.versionNumber ?? 0) + 1;
  await db.requirementVersion.create({
    data: {
      requirementId,
      versionNumber: nextVersion,
      snapshot: JSON.parse(JSON.stringify(snapshot)),
      changedBy,
      changedById,
      changeReason,
    },
  });
}

/**
 * Writes a new RequirementVersion row. If called with a PrismaClient, wraps in
 * its own Serializable transaction with P2034 retry. If called with an existing
 * TransactionClient (inside a caller-owned tx), just performs the write —
 * retries are the caller's responsibility.
 */
export async function writeRequirementVersion(
  db: Db,
  requirementId: string,
  changedById: string,
  changeReason: string | null,
  snapshot: Requirement,
  changedBy: string = 'user',
): Promise<void> {
  if (!isFullClient(db)) {
    await writeVersionRow(db, requirementId, changedById, changeReason, snapshot, changedBy);
    return;
  }

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      await db.$transaction(
        (tx) => writeVersionRow(tx, requirementId, changedById, changeReason, snapshot, changedBy),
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
