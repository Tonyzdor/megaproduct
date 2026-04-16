export type RequirementStatus = 'draft' | 'pending' | 'accepted' | 'in_progress' | 'review' | 'done' | 'blocked' | 'client_decision' | 'disputed' | 'deferred' | 'deprecated' | 'rejected' | 'proposed_by_ai';

export type RequirementType = 'user_story' | 'functional' | 'acceptance_criterion' | 'constraint' | 'decision';

export type Priority = 'must' | 'should' | 'could' | 'wont';

export type EdgeType = 'parent_of' | 'depends_on' | 'blocks' | 'relates_to' | 'conflicts_with' | 'refines';

export interface Requirement {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  type: RequirementType;
  status: RequirementStatus;
  priority: Priority;
  ownerId: string | null;
  confidence: 'low' | 'medium' | 'high' | null;
  milestoneId: string | null;
  positionX: number | null;
  positionY: number | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  lockedAt: string | null;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  ownerId: string;
  settings: {
    hardCapDefault: number;
    defaultView: 'list' | 'graph';
    mcpEnabled: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  description: string | null;
  hardCap: number;
  locked: boolean;
  lockedAt: string | null;
  targetDate: string | null;
  orderIndex: number;
}

export interface Edge {
  id: string;
  projectId: string;
  fromReqId: string;
  toReqId: string;
  type: EdgeType;
  description: string | null;
  createdBy: 'user' | 'ai_suggested';
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  githubId: string | null;
  avatarUrl: string | null;
  tier: 'free' | 'pro' | 'pro_plus' | 'team';
  createdAt: string;
}

export interface GuestLink {
  id: string;
  projectId: string;
  slug: string;
  viewScope: 'locked_only' | 'all_with_status';
  expiresAt: string | null;
  viewCount: number;
  createdAt: string;
}
