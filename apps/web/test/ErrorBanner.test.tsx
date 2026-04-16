import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBanner } from '../src/components/ErrorBanner';

describe('ErrorBanner', () => {
  it('renders message', () => {
    render(<ErrorBanner kind="error" message="Something broke" />);
    expect(screen.getByText('Something broke')).toBeInTheDocument();
  });

  it('has role alert for errors', () => {
    render(<ErrorBanner kind="error" message="x" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders CTA button when onAction provided', () => {
    let clicked = false;
    render(
      <ErrorBanner
        kind="warning"
        message="pre-gate"
        action={{ label: 'Fix', onClick: () => { clicked = true; } }}
      />,
    );
    const btn = screen.getByRole('button', { name: 'Fix' });
    btn.click();
    expect(clicked).toBe(true);
  });
});
