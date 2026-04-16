import { useState, useCallback, useMemo } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../lib/api';
import { useAuth } from '../lib/auth';
import { RequirementList } from '../components/RequirementList';
import {
  RequirementDetail,
  type RequirementFull,
} from '../components/RequirementDetail';
import { MilestoneHeader } from '../components/MilestoneHeader';
import { GraphView, type GraphNode, type GraphEdge } from '../components/GraphView';
import { ViewToggle } from '../components/ViewToggle';
import { ExportPanel } from '../components/ExportPanel';

/* ---- Types matching API responses ---- */

interface MilestoneRef {
  id: string;
  name: string;
}

interface Milestone {
  id: string;
  name: string;
  description: string | null;
  hardCap: number;
  locked: boolean;
  lockedAt: string | null;
  targetDate: string | null;
  orderIndex: number;
  _count: { requirements: number };
}

interface Project {
  id: string;
  name: string;
  description: string | null;
  milestones: Milestone[];
  _count: { requirements: number };
}

interface Requirement {
  id: string;
  title: string;
  status: string;
  priority: string;
  milestoneId: string | null;
  milestone: MilestoneRef | null;
  updatedAt: string;
  isLocked?: boolean;
  lockedAt?: string | null;
}

/* ---- Page component ---- */

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, isLoading: authLoading, user, logout } = useAuth();
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);
  const [milestoneFilter, setMilestoneFilter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'graph'>('list');
  const [exportOpen, setExportOpen] = useState(false);

  const {
    data: project,
    isLoading: projectLoading,
    error: projectError,
  } = useQuery({
    queryKey: ['project', id],
    queryFn: () => apiFetch<Project>(`/projects/${id}`),
    enabled: isAuthenticated && !!id,
  });

  const { data: milestones } = useQuery({
    queryKey: ['milestones', id],
    queryFn: () => apiFetch<Milestone[]>(`/projects/${id}/milestones`),
    enabled: isAuthenticated && !!id,
  });

  const { data: requirements } = useQuery({
    queryKey: ['requirements', id],
    queryFn: () => apiFetch<Requirement[]>(`/projects/${id}/requirements`),
    enabled: isAuthenticated && !!id,
  });

  const { data: edgesRaw } = useQuery({
    queryKey: ['edges', id],
    queryFn: () => apiFetch<GraphEdge[]>(`/projects/${id}/edges`),
    enabled: isAuthenticated && !!id && viewMode === 'graph',
  });

  const { data: selectedRequirement } = useQuery({
    queryKey: ['requirement', id, selectedReqId],
    queryFn: () =>
      apiFetch<RequirementFull>(
        `/projects/${id}/requirements/${selectedReqId}`,
      ),
    enabled: isAuthenticated && !!id && !!selectedReqId,
  });

  // Compute graph data from requirements + edges
  const graphData = useMemo(() => {
    const reqs = requirements ?? [];
    const rawEdges = edgesRaw ?? [];

    // Count edges per node
    const edgeCounts = new Map<string, number>();
    for (const e of rawEdges) {
      edgeCounts.set(e.fromReqId, (edgeCounts.get(e.fromReqId) ?? 0) + 1);
      edgeCounts.set(e.toReqId, (edgeCounts.get(e.toReqId) ?? 0) + 1);
    }

    const graphNodes: GraphNode[] = reqs.map((r) => ({
      id: r.id,
      title: r.title,
      status: r.status,
      edgeCount: edgeCounts.get(r.id) ?? 0,
      isLocked: r.isLocked,
    }));

    return { nodes: graphNodes, edges: rawEdges };
  }, [requirements, edgesRaw]);

  const handleGraphSelect = useCallback((nodeId: string | null) => {
    setSelectedReqId(nodeId);
  }, []);

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-500">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  if (!id) {
    return <Navigate to="/projects" />;
  }

  if (projectLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-500">
        Loading project...
      </div>
    );
  }

  if (projectError || !project) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-950">
        <div className="mb-4 text-slate-500">Project not found</div>
        <Link to="/projects" className="text-sm text-violet-400 hover:underline">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-slate-950">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2">
        <div className="flex items-center gap-3">
          <Link
            to="/projects"
            className="text-lg font-extrabold text-violet-400 hover:text-violet-300"
          >
            megaProduct
          </Link>
          <span className="text-slate-600">/</span>
          <h1 className="text-sm font-semibold text-white">{project.name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setExportOpen(true)}
            className="rounded border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300 transition hover:border-violet-500 hover:text-white"
          >
            Export
          </button>
          <ViewToggle mode={viewMode} onToggle={setViewMode} />
          <span className="text-xs text-slate-500">{user?.email}</span>
          {user?.avatarUrl && (
            <img
              src={user.avatarUrl}
              className="h-6 w-6 rounded-full"
              alt=""
            />
          )}
          <button
            onClick={logout}
            className="text-xs text-slate-500 hover:text-white"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Milestone bar */}
      <MilestoneHeader
        milestones={milestones ?? []}
        projectId={id}
        selectedMilestoneId={milestoneFilter}
        onSelectMilestone={setMilestoneFilter}
      />

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {viewMode === 'list' ? (
          <>
            {/* Left panel: requirement tree */}
            <RequirementList
              requirements={requirements ?? []}
              projectId={id}
              selectedId={selectedReqId}
              onSelect={setSelectedReqId}
              milestoneFilter={milestoneFilter}
            />

            {/* Center panel: requirement detail */}
            {selectedRequirement ? (
              <RequirementDetail
                requirement={selectedRequirement}
                projectId={id}
                onClose={() => setSelectedReqId(null)}
              />
            ) : (
              <EmptyDetail />
            )}
          </>
        ) : (
          <>
            {/* Graph view */}
            <div className="flex-1">
              <GraphView
                nodes={graphData.nodes}
                edges={graphData.edges}
                selectedNodeId={selectedReqId}
                onSelectNode={handleGraphSelect}
              />
            </div>

            {/* Right panel: selected requirement detail */}
            <div className="w-[400px] shrink-0 border-l border-slate-800">
              {selectedRequirement ? (
                <RequirementDetail
                  requirement={selectedRequirement}
                  projectId={id}
                  onClose={() => setSelectedReqId(null)}
                />
              ) : (
                <EmptyDetail />
              )}
            </div>
          </>
        )}
      </div>

      {/* Export drawer */}
      <ExportPanel
        projectId={id}
        open={exportOpen}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}

function EmptyDetail() {
  return (
    <div className="flex flex-1 items-center justify-center bg-slate-950">
      <div className="text-center">
        <div className="mb-2 text-lg text-slate-500">No requirement selected</div>
        <div className="text-sm text-slate-600">
          Select a requirement from the list or create a new one
        </div>
      </div>
    </div>
  );
}
