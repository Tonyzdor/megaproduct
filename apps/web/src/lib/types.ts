// Single source of truth for view-model types in the web app.
// Re-exports shared domain types and defines UI-specific extensions.

import type {
  Requirement as SharedRequirement,
  Milestone as SharedMilestone,
  Edge as SharedEdge,
  Project as SharedProject,
  User as SharedUser,
  RequirementStatus,
  Priority,
  EdgeType,
  RequirementType,
} from '@megaproduct/shared';

export type {
  RequirementStatus,
  Priority,
  EdgeType,
  RequirementType,
};

export interface MilestoneRef {
  id: string;
  name: string;
  locked?: boolean;
}

// List-view Requirement — the API list endpoint returns a lean projection.
export interface RequirementListItem {
  id: string;
  title: string;
  status: RequirementStatus;
  priority: Priority;
  milestoneId: string | null;
  milestone: MilestoneRef | null;
  updatedAt: string;
  isLocked?: boolean;
  lockedAt?: string | null;
}

// Full requirement (with description, version list) — from GET /:id.
export type RequirementFull = SharedRequirement & {
  versions?: Array<{
    id: string;
    versionNumber: number;
    changeReason: string | null;
    createdAt: string;
  }>;
};

export type Milestone = SharedMilestone & {
  _count?: { requirements: number };
};

export type Edge = SharedEdge;
export type Project = SharedProject & {
  milestones?: Milestone[];
  _count?: { requirements: number };
};
export type User = SharedUser;
