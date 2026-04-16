import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
      <div className="mb-3 text-6xl font-bold text-slate-300">404</div>
      <div className="mb-6 text-slate-500">Page not found</div>
      <Link
        to="/projects"
        className="rounded-md bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
      >
        Back to projects
      </Link>
    </div>
  );
}
