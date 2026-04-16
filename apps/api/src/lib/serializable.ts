import { Prisma } from '@prisma/client';
import type { PrismaClient } from '@prisma/client';

// Postgres Serializable isolation can throw 40001 (Prisma P2034) under contention.
// Prisma does not auto-retry, so wrap Serializable txns with a small retry loop.
// Budget sized to tolerate cross-route contention with writeRequirementVersion, which
// also runs Serializable over the same RequirementVersion table.
export const MAX_SERIALIZABLE_ATTEMPTS = 8;

/**
 * Runs `fn` inside a Serializable $transaction, retrying on P2034 (serialization
 * failure) up to MAX_SERIALIZABLE_ATTEMPTS times with exponential-jitter backoff.
 * Any non-retryable error propagates on first throw.
 */
export async function runSerializable<T>(
  prisma: PrismaClient,
  fn: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  for (let attempt = 1; attempt <= MAX_SERIALIZABLE_ATTEMPTS; attempt++) {
    try {
      return await prisma.$transaction(fn, { isolationLevel: 'Serializable' });
    } catch (e) {
      const isRetryable =
        e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2034';
      if (!isRetryable || attempt === MAX_SERIALIZABLE_ATTEMPTS) throw e;
      // Exponential backoff with jitter to avoid thundering-herd re-collision.
      const delayMs = Math.floor(Math.random() * (1 << (attempt - 1)) * 5);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  // Unreachable: either a successful return or the final-attempt throw above.
  throw new Error('runSerializable exhausted retries without throwing');
}
