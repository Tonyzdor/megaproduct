import type { Priority } from '@megaproduct/shared';
import { PRIORITY_CONFIG } from '@megaproduct/shared';

interface Props {
  priority: Priority | string;
  className?: string;
}

export function PriorityBadge({ priority, className = '' }: Props) {
  const meta = PRIORITY_CONFIG[priority as Priority] ?? { label: priority, text: 'text-slate-400' };
  return (
    <span className={`text-xs font-medium ${meta.text} ${className}`}>
      {meta.label}
    </span>
  );
}
