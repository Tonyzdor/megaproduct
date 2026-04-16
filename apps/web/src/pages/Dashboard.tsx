import { useAuth } from '../lib/auth';
import { Navigate } from 'react-router-dom';

export function Dashboard() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="flex h-screen flex-col">
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-3">
        <span className="text-lg font-extrabold text-violet-400">megaProduct</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">{user?.email}</span>
          {user?.avatarUrl && <img src={user.avatarUrl} className="h-8 w-8 rounded-full" alt="" />}
          <button onClick={logout} className="text-sm text-slate-500 hover:text-white">Logout</button>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center text-slate-500">
        <p>Dashboard — projects will appear here. Phase 2 implements this.</p>
      </main>
    </div>
  );
}
