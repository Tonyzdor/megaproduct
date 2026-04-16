import type { FastifyInstance } from 'fastify';
import { requireAuth } from '../plugins/auth-guard.js';

// --- Helpers ---

async function getOwnedProject(
  app: FastifyInstance,
  projectId: string,
  userId: string,
) {
  const project = await app.prisma.project.findUnique({
    where: { id: projectId },
  });

  if (!project) return { project: null, error: 'not_found' as const };
  if (project.ownerId !== userId)
    return { project: null, error: 'forbidden' as const };
  return { project, error: null };
}

interface LockedRequirement {
  id: string;
  title: string;
  description: string | null;
  type: string;
  priority: string;
  status: string;
  tags: string[];
  milestone: { id: string; name: string } | null;
}

async function getLockedRequirements(
  app: FastifyInstance,
  projectId: string,
): Promise<LockedRequirement[]> {
  const requirements = await app.prisma.requirement.findMany({
    where: {
      projectId,
      milestone: { locked: true },
      status: { in: ['accepted', 'rejected'] },
    },
    include: {
      milestone: { select: { id: true, name: true } },
    },
    orderBy: { updatedAt: 'desc' },
  });
  return requirements;
}

function groupByMilestone(
  requirements: LockedRequirement[],
): Map<string, { name: string; reqs: LockedRequirement[] }> {
  const groups = new Map<string, { name: string; reqs: LockedRequirement[] }>();
  for (const req of requirements) {
    const msId = req.milestone?.id ?? '__unassigned__';
    const msName = req.milestone?.name ?? 'Unassigned';
    if (!groups.has(msId)) {
      groups.set(msId, { name: msName, reqs: [] });
    }
    groups.get(msId)!.reqs.push(req);
  }
  return groups;
}

// --- Format generators ---

function generateClaudeMd(
  projectName: string,
  requirements: LockedRequirement[],
): string {
  const grouped = groupByMilestone(requirements);

  let md = `# ${projectName} — Requirements Scope\n\n`;
  md += `## Locked Requirements (DO NOT modify code outside this scope)\n\n`;

  if (grouped.size === 0) {
    md += `_No locked requirements yet. Lock a milestone with accepted requirements to populate this file._\n\n`;
  }

  for (const [, group] of grouped) {
    md += `### ${group.name} (locked)\n\n`;
    for (const req of group.reqs) {
      md += `- **${req.title}**`;
      if (req.description) {
        md += `: ${req.description}`;
      }
      md += '\n';
      if (req.tags.length > 0) {
        md += `  - Tags: ${req.tags.join(', ')}\n`;
      }
      if (req.priority) {
        md += `  - Priority: ${req.priority}\n`;
      }
    }
    md += '\n';
  }

  md += `### Rules\n`;
  md += `- Only implement features listed above\n`;
  md += `- Do not add features not in this scope\n`;
  md += `- If unsure, ask before implementing\n`;
  md += `- Follow the priority order: must > should > could > wont\n`;

  return md;
}

function generateCursorRules(
  projectName: string,
  requirements: LockedRequirement[],
): string {
  const grouped = groupByMilestone(requirements);

  let rules = `# ${projectName} — Cursor Rules\n\n`;
  rules += `## Scope Constraints\n\n`;
  rules += `You are working on the "${projectName}" project. Your implementation MUST stay within the following locked requirements.\n\n`;

  if (grouped.size === 0) {
    rules += `_No locked requirements yet._\n\n`;
  }

  for (const [, group] of grouped) {
    rules += `### ${group.name}\n\n`;
    for (const req of group.reqs) {
      rules += `- [${req.priority.toUpperCase()}] ${req.title}`;
      if (req.description) {
        rules += `\n  ${req.description}`;
      }
      rules += '\n';
    }
    rules += '\n';
  }

  rules += `## Behavior Rules\n\n`;
  rules += `1. Do NOT implement features outside the scope above.\n`;
  rules += `2. Do NOT create new files or modules unrelated to the listed requirements.\n`;
  rules += `3. If a request conflicts with the locked scope, explain why and ask for clarification.\n`;
  rules += `4. Prioritize "must" items over "should" items over "could" items.\n`;
  rules += `5. Keep implementations minimal and focused on acceptance criteria.\n`;

  return rules;
}

function generateAgentsMd(
  projectName: string,
  requirements: LockedRequirement[],
): string {
  const grouped = groupByMilestone(requirements);

  let md = `# ${projectName} — Agent Instructions\n\n`;
  md += `## Purpose\n\n`;
  md += `This file defines the implementation scope for AI coding agents working on this project.\n\n`;
  md += `## Allowed Scope\n\n`;

  if (grouped.size === 0) {
    md += `_No locked requirements yet._\n\n`;
  }

  for (const [, group] of grouped) {
    md += `### ${group.name} (locked milestone)\n\n`;
    for (const req of group.reqs) {
      md += `#### ${req.title}\n`;
      if (req.description) {
        md += `${req.description}\n`;
      }
      md += `- Type: ${req.type}\n`;
      md += `- Priority: ${req.priority}\n`;
      if (req.tags.length > 0) {
        md += `- Tags: ${req.tags.join(', ')}\n`;
      }
      md += '\n';
    }
  }

  md += `## Agent Guidelines\n\n`;
  md += `- Implement ONLY the requirements listed above\n`;
  md += `- Each requirement should be implemented in its own commit when possible\n`;
  md += `- Write tests for each requirement\n`;
  md += `- Do not refactor existing code unless a requirement explicitly calls for it\n`;
  md += `- Ask for clarification if a requirement is ambiguous\n`;

  return md;
}

