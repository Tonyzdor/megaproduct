import { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../lib/api';

interface ExportPanelProps {
  projectId: string;
  open: boolean;
  onClose: () => void;
}

interface ExportResult {
  content: string;
  filename: string;
}

interface HookConfigResult {
  config: object;
  shellScript: string;
}

type ViewScope = 'locked_only' | 'all_with_status';

interface GuestLink {
  id: string;
  slug: string;
  viewScope: string;
  expiresAt: string | null;
  viewCount: number;
  createdAt: string;
  url: string;
}

type ExportFormat = 'claude-md' | 'cursorrules' | 'agents-md' | 'json';

const FORMAT_META: Record<ExportFormat, { label: string; description: string }> = {
  'claude-md': {
    label: 'CLAUDE.md',
    description: 'Requirements scope file for Claude Code',
  },
  cursorrules: {
    label: '.cursorrules',
    description: 'Scope rules for Cursor AI editor',
  },
  'agents-md': {
    label: 'AGENTS.md',
    description: 'Agent instructions for AI coding tools',
  },
  json: {
    label: 'JSON Export',
    description: 'All requirements, edges, and milestones as JSON',
  },
};

function downloadBlob(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ExportPanel({ projectId, open, onClose }: ExportPanelProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const [hookConfig, setHookConfig] = useState<HookConfigResult | null>(null);
  const [copied, setCopied] = useState<'config' | 'script' | string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Guest link state
  const [guestLinks, setGuestLinks] = useState<GuestLink[]>([]);
  const [guestLinksLoading, setGuestLinksLoading] = useState(false);
  const [guestScope, setGuestScope] = useState<ViewScope>('locked_only');
  const [guestExpiresAt, setGuestExpiresAt] = useState('');

  const loadGuestLinks = useCallback(async () => {
    setGuestLinksLoading(true);
    try {
      const links = await apiFetch<GuestLink[]>(`/projects/${projectId}/guest-links`);
      setGuestLinks(links);
    } catch {
      // silent — error is non-critical
    } finally {
      setGuestLinksLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (open) {
      void loadGuestLinks();
    }
  }, [open, loadGuestLinks]);

  if (!open) return null;

  async function handleExport(format: ExportFormat) {
    setLoading(format);
    setError(null);
    try {
      const result = await apiFetch<ExportResult>(
        `/projects/${projectId}/export/${format}`,
      );
      downloadBlob(result.content, result.filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setLoading(null);
    }
  }

  async function handleHookConfig() {
    setLoading('hook-config');
    setError(null);
    try {
      const result = await apiFetch<HookConfigResult>(
        `/projects/${projectId}/export/hook-config`,
      );
      setHookConfig(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate hook config');
    } finally {
      setLoading(null);
    }
  }

  async function copyToClipboard(text: string, type: 'config' | 'script') {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    }
  }

  async function handleGenerateGuestLink() {
    setLoading('guest-link');
    setError(null);
    try {
      const body: { viewScope: ViewScope; expiresAt?: string } = {
        viewScope: guestScope,
      };
      if (guestExpiresAt) body.expiresAt = new Date(guestExpiresAt).toISOString();

      await apiFetch<GuestLink>(`/projects/${projectId}/guest-links`, {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setGuestExpiresAt('');
      await loadGuestLinks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate guest link');
    } finally {
      setLoading(null);
    }
  }

  async function handleRevokeGuestLink(id: string) {
    try {
      await apiFetch(`/projects/${projectId}/guest-links/${id}`, {
        method: 'DELETE',
      });
      setGuestLinks((prev) => prev.filter((l) => l.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to revoke guest link');
    }
  }

  async function copyUrl(url: string, id: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(`url-${id}`);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // fallback
      const textarea = document.createElement('textarea');
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(`url-${id}`);
      setTimeout(() => setCopied(null), 2000);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-700 overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-700 bg-slate-900 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Export</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className="rounded border border-red-800 bg-red-900/30 px-4 py-2 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Export format buttons */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wide">
              Download Scope Files
            </h3>
            <p className="text-xs text-slate-500">
              Exports accepted requirements from locked milestones.
            </p>

            {(Object.entries(FORMAT_META) as [ExportFormat, typeof FORMAT_META[ExportFormat]][]).map(
              ([format, meta]) => (
                <button
                  key={format}
                  onClick={() => handleExport(format)}
                  disabled={loading !== null}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-left transition hover:border-violet-500 hover:bg-slate-800/80 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div>
                    <div className="text-sm font-medium text-white">
                      {meta.label}
                    </div>
                    <div className="text-xs text-slate-400">
                      {meta.description}
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">
                    {loading === format ? 'Exporting...' : 'Download'}
                  </span>
                </button>
              ),
            )}
          </div>

          {/* Hook config section */}
          <div className="space-y-3 border-t border-slate-700 pt-4">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wide">
              Claude Code Hook Config
            </h3>
            <p className="text-xs text-slate-500">
              Generate a PreToolUse hook that blocks edits outside locked scope.
            </p>

            {!hookConfig ? (
              <button
                onClick={handleHookConfig}
                disabled={loading !== null}
                className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-left transition hover:border-violet-500 hover:bg-slate-800/80 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div>
                  <div className="text-sm font-medium text-white">
                    Generate Hook Config
                  </div>
                  <div className="text-xs text-slate-400">
                    .claude/settings.json + scope-check.sh
                  </div>
                </div>
                <span className="text-xs text-slate-500">
                  {loading === 'hook-config' ? 'Generating...' : 'Generate'}
                </span>
              </button>
            ) : (
              <div className="space-y-4">
                {/* Config JSON */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-slate-300">
                      .claude/settings.json (hooks section)
                    </span>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          JSON.stringify(hookConfig.config, null, 2),
                          'config',
                        )
                      }
                      className="text-xs text-violet-400 hover:text-violet-300"
                    >
                      {copied === 'config' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded bg-slate-950 p-3 text-xs text-slate-300 border border-slate-700">
                    {JSON.stringify(hookConfig.config, null, 2)}
                  </pre>
                </div>

                {/* Shell script */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-slate-300">
                      .claude/hooks/scope-check.sh
                    </span>
                    <button
                      onClick={() =>
                        copyToClipboard(hookConfig.shellScript, 'script')
                      }
                      className="text-xs text-violet-400 hover:text-violet-300"
                    >
                      {copied === 'script' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded bg-slate-950 p-3 text-xs text-slate-300 border border-slate-700 max-h-64 overflow-y-auto">
                    {hookConfig.shellScript}
                  </pre>
                </div>

                <button
                  onClick={() => setHookConfig(null)}
                  className="text-xs text-slate-500 hover:text-slate-300"
                >
                  Regenerate
                </button>
              </div>
            )}
          </div>

          {/* Guest Link section */}
          <div className="space-y-3 border-t border-slate-700 pt-4">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wide">
              Guest Links
            </h3>
            <p className="text-xs text-slate-500">
              Share a read-only view with stakeholders. No login required.
            </p>

            {/* Generate form */}
            <div className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 space-y-3">
              <div className="space-y-1">
                <label className="text-xs text-slate-400">Scope</label>
                <select
                  value={guestScope}
                  onChange={(e) => setGuestScope(e.target.value as ViewScope)}
                  className="w-full rounded border border-slate-600 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                >
                  <option value="locked_only">Locked milestones only (accepted reqs)</option>
                  <option value="all_with_status">All requirements with status</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400">Expires at (optional)</label>
                <input
                  type="datetime-local"
                  value={guestExpiresAt}
                  onChange={(e) => setGuestExpiresAt(e.target.value)}
                  className="w-full rounded border border-slate-600 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
              </div>

              <button
                onClick={handleGenerateGuestLink}
                disabled={loading !== null}
                className="w-full rounded-lg border border-violet-600 bg-violet-700 px-4 py-2 text-xs font-medium text-white transition hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading === 'guest-link' ? 'Generating...' : 'Generate Guest Link'}
              </button>
            </div>

            {/* Existing links */}
            {guestLinksLoading ? (
              <p className="text-xs text-slate-500">Loading links...</p>
            ) : guestLinks.length > 0 ? (
              <div className="space-y-2">
                {guestLinks.map((link) => (
                  <div
                    key={link.id}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-slate-300 font-mono">{link.url}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => void copyUrl(link.url, link.id)}
                          className="text-xs text-violet-400 hover:text-violet-300 shrink-0"
                        >
                          {copied === `url-${link.id}` ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                          onClick={() => void handleRevokeGuestLink(link.id)}
                          className="text-xs text-red-400 hover:text-red-300 shrink-0"
                        >
                          Revoke
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="capitalize">{link.viewScope.replace('_', ' ')}</span>
                      <span>&middot;</span>
                      <span>{link.viewCount} view{link.viewCount !== 1 ? 's' : ''}</span>
                      {link.expiresAt && (
                        <>
                          <span>&middot;</span>
                          <span>
                            Expires {new Date(link.expiresAt).toLocaleDateString()}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No guest links yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
