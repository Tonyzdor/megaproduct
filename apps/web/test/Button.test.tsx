import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../src/components/Button';

describe('Button', () => {
  it('calls onClick', async () => {
    const user = userEvent.setup();
    let clicked = 0;
    render(<Button onClick={() => { clicked++; }}>Click</Button>);
    await user.click(screen.getByRole('button', { name: 'Click' }));
    expect(clicked).toBe(1);
  });

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    let clicked = 0;
    render(<Button onClick={() => { clicked++; }} disabled>Click</Button>);
    await user.click(screen.getByRole('button', { name: 'Click' }));
    expect(clicked).toBe(0);
  });

  it('applies primary variant by default', () => {
    render(<Button>X</Button>);
    const btn = screen.getByRole('button');
    expect(btn.className).toMatch(/violet/);
  });

  it('renders danger variant', () => {
    render(<Button variant="danger">X</Button>);
    expect(screen.getByRole('button').className).toMatch(/red/);
  });
});
