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

// Version snapshot shown in the version timeline.
export interface RequirementVersion {
  id: string;
  versionNumber: number;
  // Free-form user identifier (e.g. 'system' or user id), not an enum.
  changedBy: string;
  changeReason: string | null;
  createdAt: string;
}

// Lightweight reference to another requirement, embedded in edges.
export interface RequirementRef {
  id: string;
  title: string;
}

// Edge with populated requirement ref, as returned by GET /:id.
export interface RequirementEdge {
  id: string;
  type: EdgeType;
  toReq?: RequirementRef;
  fromReq?: RequirementRef;
}

// Full requirement from GET /:id with all populated relations.
export type RequirementFull = SharedRequirement & {
  milestone: MilestoneRef | null;
  edgesFrom?: RequirementEdge[];
  edgesTo?: RequirementEdge[];
  versions?: RequirementVersion[];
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
