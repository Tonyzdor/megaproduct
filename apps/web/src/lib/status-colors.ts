import type { RequirementStatus } from '@megaproduct/shared';
import { REQUIREMENT_STATUSES } from '@megaproduct/shared';

export { REQUIREMENT_STATUSES };
export type { RequirementStatus };

export const STATUS_LABELS: Record<RequirementStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  in_progress: 'In Progress',
  review: 'In Review',
  accepted: 'Accepted',
  rejected: 'Rejected',
  archived: 'Archived',
};

// Hex colors consumed as strings by Cytoscape (GraphView) and inline styles
// in RequirementDetail / RequirementList. Kept as Record<RequirementStatus, string>
// rather than the {bg,text,border} Tailwind-class shape so GraphView continues
// to pass a single color to Cytoscape's data.color without a parallel map.
export const STATUS_COLORS: Record<RequirementStatus, string> = {
  draft: '#64748B',
  active: '#A78BFA',
  in_progress: '#F59E0B',
  review: '#818CF8',
  accepted: '#4ADE80',
  rejected: '#F87171',
  archived: '#475569',
};

export function getStatusStyle(status: string): string {
  return STATUS_COLORS[status as RequirementStatus] ?? STATUS_COLORS.draft;
}

export function getStatusLabel(status: string): string {
  return STATUS_LABELS[status as RequirementStatus] ?? status;
}

export const PRIORITY_COLORS: Record<string, string> = {
  must: '#F87171',
  should: '#F59E0B',
  could: '#4ADE80',
  wont: '#64748B',
};

export const PRIORITY_LABELS: Record<string, string> = {
  must: 'Must',
  should: 'Should',
  could: 'Could',
  wont: "Won't",
};
