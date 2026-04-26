import type { PrismaClient } from '@prisma/client';
import type { RequirementStatus, Priority, EdgeType } from '@megaproduct/shared';

export interface MilestoneSeed {
  key: string;
  name: string;
  description?: string;
  hardCap: number;
  locked?: boolean;
}

export interface ReqSeed {
  key: string;
  title: string;
  description?: string;
  status: RequirementStatus;
  priority?: Priority;
  milestoneKey?: string;
  tags?: string[];
  /**
   * If true, requirement is created with lockedAt=now() (treated as shipped/locked).
   * Note: only set when seed semantics require an individually locked requirement —
   * status='accepted' is the canonical Phase-12 contract for shipped work.
   */
  locked?: boolean;
}

export interface EdgeSeed {
  fromKey: string;
  toKey: string;
  type: EdgeType;
  description?: string;
}

export async function seedMilestones(
  prisma: PrismaClient,
  projectId: string,
  milestones: MilestoneSeed[],
): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  const now = new Date();
  for (let i = 0; i < milestones.length; i++) {
    const m = milestones[i];
    const created = await prisma.milestone.create({
      data: {
        projectId,
        name: m.name,
        description: m.description,
        hardCap: m.hardCap,
        orderIndex: i,
        locked: m.locked ?? false,
        lockedAt: m.locked ? now : null,
      },
    });
    map.set(m.key, created.id);
  }
  return map;
}

export interface SeedReqsOptions {
  withVersions?: boolean;
}

export async function seedReqs(
  prisma: PrismaClient,
  projectId: string,
  ownerId: string,
  reqs: ReqSeed[],
  milestoneIds: Map<string, string>,
  opts: SeedReqsOptions = {},
): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  const now = new Date();
  for (const r of reqs) {
    const milestoneId = r.milestoneKey ? milestoneIds.get(r.milestoneKey) : undefined;
    if (r.milestoneKey && !milestoneId) {
      throw new Error(`seedReqs: unknown milestoneKey="${r.milestoneKey}" for req "${r.key}"`);
    }
    const created = await prisma.requirement.create({
      data: {
        projectId,
        ownerId,
        title: r.title,
        description: r.description,
        status: r.status,
        priority: r.priority ?? 'should',
        milestoneId,
        tags: r.tags ?? [],
        lockedAt: r.locked ? now : null,
      },
    });
    map.set(r.key, created.id);

    if (opts.withVersions) {
      await prisma.requirementVersion.create({
        data: {
          requirementId: created.id,
          versionNumber: 1,
          snapshot: JSON.parse(JSON.stringify(created)),
          changedBy: 'system',
          changedById: ownerId,
          changeReason: 'seed',
        },
      });
    }
  }
  return map;
}

export async function seedEdges(
  prisma: PrismaClient,
  projectId: string,
  edges: EdgeSeed[],
  reqIds: Map<string, string>,
): Promise<void> {
  if (edges.length === 0) return;
  const data = edges.map((e) => {
    const fromReqId = reqIds.get(e.fromKey);
    const toReqId = reqIds.get(e.toKey);
    if (!fromReqId) throw new Error(`seedEdges: unknown fromKey="${e.fromKey}"`);
    if (!toReqId) throw new Error(`seedEdges: unknown toKey="${e.toKey}"`);
    return {
      projectId,
      fromReqId,
      toReqId,
      type: e.type,
      description: e.description,
      createdBy: 'user' as const,
    };
  });
  await prisma.edge.createMany({ data });
}
