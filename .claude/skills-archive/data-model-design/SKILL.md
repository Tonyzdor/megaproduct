---
name: data-model-design
description: Use at Phase 8 to define entity types, edge types, attributes, lifecycle states, and versioning for graph-based requirement storage. Orthogonal to UI view choices (supports both list and graph).
---

# Data Model Design (Phase 8)

Определяем структурный каркас: types узлов, types edges, атрибуты, lifecycle, версионирование. **Orthogonal** к UI view — same data model обслуживает list и graph (per ADR-004).

## Вход

- `docs/research/phases/07_scope_selection/mvp_scope.md` — какие features требуют данных
- `docs/product/definition_of_requirement.md` — что мы считаем требованием
- `docs/adr/ADR-004-adaptive-ui-list-graph.md` — data-view orthogonality requirement

## Выход

Три файла в `docs/research/phases/08_data_model/`:

### 1. `entities.md` — типы узлов + атрибуты

```markdown
# Entities (Nodes)

## Core: Requirement
Атрибуты:
- id (stable, project-unique, e.g., REQ-001)
- title (1-line)
- description (optional, markdown)
- type (enum: user_story | functional | acceptance_criterion | constraint | decision)
- status (enum: draft | pending | accepted | deprecated)
- priority (enum: must | should | could | won't)
- owner (user_id)
- confidence (enum: low | med | high — для AI-proposed)
- milestone_id (optional)
- position (for graph view: x/y — persisted, not auto-layout only)
- created_at, updated_at, locked_at

## Project
- id, name, description
- owner_id, created_at
- settings (hard_cap, default_view, etc.)

## Milestone
- id, project_id
- name, description
- hard_cap (int, default 5)
- locked (bool)
- target_date (optional)

## User
- id, email, github_id (optional)
- tier (free | pro | team)
- subscription_status

## GuestLink
- id, project_id, slug (public URL)
- created_at, expires_at (optional)
- view_scope (enum: locked-only | all-with-status)

## ExportProfile (per-project AI-tool config)
- id, project_id
- target (enum: claude-md | cursorrules | agents-md | json | markdown)
- last_generated_at
- auto_sync (bool)
```

### 2. `graph_schema.md` — типы edges + semantic

```markdown
# Graph Schema (Edges)

## Edge types

| Type | Semantic | Cardinality | Visual cue |
|------|----------|-------------|-----------|
| parent-of | hierarchical (e.g., Epic → Story) | 1:N | solid arrow, thick |
| depends-on | must be done before | N:M | dashed arrow |
| blocks | negation of depends-on, other direction | N:M | dashed-red |
| relates-to | weak semantic connection | N:M | dotted line |
| conflicts-with | two req cannot both be accepted | N:N | crossed line |
| refines | more specific than general | N:1 | solid arrow with double-head |

## Edge attributes
- id (internal)
- from_req_id, to_req_id
- type (from above)
- description (optional, 1-line)
- created_at
- created_by (user | ai_suggested)

## Constraints
- Не discord: edge нельзя create между reqs из different projects.
- `parent-of` должен быть acyclic (tree-like в рамках этого type).
- `conflicts-with` symmetric (A conflicts B ⇔ B conflicts A — stored once, displayed both ways).
- `depends-on` и `blocks` обратные — stored once, direction определяется typom.

## Queries (for list-view vs graph-view)

### List view (flat / hierarchical)
- ORDER BY parent-of хай -> дочь; within same level ORDER BY priority, status
- No explicit edge queries; `parent-of` = indent depth

### Graph view
- All nodes + all edges filtered by visibility settings
- User-toggled edge-type filters (e.g., "show depends-on only")

### Graph view для Guest Link
- Nodes filtered: status != draft
- Edges filtered: only parent-of + depends-on (hide conflicts, refines, relates-to — internal)

## Non-tree dependency %
Computed on-the-fly для triggering adaptive-UI suggestion:
`(edges WHERE type != 'parent-of') / total_edges * 100%`
Threshold: ≥30% + ≥20 nodes → UI suggests graph view.
```

### 3. `lifecycle.md` — status transitions, versioning

```markdown
# Requirement Lifecycle

## Status transitions

```
[draft] ←→ [pending] → [accepted] → [deprecated]
                  ↓
              (rejected — deleted after 30 days)
```

- **draft**: manually created by user, не видим для enforcement
- **pending**: AI-suggested или submitted for approval, не в enforcement scope
- **accepted**: в locked scope, enforced by hooks
- **deprecated**: historically kept, но не в enforcement; показан с strikethrough
- **rejected**: soft-deleted, recoverable 30 days

## Transitions rules
- draft → pending: user submits for review
- pending → accepted: user (or auto for self-created) approves
- pending → rejected: user rejects
- accepted → deprecated: user marks as obsolete (can be "unmarked" to accepted)
- Any → draft: user "reopens for editing" (breaks enforcement, requires re-approve)

## Versioning (simple diff for MVP)

Each requirement has an append-only `version_history`:

```
ReqVersion {
  req_id, version_n, timestamp,
  title, description, type, priority, status,
  change_author (user_id or "ai_mcp_agent"),
  change_reason (1-line)
}
```

- Each edit creates new version.
- Graph node always shows latest; click → history modal.
- Enforcement uses only the latest `accepted` version.

### What NOT in MVP versioning (v2)
- Branching (multiple divergent versions)
- Merge conflicts resolution UX
- Rollback to specific version (read-only history only в MVP)

## Locking semantics

### Milestone lock
- Before lock: hard_cap not enforced; reqs freely edit
- At lock: hard_cap verified; if count > hard_cap → blocking UI to trim
- After lock: new reqs in this milestone go to backlog (separate partition)
- Unlock (user-initiated): emits warning "enforcement will be weakened for milestone X"

### Per-requirement lock (accepted status)
- accepted req cannot be edited without explicit "reopen"
- Reopen → status = draft, new version created
- Re-accept → status = accepted, version n+1
```

## Phase 8 acceptance criteria

- `entities.md`, `graph_schema.md`, `lifecycle.md` все существуют и покрывают 7 MVP features из mvp_scope.md.
- Each feature from mvp_scope.md maps to ≥1 entity and ≥0 edge-type (explicit).
- Adaptive UI orthogonality — single data serves both views (graph_schema.md query examples).
- Locking semantics — ясны для hard cap (Feature 1) и accepted req enforcement (Feature 2).
- Versioning simple (append-only) — не over-engineered для MVP.

## После Phase 8

- Обновить CHECKPOINT.md.
- Thought_log: какие edge-types оказались более сложными чем ожидалось; какие versioning features были deferred; что нужно для Phase 10 PRD translation.
- Переход к Phase 9 Creative Net (с этим data model как constraint).
