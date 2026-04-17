import { useState, useEffect, useRef, type ReactNode } from 'react';

export interface KebabItem {
  id: string;
  label: ReactNode;
  onClick: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

interface Props {
  items: KebabItem[];
  label?: string;
  align?: 'left' | 'right';
}

export function KebabMenu({ items, label = 'More actions', align = 'right' }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <circle cx="12" cy="5" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="12" cy="19" r="1.5" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-40 mt-1 min-w-[160px] rounded-md border border-slate-700 bg-slate-900 py-1 shadow-xl ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {items.map((it) => (
            <button
              key={it.id}
              role="menuitem"
              disabled={it.disabled}
              onClick={() => { if (!it.disabled) { it.onClick(); setOpen(false); } }}
              className={`block w-full px-3 py-1.5 text-left text-sm ${
                it.destructive ? 'text-red-300 hover:bg-red-500/10' : 'text-slate-200 hover:bg-slate-800'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
