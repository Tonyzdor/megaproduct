import { useState, useEffect } from 'react';
import type { RequirementFull, Priority } from '../../lib/types';
import { PRIORITY_CONFIG } from '@megaproduct/shared';
import { LockedHint } from './LockedHint';

interface Props {
  requirement: RequirementFull;
  isLocked: boolean;
  milestones: Array<{ id: string; name: string }>;
  onSave: (patch: { priority?: Priority; milestoneId?: string | null; tags?: string[] }) => void;
}

const PRIORITIES: Priority[] = ['must', 'should', 'could', 'wont'];

export function ReqMeta({ requirement, isLocked, milestones, onSave }: Props) {
  const [tagsInput, setTagsInput] = useState(requirement.tags.join(', '));
  useEffect(() => setTagsInput(requirement.tags.join(', ')), [requirement.tags]);

  const saveTags = () => {
    const next = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);
    const current = requirement.tags;
    const changed = next.length !== current.length || next.some((t, i) => t !== current[i]);
    if (changed) onSave({ tags: next });
  };

  return (
    <div className="grid grid-cols-2 gap-4 border-t border-slate-800 p-4">
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          Priority
        </label>
        <LockedHint when={isLocked} fullWidth>
          <select
            value={requirement.priority}
            onChange={(e) => onSave({ priority: e.target.value as Priority })}
            disabled={isLocked}
            aria-label="Requirement priority"
            className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200 disabled:opacity-60"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
            ))}
          </select>
        </LockedHint>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          Milestone
        </label>
        <LockedHint when={isLocked} fullWidth>
          <select
            value={requirement.milestoneId ?? ''}
            onChange={(e) => onSave({ milestoneId: e.target.value || null })}
            disabled={isLocked}
            aria-label="Requirement milestone"
            className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200 disabled:opacity-60"
          >
            <option value="">— none —</option>
            {milestones.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </LockedHint>
      </div>
      <div className="col-span-2">
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          Tags
        </label>
        <LockedHint when={isLocked} fullWidth>
          <input
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            onBlur={saveTags}
            disabled={isLocked}
            placeholder="frontend, graph, bug"
            aria-label="Requirement tags"
            className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200 outline-none focus:border-violet-500 disabled:opacity-60"
          />
        </LockedHint>
      </div>
    </div>
  );
}
