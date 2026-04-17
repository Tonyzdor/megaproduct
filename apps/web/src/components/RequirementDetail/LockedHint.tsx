import type { ReactNode } from 'react';
import { Tooltip } from '../Tooltip';

const MESSAGE = 'Requirement is locked — unlock to edit';

interface Props {
  when: boolean;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  fullWidth?: boolean;
}

export function LockedHint({ when, children, side = 'bottom', fullWidth = false }: Props) {
  if (!when) return <>{children}</>;
  return (
    <Tooltip content={MESSAGE} side={side} className={fullWidth ? 'block w-full' : ''}>
      {children}
    </Tooltip>
  );
}
