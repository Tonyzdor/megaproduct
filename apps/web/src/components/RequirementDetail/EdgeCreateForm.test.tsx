import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { EdgeCreateForm } from './EdgeCreateForm';
import type { RequirementFull, RequirementListItem } from '../../lib/types';
import * as api from '../../lib/api';

function renderWithClient(ui: ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
}

const currentReq: RequirementFull = {
  id: 'r-current',
  projectId: 'p1',
  title: 'Current req',
  description: null,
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
  createdAt: '2026-04-23',
  updatedAt: '2026-04-23',
  lockedAt: null,
  isLocked: false,
};

const requirements: RequirementListItem[] = [
  currentReq,
  {
    id: 'r-a',
    title: 'Alpha requirement',
    status: 'accepted',
    priority: 'should',
    milestoneId: null,
    milestone: null,
    updatedAt: '2026-04-23',
  },
  {
    id: 'r-b',
    title: 'Bravo requirement',
    status: 'draft',
    priority: 'could',
    milestoneId: null,
    milestone: null,
    updatedAt: '2026-04-23',
  },
];

describe('EdgeCreateForm', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('disables submit until a target is selected', () => {
    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: /create dependency/i })).toBeDisabled();
  });

  it('excludes current requirement from picker candidates', () => {
    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(screen.queryByRole('button', { name: /current req/i })).toBeNull();
    expect(screen.getByRole('button', { name: /alpha requirement/i })).toBeInTheDocument();
  });

  it('filters candidates by query (case-insensitive)', () => {
    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    const input = screen.getByPlaceholderText(/search requirements/i);
    fireEvent.change(input, { target: { value: 'bravo' } });
    expect(screen.getByRole('button', { name: /bravo requirement/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /alpha requirement/i })).toBeNull();
  });

  it('toggles direction between outgoing and incoming', () => {
    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    const outgoing = screen.getByRole('radio', { name: /this\s*→\s*other/i });
    const incoming = screen.getByRole('radio', { name: /other\s*→\s*this/i });
    expect(outgoing).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(incoming);
    expect(incoming).toHaveAttribute('aria-checked', 'true');
    expect(outgoing).toHaveAttribute('aria-checked', 'false');
  });

  it('submits with fromReqId=current when outgoing', async () => {
    const spy = vi.spyOn(api, 'createEdge').mockResolvedValue({
      id: 'e1',
      projectId: 'p1',
      fromReqId: 'r-current',
      toReqId: 'r-a',
      type: 'depends_on',
      description: null,
      createdBy: 'user',
      createdAt: '2026-04-23',
    });
    const onSuccess = vi.fn();

    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={onSuccess}
        onCancel={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /alpha requirement/i }));
    fireEvent.click(screen.getByRole('button', { name: /create dependency/i }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalled());
    expect(spy).toHaveBeenCalledWith('p1', expect.objectContaining({
      fromReqId: 'r-current',
      toReqId: 'r-a',
      type: 'depends_on',
    }));
  });

  it('swaps from/to when incoming direction chosen', async () => {
    const spy = vi.spyOn(api, 'createEdge').mockResolvedValue({
      id: 'e2', projectId: 'p1', fromReqId: 'r-a', toReqId: 'r-current',
      type: 'depends_on', description: null, createdBy: 'user', createdAt: '2026-04-23',
    });

    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('radio', { name: /other\s*→\s*this/i }));
    fireEvent.click(screen.getByRole('button', { name: /alpha requirement/i }));
    fireEvent.click(screen.getByRole('button', { name: /create dependency/i }));

    await waitFor(() => expect(spy).toHaveBeenCalled());
    expect(spy).toHaveBeenCalledWith('p1', expect.objectContaining({
      fromReqId: 'r-a',
      toReqId: 'r-current',
    }));
  });

  it('shows cycle error with helpful copy', async () => {
    vi.spyOn(api, 'createEdge').mockRejectedValue({
      error: 'Circular dependency detected',
    });

    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /alpha requirement/i }));
    fireEvent.click(screen.getByRole('button', { name: /create dependency/i }));

    const banner = await screen.findByRole('alert');
    expect(banner).toHaveTextContent(/circular/i);
    expect(banner).toHaveTextContent(/relates to/i);
  });

  it('shows lock error when server returns requirement_locked', async () => {
    vi.spyOn(api, 'createEdge').mockRejectedValue({ error: 'requirement_locked' });

    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /alpha requirement/i }));
    fireEvent.click(screen.getByRole('button', { name: /create dependency/i }));

    const banner = await screen.findByRole('alert');
    expect(banner).toHaveTextContent(/locked/i);
  });

  it('calls onCancel when Cancel clicked', () => {
    const onCancel = vi.fn();
    renderWithClient(
      <EdgeCreateForm
        projectId="p1"
        currentReq={currentReq}
        requirements={requirements}
        onSuccess={() => {}}
        onCancel={onCancel}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onCancel).toHaveBeenCalled();
  });
});
