interface ViewToggleProps {
  mode: 'list' | 'graph';
  onToggle: (mode: 'list' | 'graph') => void;
}

export function ViewToggle({ mode, onToggle }: ViewToggleProps) {
  return (
    <div className="flex rounded-lg bg-slate-800 p-0.5">
      <button
        onClick={() => onToggle('list')}
        className={`rounded-md px-3 py-1 text-sm font-medium transition ${
          mode === 'list'
            ? 'bg-slate-700 text-white shadow'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        List
      </button>
      <button
        onClick={() => onToggle('graph')}
        className={`rounded-md px-3 py-1 text-sm font-medium transition ${
          mode === 'graph'
            ? 'bg-slate-700 text-white shadow'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        Graph
      </button>
    </div>
  );
}
