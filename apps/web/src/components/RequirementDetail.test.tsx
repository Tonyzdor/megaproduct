import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { RequirementDetail } from './RequirementDetail';

const mockReq = {
  id: 'r1',
  projectId: 'p1',
  title: 'Test',
  description: 'd',
  type: 'user_story',
  status: 'review',
  priority: 'must',
  ownerId: 'u1',
  confidence: null,
  milestoneId: null,
  milestone: null,
  positionX: null,
  positionY: null,
  tags: [] as string[],
  edgesFrom: [] as Array<never>,
  edgesTo: [] as Array<never>,
  versions: [] as Array<never>,
  createdAt: '2026-04-16',
  updatedAt: '2026-04-16',
  lockedAt: null as string | null,
  isLocked: false,
};

function renderWithClient(ui: ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
}

describe('RequirementDetail lock UI', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('shows Lock button when status=review and not locked', () => {
    renderWithClient(
      <RequirementDetail requirement={mockReq} projectId="p1" onClose={() => {}} />,
    );
    expect(screen.getByRole('button', { name: /lock/i })).toBeInTheDocument();
  });

  it('disables Lock button when status=draft', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{ ...mockReq, status: 'draft' }}
        projectId="p1"
        onClose={() => {}}
      />,
    );
    const btn = screen.getByRole('button', { name: /lock/i });
    expect(btn).toBeDisabled();
  });

  it('disables title input when isLocked=true', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{
          ...mockReq,
          status: 'accepted',
          lockedAt: '2026-04-16',
          isLocked: true,
        }}
        projectId="p1"
        onClose={() => {}}
      />,
    );
    const title = screen.getByDisplayValue('Test');
    expect(title).toBeDisabled();
  });

  it('shows Archive button on locked requirement', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{
          ...mockReq,
          status: 'accepted',
          lockedAt: '2026-04-16',
          isLocked: true,
        }}
        projectId="p1"
        onClose={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: /archive/i })).toBeInTheDocument();
  });

  it('shows Unlock button on individually locked req (no milestone)', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{
          ...mockReq,
          status: 'accepted',
          lockedAt: '2026-04-16',
          isLocked: true,
        }}
        projectId="p1"
        onClose={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: /unlock/i })).toBeInTheDocument();
  });
});
