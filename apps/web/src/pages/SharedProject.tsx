import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// --- Types ---

interface MilestoneInfo {
  id: string;
  name: string;
  locked: boolean;
}

interface Requirement {
  id: string;
  title: string;
  status: string;
  priority: string;
  milestoneId: string | null;
  milestone: MilestoneInfo | null;
}

interface Edge {
  id: string;
  fromReqId: string;
  toReqId: string;
  type: string;
}

interface SharedProjectData {
  projectName: string;
  ownerName: string;
  viewScope: 'locked_only' | 'all_with_status';
  requirements: Requirement[];
  edges: Edge[];
}

// --- Status config ---

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  draft: { label: 'Draft', color: 'bg-slate-500' },
  active: { label: 'Active', color: 'bg-violet-400' },
  in_progress: { label: 'In Progress', color: 'bg-amber-500' },
  review: { label: 'In Review', color: 'bg-indigo-400' },
  accepted: { label: 'Accepted', color: 'bg-green-500' },
  rejected: { label: 'Rejected', color: 'bg-red-400' },
  archived: { label: 'Archived', color: 'bg-slate-600' },
};

const PRIORITY_CONFIG: Record<string, { label: string; color: string }> = {
  must: { label: 'Must', color: 'text-red-400' },
  should: { label: 'Should', color: 'text-amber-400' },
  could: { label: 'Could', color: 'text-blue-400' },
  wont: { label: "Won't", color: 'text-slate-500' },
};

// --- Component ---

export function SharedProject() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<SharedProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ status: number; message: string } | null>(null);

  useEffect(() => {
    if (!slug) return;

    async function fetchShared() {
      try {
        const res = await fetch(`/api/shared/${slug}`, {
          credentials: 'include',
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({ error: 'Unknown error' }));
          setError({ status: res.status, message: body.error ?? 'Failed to load' });
          return;
        }

        const json = await res.json() as SharedProjectData;
        setData(json);
      } catch {
        setError({ status: 0, message: 'Network error — could not load shared project' });
      } finally {
        setLoading(false);
      }
    }

    void fetchShared();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-center px-4">
        <div className="mb-2 text-4xl font-bold text-slate-300">
          {error.status === 410 ? '410' : error.status === 404 ? '404' : 'Error'}
        </div>
        <div className="text-slate-400 mb-1">
          {error.status === 410
            ? 'This shared link has expired.'
            : error.status === 404
              ? 'This shared link does not exist.'
              : error.message}
        </div>
        <div className="text-sm text-slate-600 mt-4">Powered by megaProduct</div>
      </div>
    );
  }

  if (!data) return null;

  const { projectName, ownerName, requirements, edges } = data;

  // Progress
  const total = requirements.length;
  const accepted = requirements.filter((r) => r.status === 'accepted').length;
  const progressPct = total > 0 ? Math.round((accepted / total) * 100) : 0;

  // Group by milestone
  const milestoneMap = new Map<string, { name: string; reqs: Requirement[] }>();
  const noMilestone: Requirement[] = [];

  for (const req of requirements) {
    if (req.milestone) {
      const key = req.milestone.id;
      if (!milestoneMap.has(key)) {
        milestoneMap.set(key, { name: req.milestone.name, reqs: [] });
      }
      milestoneMap.get(key)!.reqs.push(req);
    } else {
      noMilestone.push(req);
    }
  }

  // Build edge count map for summary
  const edgeCountMap = new Map<string, number>();
  for (const e of edges) {
    edgeCountMap.set(e.fromReqId, (edgeCountMap.get(e.fromReqId) ?? 0) + 1);
    edgeCountMap.set(e.toReqId, (edgeCountMap.get(e.toReqId) ?? 0) + 1);
  }

  function ReqRow({ req }: { req: Requirement }) {
    const status = STATUS_CONFIG[req.status] ?? { label: req.status, color: 'bg-slate-500' };
    const priority = PRIORITY_CONFIG[req.priority] ?? { label: req.priority, color: 'text-slate-400' };
    const linkCount = edgeCountMap.get(req.id) ?? 0;

    return (
      <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
        {/* Status dot */}
        <span className={`h-2 w-2 shrink-0 rounded-full ${status.color}`} />

        {/* Title */}
        <span className="flex-1 text-sm text-slate-200">{req.title}</span>

        {/* Priority */}
        <span className={`text-xs font-medium ${priority.color}`}>{priority.label}</span>

        {/* Status badge */}
        <span className={`rounded px-2 py-0.5 text-xs font-medium text-white ${status.color}`}>
          {status.label}
        </span>

        {/* Links count */}
        {linkCount > 0 && (
          <span className="text-xs text-slate-600">{linkCount} link{linkCount > 1 ? 's' : ''}</span>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pb-16">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900 px-4 py-5">
        <div className="mx-auto max-w-3xl">
          <div className="mb-1 text-xs font-medium uppercase tracking-widest text-slate-500">
            Shared project
          </div>
          <h1 className="text-2xl font-bold text-white">{projectName}</h1>
          <p className="mt-1 text-sm text-slate-400">
            Shared by {ownerName}
          </p>
        </div>
      </header>

      {/* Progress */}
      <div className="border-b border-slate-800 bg-slate-900 px-4 py-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
            <span>{accepted} of {total} accepted</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-green-500 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Requirements grouped by milestone */}
      <main className="mx-auto max-w-3xl px-4 py-6 space-y-8">
        {milestoneMap.size === 0 && noMilestone.length === 0 && (
          <div className="text-center text-slate-500 py-12 text-sm">
            No requirements to display.
          </div>
        )}

        {[...milestoneMap.entries()].map(([milestoneId, { name, reqs }]) => (
          <section key={milestoneId}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              {name}
            </h2>
            <div className="space-y-2">
              {reqs.map((req) => (
                <ReqRow key={req.id} req={req} />
              ))}
            </div>
          </section>
        ))}

        {noMilestone.length > 0 && (
          <section>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              No milestone
            </h2>
            <div className="space-y-2">
              {noMilestone.map((req) => (
                <ReqRow key={req.id} req={req} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 inset-x-0 border-t border-slate-800 bg-slate-950 py-3 text-center text-xs text-slate-600">
        Powered by megaProduct
      </footer>
    </div>
  );
}
