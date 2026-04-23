import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createMilestone } from '../lib/api';
import { Button } from './Button';
import { ErrorBanner } from './ErrorBanner';

interface Props {
  projectId: string;
  onSuccess: (milestoneId: string) => void;
  onCancel: () => void;
}

export function MilestoneCreateForm({ projectId, onSuccess, onCancel }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [hardCap, setHardCap] = useState(7);
  const [targetDate, setTargetDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: () =>
      createMilestone(projectId, {
        name: name.trim(),
        ...(description.trim() && { description: description.trim() }),
        ...(hardCap !== 7 && { hardCap }),
        ...(targetDate && { targetDate: new Date(targetDate).toISOString() }),
      }),
    onSuccess: (milestone) => {
      qc.invalidateQueries({ queryKey: ['milestones', projectId] });
      onSuccess(milestone.id);
    },
    onError: (err: Error) => setError(err.message || 'Create failed'),
  });

  const canSubmit = name.trim().length > 0 && !mutation.isPending;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) {
          setError(null);
          mutation.mutate();
        }
      }}
      className="flex flex-col gap-4 p-4"
    >
      {error && (
        <ErrorBanner kind="error" message={error} onDismiss={() => setError(null)} />
      )}

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Name *
        </span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. MVP, Beta, Q2 Release"
          maxLength={255}
          required
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Description
        </span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="Optional context for this batch of work"
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
        />
      </label>

      <div className="flex gap-3">
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Hard cap
          </span>
          <input
            type="number"
            min={1}
            value={hardCap}
            onChange={(e) => setHardCap(Math.max(1, Number(e.target.value) || 1))}
            className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
          />
          <span className="text-xs text-slate-500">
            Max accepted reqs. Default 7 (Miller's law).
          </span>
        </label>

        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Target date
          </span>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
          />
          <span className="text-xs text-slate-500">Optional deadline</span>
        </label>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-800 pt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={!canSubmit}>
          {mutation.isPending ? 'Creating\u2026' : 'Create milestone'}
        </Button>
      </div>
    </form>
  );
}
