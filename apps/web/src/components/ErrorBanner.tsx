import type { ReactNode } from 'react';

type Kind = 'error' | 'warning' | 'info';

interface Action {
  label: string;
  onClick: () => void;
}

interface ErrorBannerProps {
  kind: Kind;
  message: ReactNode;
  action?: Action;
  onDismiss?: () => void;
}

const KIND_STYLE: Record<Kind, { border: string; bg: string; text: string; icon: string }> = {
  error:   { border: 'border-red-500/40',    bg: 'bg-red-500/10',    text: 'text-red-300',   icon: '⨯' },
  warning: { border: 'border-amber-500/40',  bg: 'bg-amber-500/10',  text: 'text-amber-300', icon: '!' },
  info:    { border: 'border-slate-500/40',  bg: 'bg-slate-700/20',  text: 'text-slate-300', icon: 'i' },
};

export function ErrorBanner({ kind, message, action, onDismiss }: ErrorBannerProps) {
  const s = KIND_STYLE[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live={kind === 'error' ? 'assertive' : 'polite'}
      className={`flex items-start gap-3 rounded-md border ${s.border} ${s.bg} px-3 py-2 text-sm ${s.text}`}
    >
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-xs font-bold">{s.icon}</span>
      <div className="flex-1">{message}</div>
      {action && (
        <button
          onClick={action.onClick}
          className="shrink-0 rounded border border-current px-2 py-0.5 text-xs font-medium transition hover:bg-white/5"
        >
          {action.label}
        </button>
      )}
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Dismiss"
          className="shrink-0 text-current/60 hover:text-current"
        >
          ✕
        </button>
      )}
    </div>
  );
}
