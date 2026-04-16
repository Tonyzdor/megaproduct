import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../lib/api';
import { useAuth } from '../lib/auth';
import { RequirementList } from '../components/RequirementList';
import { RequirementDetail } from '../components/RequirementDetail';
import { MilestoneHeader } from '../components/MilestoneHeader';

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
}

/* ---- Page component ---- */

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, isLoading: authLoading, user, logout } = useAuth();
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);
  const [milestoneFilter, setMilestoneFilter] = useState<string | null>(null);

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

      {/* Three-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: requirement tree */}
        <RequirementList
          requirements={requirements ?? []}
          projectId={id}
          selectedId={selectedReqId}
          onSelect={setSelectedReqId}
          milestoneFilter={milestoneFilter}
        />

        {/* Center panel: requirement detail */}
        <RequirementDetail
          requirementId={selectedReqId}
          projectId={id}
        />

        {/* Right panel: placeholder for Phase 4 graph */}
        <div className="flex w-[320px] shrink-0 flex-col border-l border-slate-800 bg-slate-700/20">
          <div className="border-b border-slate-800 px-4 py-2">
            <span className="text-sm font-semibold text-slate-400">
              Graph View
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <div className="mb-1 text-sm text-slate-500">
                Graph view &mdash; Phase 4
              </div>
              <div className="text-xs text-slate-600">
                Dependency graph will appear here
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
