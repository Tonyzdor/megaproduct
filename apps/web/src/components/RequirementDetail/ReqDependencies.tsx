import { useState } from 'react';
import { EDGE_CONFIG } from '@megaproduct/shared';
import type {
  RequirementFull,
  RequirementEdge,
  RequirementListItem,
  EdgeType,
} from '../../lib/types';
import { isFlagEnabled } from '../../lib/feature-flags';
import { Drawer } from '../Drawer';
import { EdgeCreateForm } from './EdgeCreateForm';

interface Props {
  requirement: RequirementFull;
  projectId: string;
  requirements: RequirementListItem[];
  onSelect?: (id: string) => void;
}

export function ReqDependencies({
  requirement,
  projectId,
  requirements,
  onSelect,
}: Props) {
  const [createOpen, setCreateOpen] = useState(false);
  const outgoing = requirement.edgesFrom ?? [];
  const incoming = requirement.edgesTo ?? [];
  const hasAny = outgoing.length > 0 || incoming.length > 0;
  const createEnabled = isFlagEnabled('ff_edge_create_ui');
  const canAdd = createEnabled && !requirement.isLocked;

  return (
    <div className="border-t border-slate-800 p-4">
      <div className="mb-2 flex items-center justify-between">
        <label className="block text-xs font-medium uppercase tracking-wider text-slate-500">
          Dependencies
        </label>
        {canAdd && (
          <button
            onClick={() => setCreateOpen(true)}
            className="text-xs text-slate-400 hover:text-white"
          >
            + Add dependency
          </button>
        )}
      </div>

      {hasAny ? (
        <div className="space-y-3">
          <Section
            label="Outgoing"
            edges={outgoing}
            pick={(e) => e.toReq}
            onSelect={onSelect}
          />
          <Section
            label="Incoming"
            edges={incoming}
            pick={(e) => e.fromReq}
            onSelect={onSelect}
          />
        </div>
      ) : (
        <div className="rounded border border-dashed border-slate-700 px-3 py-4 text-center text-sm text-slate-500">
          {canAdd ? (
            <>
              No dependencies yet. Click{' '}
              <span className="text-slate-400">+ Add dependency</span> above.
            </>
          ) : (
            <>No dependencies yet.</>
          )}
        </div>
      )}

      {canAdd && (
        <Drawer
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          title="New dependency"
          width="md"
        >
          <EdgeCreateForm
            projectId={projectId}
            currentReq={requirement}
            requirements={requirements}
            onSuccess={() => setCreateOpen(false)}
            onCancel={() => setCreateOpen(false)}
          />
        </Drawer>
      )}
    </div>
  );
}

interface SectionProps {
  label: string;
  edges: RequirementEdge[];
  pick: (e: RequirementEdge) => { id: string; title: string } | undefined;
  onSelect?: (id: string) => void;
}

function Section({ label, edges, pick, onSelect }: SectionProps) {
  if (edges.length === 0) return null;
  return (
    <section>
      <div className="mb-1 text-[11px] text-slate-500">{label}</div>
      <ul className="space-y-1">
        {edges.map((e) => {
          const ref = pick(e);
          const meta = EDGE_CONFIG[e.type as EdgeType] ?? {
            label: e.type,
            hex: '#64748B',
          };
          const canNavigate = Boolean(ref?.id && onSelect);
          return (
            <li key={e.id} className="flex items-center gap-2 text-sm">
              <span
                className="rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider"
                style={{ backgroundColor: `${meta.hex}20`, color: meta.hex }}
              >
                {meta.label}
              </span>
              {canNavigate ? (
                <button
                  onClick={() => onSelect!(ref!.id)}
                  className="truncate text-left text-slate-300 hover:text-white"
                >
                  {ref!.title}
                </button>
              ) : (
                <span className="truncate text-slate-300">
                  {ref?.title ?? '(unknown)'}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
