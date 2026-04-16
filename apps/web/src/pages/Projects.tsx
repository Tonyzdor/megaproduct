import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../lib/api';
import { useAuth } from '../lib/auth';
import { Navigate, Link } from 'react-router-dom';
import { useState } from 'react';

interface ProjectSummary {
  id: string;
  name: string;
  description: string | null;
  updatedAt: string;
  _count: { requirements: number; milestones: number };
}

export function Projects() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const qc = useQueryClient();

  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiFetch<ProjectSummary[]>('/projects'),
    enabled: isAuthenticated,
  });

  const createMutation = useMutation({
    mutationFn: (data: { name: string; description?: string }) =>
      apiFetch('/projects', { method: 'POST', body: JSON.stringify(data) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      setShowCreate(false);
      setName('');
      setDesc('');
    },
  });

  if (authLoading || isLoading) return <div className="flex h-screen items-center justify-center text-slate-500">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-3">
        <span className="text-lg font-extrabold text-violet-400">megaProduct</span>
        <button onClick={() => setShowCreate(true)} className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500">
          + New project
        </button>
      </header>

      <main className="mx-auto max-w-4xl p-8">
        <h1 className="mb-6 text-2xl font-bold text-white">Your Projects</h1>

        {projects && projects.length === 0 && !showCreate && (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-slate-700 p-12 text-center">
            <p className="text-lg text-slate-400">No projects yet</p>
            <button onClick={() => setShowCreate(true)} className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500">
              Create your first project
            </button>
          </div>
        )}

        {showCreate && (
          <div className="mb-6 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">New Project</h2>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Project name" className="mb-3 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none" />
            <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description (optional)" className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none" rows={2} />
            <div className="flex gap-3">
              <button onClick={() => createMutation.mutate({ name, description: desc || undefined })} disabled={!name.trim()} className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50">
                Create
              </button>
              <button onClick={() => setShowCreate(false)} className="rounded-lg px-4 py-2 text-sm text-slate-400 hover:text-white">Cancel</button>
            </div>
          </div>
        )}

        <div className="grid gap-4">
          {projects?.map(p => (
            <Link key={p.id} to={`/projects/${p.id}`} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-violet-600">
              <div>
                <h3 className="font-semibold text-white">{p.name}</h3>
                {p.description && <p className="mt-1 text-sm text-slate-400">{p.description}</p>}
              </div>
              <div className="text-right text-sm text-slate-500">
                <div>{p._count.requirements} reqs</div>
                <div>{p._count.milestones} milestones</div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
