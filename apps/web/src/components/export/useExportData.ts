import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../lib/api';

export type ViewScope = 'locked_only' | 'all_with_status';
export type ExportFormat = 'claude-md' | 'cursorrules' | 'agents-md' | 'hook-config';

export interface GuestLink {
  id: string;
  slug: string;
  viewScope: ViewScope | string;
  expiresAt: string | null;
  viewCount: number;
  createdAt: string;
  url: string;
}

interface TextExportResponse {
  content: string;
  filename: string;
}

interface HookConfigResponse {
  config: unknown;
  shellScript: string;
}

/**
 * Fetches an export format as text. For claude-md, cursorrules, agents-md the
 * API returns `{ content, filename }` (JSON-wrapped plain text). For hook-config
 * it returns `{ config, shellScript }` — we stringify the config object so the
 * download/preview flow stays uniform. shellScript is currently discarded in the
 * new panel (was rendered separately in the old ExportPanel).
 */
export function useExportText(projectId: string, format: ExportFormat) {
  return useQuery({
    queryKey: ['export', projectId, format],
    queryFn: async () => {
      if (format === 'hook-config') {
        const data = await apiFetch<HookConfigResponse>(
          `/projects/${projectId}/export/${format}`,
        );
        return JSON.stringify(data.config, null, 2);
      }
      const data = await apiFetch<TextExportResponse>(
        `/projects/${projectId}/export/${format}`,
      );
      return data.content;
    },
    staleTime: 10_000,
  });
}

export function useGuestLinks(projectId: string) {
  return useQuery({
    queryKey: ['guest-links', projectId],
    queryFn: () => apiFetch<GuestLink[]>(`/projects/${projectId}/guest-links`),
  });
}

export function useCreateGuestLink(projectId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { viewScope: ViewScope; expiresAt?: string }) =>
      apiFetch<GuestLink>(`/projects/${projectId}/guest-links`, {
        method: 'POST',
        body: JSON.stringify(vars),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['guest-links', projectId] }),
  });
}

export function useRevokeGuestLink(projectId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<void>(`/projects/${projectId}/guest-links/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['guest-links', projectId] }),
  });
}
