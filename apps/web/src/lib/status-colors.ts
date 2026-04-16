export const STATUS_COLORS: Record<string, string> = {
  draft: '#64748B',
  pending: '#F59E0B',
  accepted: '#4ADE80',
  in_progress: '#A78BFA',
  active: '#A78BFA',
  review: '#818CF8',
  done: '#4ADE80',
  completed: '#4ADE80',
  blocked: '#F87171',
  client_decision: '#FB923C',
  disputed: '#F87171',
  deferred: '#94A3B8',
  deprecated: '#475569',
  rejected: '#475569',
  archived: '#475569',
  proposed_by_ai: '#C4B5FD',
};

export const STATUS_LABELS: Record<string, string> = {
  draft: 'Draft',
  pending: 'Pending',
  accepted: 'Accepted',
  in_progress: 'In Progress',
  active: 'Active',
  review: 'Review',
  done: 'Done',
  completed: 'Completed',
  blocked: 'Blocked',
  client_decision: 'Client Decision',
  disputed: 'Disputed',
  deferred: 'Deferred',
  deprecated: 'Deprecated',
  rejected: 'Rejected',
  archived: 'Archived',
  proposed_by_ai: 'AI Proposed',
};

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
