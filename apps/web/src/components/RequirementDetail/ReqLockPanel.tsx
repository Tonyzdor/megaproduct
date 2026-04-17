import { useState } from 'react';
import { LOCK_GATE_ALLOWED } from '@megaproduct/shared';
import type { RequirementFull } from '../../lib/types';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';

interface Props {
  requirement: RequirementFull;
  onLock: () => Promise<void>;
  onUnlock: () => Promise<void>;
}

// Turn a structured API error body (as thrown by parseLockResponse in lib/api)
// into a user-facing message. Each known error code surfaces its useful details.
function formatLockError(err: unknown, fallback: string): string {
  if (!err || typeof err !== 'object') {
    return err instanceof Error ? err.message : fallback;
  }
  const body = err as {
    error?: string;
    message?: string;
    details?: Record<string, unknown>;
  };
  const msg = body.message ?? fallback;
  if (body.error === 'not_lockable_status' && typeof body.details?.status === 'string') {
    return `${msg} (status: ${body.details.status})`;
  }
  if (body.error === 'requirement_locked' && typeof body.details?.unlockHint === 'string') {
    return `${msg}\n${body.details.unlockHint}`;
  }
  if (body.error === 'invalid_status_transition') {
    const allowed = Array.isArray(body.details?.allowed)
      ? (body.details.allowed as string[]).join(', ')
      : '';
    return allowed ? `${msg}\nAllowed: ${allowed}` : msg;
  }
  return msg;
}

export function ReqLockPanel({ requirement, onLock, onUnlock }: Props) {
  const [err, setErr] = useState<string | null>(null);
  const individuallyLocked = requirement.lockedAt != null && !requirement.milestone?.locked;
  const milestoneLocked = requirement.milestone?.locked === true && !individuallyLocked;
  const canLock = (LOCK_GATE_ALLOWED as readonly string[]).includes(requirement.status);
  const locked = requirement.isLocked ?? false;

  const action = async (fn: () => Promise<void>, fallback: string) => {
    setErr(null);
    try {
      await fn();
    } catch (e) {
      setErr(formatLockError(e, fallback));
    }
  };

  return (
    <div className="border-t border-slate-800 p-4">
      {err && (
        <div className="mb-2 whitespace-pre-wrap">
          <ErrorBanner kind="error" message={err} onDismiss={() => setErr(null)} />
        </div>
      )}
      {milestoneLocked && (
        <div className="mb-2">
          <ErrorBanner
            kind="info"
            message="Locked via milestone. Unlock the milestone first to unlock this requirement."
          />
        </div>
      )}
      {!locked ? (
        <Button
          variant="secondary"
          onClick={() => action(onLock, 'Lock failed')}
          disabled={!canLock || milestoneLocked}
          title={canLock ? 'Lock scope — prevents edits' : 'Move to review first'}
        >
          Lock requirement
        </Button>
      ) : individuallyLocked ? (
        <Button
          variant="secondary"
          onClick={() => action(onUnlock, 'Unlock failed')}
        >
          Unlock requirement
        </Button>
      ) : null}
    </div>
  );
}
