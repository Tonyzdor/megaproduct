import type { RequirementFull, RequirementEdge, EdgeType } from '../../lib/types';
import { EDGE_CONFIG } from '@megaproduct/shared';

interface Props {
  requirement: RequirementFull;
  onSelect?: (id: string) => void;
}

export function ReqDependencies({ requirement, onSelect }: Props) {
  const outgoing = requirement.edgesFrom ?? [];
  const incoming = requirement.edgesTo ?? [];
  if (outgoing.length === 0 && incoming.length === 0) return null;

  return (
    <div className="border-t border-slate-800 p-4">
      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
        Dependencies
      </label>
      <div className="space-y-3">
        <Section label="Outgoing" edges={outgoing} pick={(e) => e.toReq} onSelect={onSelect} />
        <Section label="Incoming" edges={incoming} pick={(e) => e.fromReq} onSelect={onSelect} />
      </div>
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
          const meta = EDGE_CONFIG[e.type as EdgeType] ?? { label: e.type, hex: '#64748B' };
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
                <span className="truncate text-slate-300">{ref?.title ?? '(unknown)'}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
