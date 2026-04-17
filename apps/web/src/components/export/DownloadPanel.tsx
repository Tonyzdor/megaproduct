import { useState } from 'react';
import { Button } from '../Button';
import { ErrorBanner } from '../ErrorBanner';
import { errorMessage } from '../../lib/errors';
import { useExportText, type ExportFormat } from './useExportData';

const FORMATS: Array<{ id: ExportFormat; label: string; filename: string; description: string }> = [
  { id: 'claude-md',   label: 'CLAUDE.md',         filename: 'CLAUDE.md',     description: 'For Claude Code projects' },
  { id: 'cursorrules', label: '.cursorrules',      filename: '.cursorrules',  description: 'For Cursor IDE' },
  { id: 'agents-md',   label: 'AGENTS.md',         filename: 'AGENTS.md',     description: 'Generic agent guidance' },
  { id: 'hook-config', label: 'hook config (JSON)', filename: 'hooks.json',   description: 'Claude Code / Cursor hooks' },
];

interface Props {
  projectId: string;
}

export function DownloadPanel({ projectId }: Props) {
  const [selected, setSelected] = useState<ExportFormat>('claude-md');
  const fmt = FORMATS.find((f) => f.id === selected) ?? FORMATS[0];
  const { data: text, isLoading, error } = useExportText(projectId, selected);

  const download = () => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fmt.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Format</label>
      <div role="radiogroup" aria-label="Export format" className="grid grid-cols-1 gap-2">
        {FORMATS.map((f) => (
          <label
            key={f.id}
            className={`cursor-pointer rounded border px-3 py-2 text-sm transition ${
              selected === f.id
                ? 'border-violet-500 bg-violet-500/10 text-white'
                : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600'
            }`}
          >
            <input
              type="radio"
              name="format"
              value={f.id}
              checked={selected === f.id}
              onChange={() => setSelected(f.id)}
              className="sr-only"
            />
            <div className="font-medium">{f.label}</div>
            <div className="text-xs text-slate-500">{f.description}</div>
          </label>
        ))}
      </div>
      {error && <ErrorBanner kind="error" message={errorMessage(error)} />}
      <div className="flex gap-2">
        <Button variant="primary" onClick={download} disabled={!text || isLoading}>
          Download {fmt.filename}
        </Button>
        <Button variant="secondary" onClick={copy} disabled={!text || isLoading}>
          Copy
        </Button>
      </div>
      {text && (
        <pre className="max-h-80 overflow-auto rounded border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300">
          {text.slice(0, 2000)}
          {text.length > 2000 && '\n…'}
        </pre>
      )}
    </div>
  );
}
