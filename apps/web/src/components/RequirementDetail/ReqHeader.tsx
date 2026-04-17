import { useState, useEffect } from 'react';
import type { RequirementFull, RequirementStatus } from '../../lib/types';
import { STATUS_CONFIG, REQUIREMENT_STATUSES } from '@megaproduct/shared';
import { Button } from '../Button';
import { LockedHint } from './LockedHint';

interface Props {
  requirement: RequirementFull;
  isLocked: boolean;
  onClose: () => void;
  onSave: (patch: { title?: string; status?: RequirementStatus }) => void;
}

// 'accepted' is reached only via the Lock action; hide it from the manual menu.
const EDITABLE_STATUSES = REQUIREMENT_STATUSES.filter(
  (s) => s !== 'accepted',
) as readonly RequirementStatus[];

export function ReqHeader({ requirement, isLocked, onClose, onSave }: Props) {
  const [title, setTitle] = useState(requirement.title);
  useEffect(() => setTitle(requirement.title), [requirement.title]);

  const saveTitle = () => {
    const trimmed = title.trim();
    if (trimmed && trimmed !== requirement.title) onSave({ title: trimmed });
  };

  return (
    <div className="flex items-start gap-3 border-b border-slate-800 p-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={saveTitle}
        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
        disabled={isLocked}
        aria-label={isLocked ? 'Requirement title (locked)' : 'Requirement title'}
        className="flex-1 bg-transparent text-lg font-semibold text-white outline-none disabled:opacity-60"
      />
      <LockedHint when={isLocked}>
        <select
          value={requirement.status}
          onChange={(e) => onSave({ status: e.target.value as RequirementStatus })}
          disabled={isLocked}
          aria-label="Requirement status"
          className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200 disabled:opacity-60"
        >
          {EDITABLE_STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
          ))}
        </select>
      </LockedHint>
      <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close detail">
        Close
      </Button>
    </div>
  );
}
