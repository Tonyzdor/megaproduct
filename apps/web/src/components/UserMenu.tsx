import { useState, useEffect, useRef } from 'react';

interface User {
  email: string;
  avatarUrl?: string | null;
  displayName?: string | null;
}

interface Props {
  user: User | null;
  onLogout: () => void;
}

export function UserMenu({ user, onLogout }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', h);
    document.addEventListener('keydown', k);
    return () => {
      document.removeEventListener('mousedown', h);
      document.removeEventListener('keydown', k);
    };
  }, [open]);

  if (!user) return null;

  const initials = (user.displayName ?? user.email).split(/\s|@/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('');

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="User menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800 p-0.5 transition hover:border-violet-500"
      >
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt="" className="h-6 w-6 rounded-full" />
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">
            {initials || '?'}
          </span>
        )}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 z-40 mt-1 min-w-[200px] rounded-md border border-slate-700 bg-slate-900 py-1 shadow-xl">
          <div className="border-b border-slate-800 px-3 py-2 text-xs text-slate-400">
            Signed in as<br/>
            <span className="text-slate-200">{user.email}</span>
          </div>
          <button
            role="menuitem"
            onClick={() => { setOpen(false); onLogout(); }}
            className="block w-full px-3 py-1.5 text-left text-sm text-slate-200 hover:bg-slate-800"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
