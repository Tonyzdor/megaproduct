import { useState } from 'react';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';
import { ConfirmDialog } from '../ConfirmDialog';
import { errorMessage } from '../../lib/errors';
import {
  useGuestLinks,
  useCreateGuestLink,
  useRevokeGuestLink,
  type ViewScope,
} from './useExportData';

interface Props {
  projectId: string;
}

export function SharePanel({ projectId }: Props) {
  const { data: links, error } = useGuestLinks(projectId);
  const create = useCreateGuestLink(projectId);
  const revoke = useRevokeGuestLink(projectId);
  const [scope, setScope] = useState<ViewScope>('locked_only');
  const [toRevoke, setToRevoke] = useState<string | null>(null);

  const copyLink = async (url: string) => {
    await navigator.clipboard.writeText(url);
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
          View scope for new link
        </label>
        <select
          value={scope}
          onChange={(e) => setScope(e.target.value as ViewScope)}
          className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200"
        >
          <option value="locked_only">Locked only — accepted + rejected from locked milestones</option>
          <option value="all_with_status">All with status (except archived)</option>
        </select>
      </div>
      <Button
        variant="primary"
        onClick={() => create.mutate({ viewScope: scope })}
        disabled={create.isPending}
      >
        {create.isPending ? 'Creating…' : 'Create guest link'}
      </Button>
      {(error || create.error || revoke.error) && (
        <ErrorBanner
          kind="error"
          message={errorMessage(error ?? create.error ?? revoke.error)}
        />
      )}
      <div className="flex flex-col gap-2">
        {(links ?? []).map((l) => (
          <div key={l.id} className="rounded border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200">
            <div className="mb-1 flex items-center justify-between">
              <span className="truncate font-mono text-xs text-violet-300">{l.url}</span>
              <span className="shrink-0 pl-2 text-xs text-slate-500">{l.viewCount} views</span>
            </div>
            <div className="mb-2 text-xs text-slate-500">{l.viewScope}</div>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => copyLink(l.url)}>Copy</Button>
              <Button size="sm" variant="danger" onClick={() => setToRevoke(l.id)}>Revoke</Button>
            </div>
          </div>
        ))}
        {links && links.length === 0 && (
          <div className="rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500">
            No guest links yet.
          </div>
        )}
      </div>
      <ConfirmDialog
        open={!!toRevoke}
        title="Revoke guest link?"
        message="Anyone holding this link will lose access immediately."
        confirmLabel="Revoke"
        onConfirm={() => {
          const id = toRevoke;
          setToRevoke(null);
          if (id) revoke.mutate(id);
        }}
        onCancel={() => setToRevoke(null)}
      />
    </div>
  );
}
