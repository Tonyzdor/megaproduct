import { useState, useEffect } from 'react';
import type { RequirementFull } from '../../lib/types';

interface Props {
  requirement: RequirementFull;
  isLocked: boolean;
  onSave: (description: string) => void;
}

export function ReqBody({ requirement, isLocked, onSave }: Props) {
  const [desc, setDesc] = useState(requirement.description ?? '');
  useEffect(() => setDesc(requirement.description ?? ''), [requirement.description]);

  const saveDesc = () => {
    if (desc !== (requirement.description ?? '')) onSave(desc);
  };

  return (
    <div className="p-4">
      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
        Description
      </label>
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        onBlur={saveDesc}
        disabled={isLocked}
        rows={8}
        placeholder="Describe the requirement…"
        className="w-full rounded border border-slate-800 bg-slate-950 p-2 text-sm text-slate-200 outline-none focus:border-violet-500 disabled:opacity-60"
      />
    </div>
  );
}
