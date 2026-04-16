import {
  STATUS_CONFIG,
  PRIORITY_CONFIG,
  type RequirementStatus,
  REQUIREMENT_STATUSES,
} from '@megaproduct/shared';

export { STATUS_CONFIG, PRIORITY_CONFIG, REQUIREMENT_STATUSES };
export type { RequirementStatus };

// --- Canonical accessors (prefer these) ---

export function getStatusStyle(status: string): string {
  const meta = STATUS_CONFIG[status as RequirementStatus];
  if (!meta) {
    console.warn(`[status-colors] Unknown status: ${status}. Falling back to slate.`);
    return STATUS_CONFIG.draft.hex;
  }
  return meta.hex;
}

export function getStatusLabel(status: string): string {
  return STATUS_CONFIG[status as RequirementStatus]?.label ?? status;
}

export function getStatusBgClass(status: string): string {
  return STATUS_CONFIG[status as RequirementStatus]?.bg ?? 'bg-slate-500';
}

// --- Legacy back-compat exports (derived from STATUS_CONFIG / PRIORITY_CONFIG) ---
// These exist so Task 10 (RequirementDetail split) can migrate incrementally.

export const STATUS_LABELS: Record<RequirementStatus, string> = Object.fromEntries(
  Object.entries(STATUS_CONFIG).map(([k, v]) => [k, v.label]),
) as Record<RequirementStatus, string>;

export const STATUS_COLORS: Record<RequirementStatus, string> = Object.fromEntries(
  Object.entries(STATUS_CONFIG).map(([k, v]) => [k, v.hex]),
) as Record<RequirementStatus, string>;

export const PRIORITY_COLORS: Record<string, string> = Object.fromEntries(
  Object.entries(PRIORITY_CONFIG).map(([k, v]) => [k, v.hex]),
);

export const PRIORITY_LABELS: Record<string, string> = Object.fromEntries(
  Object.entries(PRIORITY_CONFIG).map(([k, v]) => [k, v.label]),
);
