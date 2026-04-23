import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { MilestoneHeader } from './MilestoneHeader';
import type { Milestone } from '../lib/types';

function renderWithClient(ui: ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
}

function mkMilestone(over: Partial<Milestone> = {}): Milestone {
  return {
    id: 'm1',
    projectId: 'p1',
    name: 'MVP',
    description: null,
    hardCap: 7,
    targetDate: null,
    orderIndex: 0,
    locked: false,
    lockedAt: null,
    _count: { requirements: 0 },
    ...over,
  };
}

describe('MilestoneHeader create UI', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders empty-state CTA when no milestones', () => {
    renderWithClient(
      <MilestoneHeader
        milestones={[]}
        projectId="p1"
        selectedMilestoneId={null}
        onSelectMilestone={() => {}}
      />,
    );
    expect(screen.getByText(/no milestones yet/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /\+ add milestone/i })).toBeInTheDocument();
  });

  it('opens drawer when empty-state CTA clicked', () => {
    renderWithClient(
      <MilestoneHeader
        milestones={[]}
        projectId="p1"
        selectedMilestoneId={null}
        onSelectMilestone={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /\+ add milestone/i }));
    expect(screen.getByRole('dialog', { name: /new milestone/i })).toBeInTheDocument();
  });

  it('renders chip-row + Add button when milestones exist', () => {
    renderWithClient(
      <MilestoneHeader
        milestones={[mkMilestone()]}
        projectId="p1"
        selectedMilestoneId={null}
        onSelectMilestone={() => {}}
      />,
    );
    expect(screen.getByRole('button', { name: /^add milestone$/i })).toBeInTheDocument();
  });

  it('opens drawer when chip-row + Add button clicked', () => {
    renderWithClient(
      <MilestoneHeader
        milestones={[mkMilestone()]}
        projectId="p1"
        selectedMilestoneId={null}
        onSelectMilestone={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /^add milestone$/i }));
    expect(screen.getByRole('dialog', { name: /new milestone/i })).toBeInTheDocument();
  });
});
