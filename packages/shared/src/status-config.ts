import type { RequirementStatus } from './status.js';
import type { Priority, EdgeType } from './types.js';

export interface StatusMeta {
  label: string;
  bg: string;
  text: string;
  hex: string;
}

export const STATUS_CONFIG: Record<RequirementStatus, StatusMeta> = {
  draft: { label: 'Draft', bg: 'bg-slate-500', text: 'text-slate-100', hex: '#64748B' },
  active: { label: 'Active', bg: 'bg-violet-400', text: 'text-white', hex: '#A78BFA' },
  in_progress: { label: 'In Progress', bg: 'bg-amber-500', text: 'text-white', hex: '#F59E0B' },
  review: { label: 'In Review', bg: 'bg-indigo-400', text: 'text-white', hex: '#818CF8' },
  accepted: { label: 'Accepted', bg: 'bg-green-500', text: 'text-white', hex: '#4ADE80' },
  rejected: { label: 'Rejected', bg: 'bg-red-400', text: 'text-white', hex: '#F87171' },
  archived: { label: 'Archived', bg: 'bg-slate-600', text: 'text-slate-200', hex: '#475569' },
};

export interface PriorityMeta {
  label: string;
  text: string;
  hex: string;
}

export const PRIORITY_CONFIG: Record<Priority, PriorityMeta> = {
  must: { label: 'Must', text: 'text-red-400', hex: '#F87171' },
  should: { label: 'Should', text: 'text-amber-400', hex: '#F59E0B' },
  could: { label: 'Could', text: 'text-blue-400', hex: '#60A5FA' },
  wont: { label: "Won't", text: 'text-slate-500', hex: '#64748B' },
};

export interface EdgeMeta {
  label: string;
  hex: string;
}

export const EDGE_CONFIG: Record<EdgeType, EdgeMeta> = {
  parent_of: { label: 'parent of', hex: '#8B5CF6' },
  depends_on: { label: 'depends on', hex: '#818CF8' },
  blocks: { label: 'blocks', hex: '#F87171' },
  relates_to: { label: 'relates to', hex: '#475569' },
  conflicts_with: { label: 'conflicts with', hex: '#F87171' },
  refines: { label: 'refines', hex: '#64748B' },
};
