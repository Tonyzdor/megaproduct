# Entities (Phase 8, Run 1)

Типы узлов графа + атрибуты. Orthogonal к UI view (ADR-004).

---

## Requirement (core)

```
Requirement {
  id              STRING  PRIMARY  (e.g., REQ-001, within project)
  project_id      STRING  FK       
  title           STRING  (≤120 chars, required)
  description     TEXT    (markdown, optional)
  type            ENUM    (user_story | functional | acceptance_criterion | constraint | decision)
  status          ENUM    (draft | pending | accepted | deprecated | rejected)
  priority        ENUM    (must | should | could | wont)
  owner_id        STRING  FK (user_id)
  confidence      ENUM    (low | med | high — присваивается AI-proposed)
  milestone_id    STRING  FK (nullable for backlog)
  position        JSON    ({x: float, y: float} — persisted graph layout)
  created_at      TIMESTAMP
  updated_at      TIMESTAMP
  locked_at       TIMESTAMP (nullable — set when status=accepted и milestone locked)
  tags            ARRAY<STRING> (optional, user labels)
}
```

**Validation**:
- `type = acceptance_criterion` → должен иметь `parent-of` edge к user_story или functional (в graph_schema).
- `type = constraint` → влияет на enforcement (пониженный).
- `status` transitions — см. lifecycle.md.
- `priority` при `status=accepted` — обязательно set (not default).

## Project

```
Project {
  id              STRING  PRIMARY
  owner_id        STRING  FK (user_id)
  name            STRING  (required, ≤80 chars)
  description     TEXT    (optional, markdown)
  settings        JSON    ({hard_cap_default: int, default_view: list|graph, mcp_enabled: bool})
  created_at      TIMESTAMP
  updated_at      TIMESTAMP
}
```

**Settings** example:
```json
{
  "hard_cap_default": 5,
  "default_view": "list",
  "mcp_enabled": true,
  "guest_link_enabled": false
}
```

## Milestone

```
Milestone {
  id              STRING  PRIMARY
  project_id      STRING  FK
  name            STRING  (e.g., "v1 MVP", "Sprint 3")
  description     TEXT    (optional)
  hard_cap        INT     (default 5, configurable 1..50)
  locked          BOOL    (default false)
  locked_at       TIMESTAMP (nullable)
  target_date     DATE    (nullable)
  order_index     INT     (for UI ordering)
}
```

**Invariants**:
- `hard_cap` — enforced на COUNT(Requirement WHERE status=accepted AND milestone_id=self.id).
- Unlock triggers все requirements in this milestone: status stays accepted, но lock enforcement — пониженный (warning instead of block).

## User

```
User {
  id                   STRING  PRIMARY
  email                STRING  UNIQUE
  github_id            STRING  UNIQUE NULLABLE
  avatar_url           STRING  (nullable)
  tier                 ENUM    (free | pro | team)
  subscription_status  ENUM    (active | past_due | cancelled | trialing)
  created_at           TIMESTAMP
  last_active_at       TIMESTAMP
}
```

## GuestLink

```
GuestLink {
  id              STRING  PRIMARY
  project_id      STRING  FK
  slug            STRING  UNIQUE (public URL segment, e.g., "mvp-scope-mx72")
  created_at      TIMESTAMP
  expires_at      TIMESTAMP (nullable — permanent если null)
  view_scope      ENUM    (locked-only | all-with-status)
  view_count      INT     (analytics)
}
```

**URL format**: `megaproduct.app/shared/{slug}` — no auth required.

## ExportProfile

```
ExportProfile {
  id                STRING  PRIMARY
  project_id        STRING  FK
  target            ENUM    (claude-md | cursorrules | agents-md | json | markdown)
  last_generated_at TIMESTAMP (nullable)
  auto_sync         BOOL    (default false)
  last_sync_destination STRING (e.g., path в Git repo, API endpoint)
}
```

## AiSuggestion

```
AiSuggestion {
  id              STRING  PRIMARY
  project_id      STRING  FK
  source          ENUM    (mcp_agent | document_import | chat_extraction)
  payload         JSON    (proposed fields для new Requirement)
  status          ENUM    (pending | accepted | rejected)
  created_at      TIMESTAMP
  resolved_at     TIMESTAMP (nullable)
  resolved_by     STRING  FK user_id (nullable)
}
```

**Flow**: AI-агент через MCP предлагает → creates AiSuggestion (status=pending) → user reviews → accepted → creates Requirement (status=pending → user approves separately).

## HookConfig

```
HookConfig {
  id              STRING  PRIMARY
  project_id      STRING  FK
  target          ENUM    (claude-code | cursor | windsurf | generic-git)
  config_content  TEXT    (generated hook code)
  generated_at    TIMESTAMP
  user_modified   BOOL    (true if user hand-edited)
}
```

## Feature-Entity mapping (verification per ADR-005)

| Feature (mvp_scope.md) | Primary Entities |
|------------------------|------------------|
| 1. Locked scope + hard cap | Requirement, Milestone |
| 2. Hook-config generation | HookConfig, Requirement (readonly) |
| 3. Adaptive UI | Requirement, Project (settings.default_view) |
| 4. Multi-export | ExportProfile, Requirement (readonly) |
| 5. MCP integration | AiSuggestion, Requirement, ExportProfile |
| 6. Guest Link | GuestLink, Requirement (filtered) |
| 7. Demo mode + tutorial | Project (seeded sample), Requirement (sample) |

Все 7 features покрыты сущностями. ✓