function generateScopeCheckScript(
  requirements: LockedRequirement[],
): string {
  // Build keyword list from requirement titles for scope checking
  const keywords = requirements
    .map((r) => r.title.toLowerCase().replace(/[^a-z0-9 ]/g, ''))
    .flatMap((t) => t.split(/\s+/).filter((w) => w.length > 3));
  const uniqueKeywords = [...new Set(keywords)];

  return `#!/usr/bin/env bash
# scope-check.sh — Claude Code hook script
# Blocks edits to files/features outside locked requirements scope.
# Exit 0 = allow, exit 2 = deny (block the tool call).
#
# Usage: bash .claude/hooks/scope-check.sh "$TOOL_INPUT"

set -euo pipefail

TOOL_INPUT="\${1:-}"

if [ -z "$TOOL_INPUT" ]; then
  # No input provided — allow by default
  exit 0
fi

# Extract the file path from tool input JSON
# Handles Edit, Write, and MultiEdit tool inputs
FILE_PATH=""
if command -v jq &>/dev/null; then
  FILE_PATH=$(echo "$TOOL_INPUT" | jq -r '.file_path // .path // .file // empty' 2>/dev/null || true)
else
  # Fallback: basic grep for file paths
  FILE_PATH=$(echo "$TOOL_INPUT" | grep -oP '"(?:file_path|path|file)"\\s*:\\s*"\\K[^"]+' 2>/dev/null || true)
fi

if [ -z "$FILE_PATH" ]; then
  # Could not determine file path — allow (fail open)
  exit 0
fi

# --- Scope keywords derived from locked requirements ---
SCOPE_KEYWORDS=(
${uniqueKeywords.map((k) => `  "${k}"`).join('\n')}
)

# If no locked requirements exist, allow everything
if [ \${#SCOPE_KEYWORDS[@]} -eq 0 ]; then
  exit 0
fi

# Check if the file path or content relates to a known scope keyword
FILE_LOWER=$(echo "$FILE_PATH" | tr '[:upper:]' '[:lower:]')
for keyword in "\${SCOPE_KEYWORDS[@]}"; do
  if [[ "$FILE_LOWER" == *"$keyword"* ]]; then
    # File path matches a scope keyword — allow
    exit 0
  fi
done

# Check the tool input content for scope keywords
INPUT_LOWER=$(echo "$TOOL_INPUT" | tr '[:upper:]' '[:lower:]')
for keyword in "\${SCOPE_KEYWORDS[@]}"; do
  if [[ "$INPUT_LOWER" == *"$keyword"* ]]; then
    # Tool input references in-scope content — allow
    exit 0
  fi
done

# No scope keyword matched — deny the edit
echo "BLOCKED: This edit appears to be outside the locked requirements scope."
echo "Allowed scope keywords: \${SCOPE_KEYWORDS[*]}"
echo "File: $FILE_PATH"
exit 2
`;
}

// --- Routes ---

export async function exportRoutes(app: FastifyInstance) {
  app.addHook('preHandler', requireAuth);

  // GET /projects/:projectId/export/claude-md
  app.get(
    '/projects/:projectId/export/claude-md',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { project, error } = await getOwnedProject(
        app,
        projectId,
        req.userId!,
      );

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const requirements = await getLockedRequirements(app, projectId);
      const content = generateClaudeMd(project!.name, requirements);

      return { content, filename: 'CLAUDE.md' };
    },
  );

  // GET /projects/:projectId/export/cursorrules
  app.get(
    '/projects/:projectId/export/cursorrules',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { project, error } = await getOwnedProject(
        app,
        projectId,
        req.userId!,
      );

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const requirements = await getLockedRequirements(app, projectId);
      const content = generateCursorRules(project!.name, requirements);

      return { content, filename: '.cursorrules' };
    },
  );

  // GET /projects/:projectId/export/agents-md
  app.get(
    '/projects/:projectId/export/agents-md',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { project, error } = await getOwnedProject(
        app,
        projectId,
        req.userId!,
      );

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const requirements = await getLockedRequirements(app, projectId);
      const content = generateAgentsMd(project!.name, requirements);

      return { content, filename: 'AGENTS.md' };
    },
  );

  // GET /projects/:projectId/export/json
  app.get(
    '/projects/:projectId/export/json',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const [requirements, edges, milestones] = await Promise.all([
        app.prisma.requirement.findMany({
          where: { projectId },
          include: { milestone: { select: { id: true, name: true } } },
          orderBy: { updatedAt: 'desc' },
        }),
        app.prisma.edge.findMany({
          where: { projectId },
          orderBy: { createdAt: 'desc' },
        }),
        app.prisma.milestone.findMany({
          where: { projectId },
          orderBy: { orderIndex: 'asc' },
        }),
      ]);

      const content = JSON.stringify(
        { requirements, edges, milestones },
        null,
        2,
      );

      return { content, filename: 'requirements.json' };
    },
  );

  // GET /projects/:projectId/export/hook-config
  app.get(
    '/projects/:projectId/export/hook-config',
    async (req, reply) => {
      const { projectId } = req.params as { projectId: string };
      const { error } = await getOwnedProject(app, projectId, req.userId!);

      if (error === 'not_found')
        return reply.status(404).send({ error: 'Project not found' });
      if (error === 'forbidden')
        return reply.status(403).send({ error: 'Forbidden' });

      const requirements = await getLockedRequirements(app, projectId);
      const shellScript = generateScopeCheckScript(requirements);

      const config = {
        hooks: {
          PreToolUse: [
            {
              matcher: 'Edit|Write|MultiEdit',
              hooks: [
                {
                  type: 'command' as const,
                  command: 'bash .claude/hooks/scope-check.sh "$TOOL_INPUT"',
                },
              ],
            },
          ],
        },
      };

      return { config, shellScript };
    },
  );
}
