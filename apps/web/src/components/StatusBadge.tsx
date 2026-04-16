import type { RequirementStatus } from '@megaproduct/shared';
import { STATUS_CONFIG } from '@megaproduct/shared';

type Variant = 'dot' | 'pill' | 'ring';

interface Props {
  status: RequirementStatus | string;
  variant?: Variant;
  className?: string;
}

export function StatusBadge({ status, variant = 'pill', className = '' }: Props) {
  const meta = STATUS_CONFIG[status as RequirementStatus] ?? STATUS_CONFIG.draft;

  if (variant === 'dot') {
    return (
      <span
        aria-label={`Status: ${meta.label}`}
        className={`inline-block h-2 w-2 rounded-full ${meta.bg} ${className}`}
      />
    );
  }
  if (variant === 'ring') {
    return (
      <span
        className={`inline-flex items-center rounded-full border-2 border-current px-2 py-0.5 text-xs font-medium ${meta.text} ${className}`}
      >
        {meta.label}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${meta.text} ${meta.bg} ${className}`}
    >
      {meta.label}
    </span>
  );
}
