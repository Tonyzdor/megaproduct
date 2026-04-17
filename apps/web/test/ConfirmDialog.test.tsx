import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmDialog } from '../src/components/ConfirmDialog';

describe('ConfirmDialog', () => {
  it('triggers confirm', async () => {
    const user = userEvent.setup();
    let confirmed = false;
    render(
      <ConfirmDialog
        open title="T" message="M"
        onConfirm={() => { confirmed = true; }}
        onCancel={() => {}}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(confirmed).toBe(true);
  });

  it('triggers cancel', async () => {
    const user = userEvent.setup();
    let cancelled = false;
    render(
      <ConfirmDialog
        open title="T" message="M"
        onConfirm={() => {}}
        onCancel={() => { cancelled = true; }}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(cancelled).toBe(true);
  });

  it('ESC cancels', async () => {
    const user = userEvent.setup();
    let cancelled = false;
    render(
      <ConfirmDialog
        open title="T" message="M"
        onConfirm={() => {}}
        onCancel={() => { cancelled = true; }}
      />,
    );
    await user.keyboard('{Escape}');
    expect(cancelled).toBe(true);
  });
});
