import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { RequirementDetail } from './index';
import type { RequirementFull } from '../../lib/types';

const mockReq: RequirementFull = {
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
  tags: [],
  edgesFrom: [],
  edgesTo: [],
  versions: [],
  createdAt: '2026-04-16',
  updatedAt: '2026-04-16',
  lockedAt: null,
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
    const btn = screen.getByRole('button', { name: /lock requirement/i });
    expect(btn).toBeInTheDocument();
    expect(btn).not.toBeDisabled();
  });

  it('disables Lock button when status=draft', () => {
    renderWithClient(
      <RequirementDetail
        requirement={{ ...mockReq, status: 'draft' }}
        projectId="p1"
        onClose={() => {}}
      />,
    );
    const btn = screen.getByRole('button', { name: /lock requirement/i });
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
    expect(
      screen.getByRole('button', { name: /unlock requirement/i }),
    ).toBeInTheDocument();
  });

  it('shows Delete requirement button (disabled when locked)', () => {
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
    const del = screen.getByRole('button', { name: /delete requirement/i });
    expect(del).toBeInTheDocument();
    expect(del).toBeDisabled();
  });
});
