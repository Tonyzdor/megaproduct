import { z } from 'zod';

export const REQUIREMENT_TYPES = [
  'user_story',
  'functional',
  'acceptance_criterion',
  'constraint',
  'decision',
] as const;

export type RequirementType = (typeof REQUIREMENT_TYPES)[number];

export const RequirementTypeSchema = z.enum(REQUIREMENT_TYPES);
