import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from './api';

interface AuthUser {
  id: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  tier: string;
}

export function useAuth() {
  const qc = useQueryClient();
  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => apiFetch<AuthUser>('/auth/me'),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  const logout = async () => {
    await apiFetch('/auth/logout', { method: 'POST' });
    qc.invalidateQueries({ queryKey: ['auth'] });
  };

  return { user: user ?? null, isLoading, isAuthenticated: !!user, logout };
}
