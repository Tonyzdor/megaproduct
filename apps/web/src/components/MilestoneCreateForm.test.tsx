import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { MilestoneCreateForm } from './MilestoneCreateForm';
import * as api from '../lib/api';

function renderWithClient(ui: ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
}

describe('MilestoneCreateForm', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('disables submit when name is empty', () => {
    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={() => {}} onCancel={() => {}} />,
    );
    const submit = screen.getByRole('button', { name: /create milestone/i });
    expect(submit).toBeDisabled();
  });

  it('enables submit once name has content', () => {
    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={() => {}} onCancel={() => {}} />,
    );
    const nameInput = screen.getByPlaceholderText(/e\.g\. MVP, Beta/i);
    fireEvent.change(nameInput, { target: { value: 'v1' } });
    const submit = screen.getByRole('button', { name: /create milestone/i });
    expect(submit).not.toBeDisabled();
  });

  it('shows hardCap default of 7', () => {
    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={() => {}} onCancel={() => {}} />,
    );
    const hardCap = screen.getByLabelText(/hard cap/i) as HTMLInputElement;
    expect(hardCap.value).toBe('7');
  });

  it('calls onCancel when cancel clicked', () => {
    const onCancel = vi.fn();
    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={() => {}} onCancel={onCancel} />,
    );
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onCancel).toHaveBeenCalled();
  });

  it('submits trimmed name and calls onSuccess with new milestone id', async () => {
    const createSpy = vi.spyOn(api, 'createMilestone').mockResolvedValue({
      id: 'new-ms-1',
      projectId: 'p1',
      name: 'v1',
      description: null,
      hardCap: 7,
      targetDate: null,
      orderIndex: 0,
      locked: false,
      lockedAt: null,
    });
    const onSuccess = vi.fn();

    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={onSuccess} onCancel={() => {}} />,
    );
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. MVP, Beta/i), {
      target: { value: '  v1  ' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create milestone/i }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledWith('new-ms-1'));
    expect(createSpy).toHaveBeenCalledWith('p1', expect.objectContaining({ name: 'v1' }));
  });

  it('omits hardCap from body when default (7)', async () => {
    const createSpy = vi.spyOn(api, 'createMilestone').mockResolvedValue({
      id: 'new-ms-2',
      projectId: 'p1',
      name: 'v2',
      description: null,
      hardCap: 7,
      targetDate: null,
      orderIndex: 0,
      locked: false,
      lockedAt: null,
    });

    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={() => {}} onCancel={() => {}} />,
    );
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. MVP, Beta/i), {
      target: { value: 'v2' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create milestone/i }));

    await waitFor(() => expect(createSpy).toHaveBeenCalled());
    const body = createSpy.mock.calls[0][1];
    expect(body).not.toHaveProperty('hardCap');
  });

  it('renders error banner on mutation failure', async () => {
    vi.spyOn(api, 'createMilestone').mockRejectedValue(new Error('Bad request'));

    renderWithClient(
      <MilestoneCreateForm projectId="p1" onSuccess={() => {}} onCancel={() => {}} />,
    );
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. MVP, Beta/i), {
      target: { value: 'v3' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create milestone/i }));

    const banner = await screen.findByRole('alert');
    expect(banner).toHaveTextContent(/bad request/i);
  });
});
