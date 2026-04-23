# Graph Schema — Edges (Phase 8, Run 1)

Связи между Requirement-узлами. Типизированы. Orthogonal к view (list рендерит через `parent-of` indent, graph — через forced layout).

---

## Edge types

| Type | Semantic | Cardinality | Visual | List-render |
|------|----------|-------------|--------|-------------|
| **parent-of** | Hierarchical containment (Epic → Story → AC) | 1:N | Solid arrow, thick, primary color | Indent depth |
| **depends-on** | A требует B to be done first | N:M | Dashed arrow, secondary color | Sidebar "blocks" tooltip |
| **blocks** | A cannot be done until B — inverse of depends-on | derived (not stored separately) | Red-dashed | Shown in both directions |
| **relates-to** | Weak semantic connection, "see also" | N:M | Dotted line, grey | "Related" section |
| **conflicts-with** | Cannot both be accepted (by project policy) | Symmetric | Crossed line, warning color | Red warning badge |
| **refines** | More specific version of | N:1 | Solid arrow with double-head | "Parent spec" link |

## Edge entity

```
Edge {
  id              STRING  PRIMARY
  project_id      STRING  FK (redundant with req scope, но efficient for queries)
  from_req_id     STRING  FK Requirement
  to_req_id       STRING  FK Requirement
  type            ENUM    (parent-of | depends-on | relates-to | conflicts-with | refines)
  description     STRING  (optional, ≤140 chars)
  created_at      TIMESTAMP
  created_by      ENUM    (user | ai_suggested)
}
```

## Constraints / invariants

### Type-specific
- `parent-of` — acyclic forest; а req может иметь multiple parents (not a strict tree, DAG). Cycle detection on insert.
- `conflicts-with` — symmetric; stored once (canonical: lower ID as `from`), displayed both ways.
- `depends-on` — directional; cycle detection on insert (depends-on cycle = deadlock).
- `relates-to` — symmetric, stored once.
- `refines` — acyclic, typically 1:1 но allowing N parent refinements.

### Cross-project
- `from_req_id.project_id == to_req_id.project_id` — edges не cross projects.

### Delete cascade
- Requirement delete → all edges с ним as from/to — deleted.
- Milestone delete — requirements unlinked (set milestone_id = null, move to backlog).

## Queries

### List view (default)
```sql
SELECT r.*
FROM Requirement r
WHERE r.project_id = :pid
ORDER BY (structural path in parent-of)
    — computed recursively: root reqs first, then their children, etc.
```
Within same level:
```
ORDER BY priority (must > should > could > wont), status (accepted > pending > draft), title
```

### Graph view
```sql
-- Nodes
SELECT r.* FROM Requirement r WHERE r.project_id = :pid AND r.status != 'rejected'

-- Edges
SELECT e.* FROM Edge e WHERE e.project_id = :pid
```
Optional edge-type filter (UI toggle).

### Guest Link view
```sql
-- Nodes (filtered)
SELECT r.id, r.title, r.type, r.status, r.priority, r.milestone_id
FROM Requirement r
WHERE r.project_id = :pid
  AND r.status != 'rejected'
  AND (:view_scope = 'all-with-status' OR r.status = 'accepted')
  -- Hide implementation-level details

-- Edges (subset)
SELECT e.* FROM Edge e
WHERE e.project_id = :pid
  AND e.type IN ('parent-of', 'depends-on')
  -- Hide conflicts-with, relates-to, refines from outside viewers
```

### Non-tree ratio (for adaptive UI triggering)
```sql
SELECT
  (COUNT(*) FILTER (WHERE type != 'parent-of')) * 100.0 / COUNT(*) AS non_tree_pct
FROM Edge e WHERE e.project_id = :pid
```
Trigger graph view hint: `non_tree_pct >= 30% AND (SELECT COUNT(*) FROM Requirement WHERE project_id=:pid AND status='accepted') >= 20`.

## Graph view layout

### Initial layout algorithm
- Force-directed на first open
- Positions persisted в `Requirement.position` after user drag
- On layout reset — re-run force-directed с current positions as seed

### Layout switches (UI toggle, не data-model level)
- 2D force-directed (default)
- Radial (если проект имеет clear root — one req с most connections)
- Hierarchical (если `parent-of` dominant) — Elk.js layout

### Performance considerations (per Phase 7.5 feedback — TBD)
- 20-200 nodes: все layouts fine
- 200-500: use virtualisation для off-screen nodes
- 500+: force-directed с clustering (collapse по `parent-of` clusters)
- >1000: UI-level warning + offer list view
