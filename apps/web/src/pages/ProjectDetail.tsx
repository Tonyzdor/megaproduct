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
import { Drawer } from '../components/Drawer';
import { DownloadPanel } from '../components/export/DownloadPanel';
import { SharePanel } from '../components/export/SharePanel';
import { Button } from '../components/Button';
import type {
  Project,
  Milestone,
  MilestoneRef,
  RequirementListItem as Requirement,
} from '../lib/types';

/* ---- Page component ---- */

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, isLoading: authLoading, user, logout } = useAuth();
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);
  const [milestoneFilter, setMilestoneFilter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'graph'>('list');
  const [drawerTab, setDrawerTab] = useState<'download' | 'share' | null>(null);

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
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setDrawerTab('download')}
          >
            Export
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDrawerTab('share')}
          >
            Share
          </Button>
          <ViewToggle mode={viewMode} onToggle={setViewMode} />
          <span className="text-xs text-slate-500">{user?.email}</span>
          {user?.avatarUrl && (
            <img
              src={user.avatarUrl}
              className="h-6 w-6 rounded-full"
              alt=""
            />
          )}
          <Button variant="ghost" size="sm" onClick={logout}>
            Logout
          </Button>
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

      {/* Export/Share drawer */}
      <Drawer
        open={drawerTab !== null}
        onClose={() => setDrawerTab(null)}
        title={
          <div className="flex gap-2">
            <button
              onClick={() => setDrawerTab('download')}
              className={`rounded px-2 py-0.5 text-sm ${
                drawerTab === 'download'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Export
            </button>
            <button
              onClick={() => setDrawerTab('share')}
              className={`rounded px-2 py-0.5 text-sm ${
                drawerTab === 'share'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Share
            </button>
          </div>
        }
        width="md"
      >
        {drawerTab === 'download' && <DownloadPanel projectId={id} />}
        {drawerTab === 'share' && <SharePanel projectId={id} />}
      </Drawer>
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
