export type FeatureFlag = 'ff_milestone_create_ui' | 'ff_edge_create_ui';

const DEFAULTS: Record<FeatureFlag, boolean> = {
  ff_milestone_create_ui: true,
  ff_edge_create_ui: true,
};

export function isFlagEnabled(flag: FeatureFlag): boolean {
  const envKey = `VITE_${flag.toUpperCase()}`;
  const raw = (import.meta.env as Record<string, string | undefined>)[envKey];
  if (raw === 'false' || raw === '0') return false;
  if (raw === 'true' || raw === '1') return true;
  return DEFAULTS[flag];
}
