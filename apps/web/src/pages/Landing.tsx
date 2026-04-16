import { useAuth } from '../lib/auth';
import { Navigate } from 'react-router-dom';

export function Landing() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-500">
        Loading...
      </div>
    );
  }

  if (isAuthenticated) return <Navigate to="/projects" replace />;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 p-8">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white">
          Lock the scope.<br />Your AI honors it.
        </h1>
        <p className="mt-4 max-w-lg text-lg text-slate-400">
          Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits.
        </p>
      </div>
      <a
        href="/api/auth/github"
        className="rounded-xl bg-violet-600 px-8 py-3 text-lg font-semibold text-white transition hover:bg-violet-500"
      >
        Sign in with GitHub
      </a>
    </div>
  );
}
