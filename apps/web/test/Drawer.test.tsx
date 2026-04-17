import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Drawer } from '../src/components/Drawer';

describe('Drawer', () => {
  it('does not render when closed', () => {
    render(<Drawer open={false} onClose={() => {}}><div>hi</div></Drawer>);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('renders dialog role when open', () => {
    render(<Drawer open={true} onClose={() => {}}><div>hi</div></Drawer>);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('hi')).toBeInTheDocument();
  });

  it('closes on ESC', async () => {
    const user = userEvent.setup();
    let closed = false;
    render(<Drawer open={true} onClose={() => { closed = true; }}><button>x</button></Drawer>);
    await user.keyboard('{Escape}');
    expect(closed).toBe(true);
  });

  it('closes on backdrop click', async () => {
    const user = userEvent.setup();
    let closed = false;
    render(<Drawer open={true} onClose={() => { closed = true; }}><div>content</div></Drawer>);
    const backdrop = screen.getByTestId('drawer-backdrop');
    await user.click(backdrop);
    expect(closed).toBe(true);
  });
});
