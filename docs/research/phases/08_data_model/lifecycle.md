# Requirement Lifecycle (Phase 8, Run 1)

Status transitions, versioning, locking semantics.

---

## Status state machine

```
     [draft]
       ↕
    [pending]
       ↓
    [accepted] ←─ lock boundary
       ↓
   [deprecated]
       ↓
   [rejected] → soft-deleted после 30 days
```

### States

- **draft** — пользовательский workspace. Свободный редак. НЕ в enforcement scope. НЕ видим Guest Link (если `view_scope = locked-only`).
- **pending** — AI-suggested или submitted for approval. НЕ в enforcement. Видим в backlog с pending-badge.
- **accepted** — в scope. В enforcement. Visible в Guest Link. Locked для редактирования (требует reopen).
- **deprecated** — исторически заархивирован. Visible с strikethrough. НЕ в enforcement. НЕ в Guest Link.
- **rejected** — soft-delete. Recovery возможен 30 days. После 30 days — permanent delete.

### Transitions

| From | To | Trigger | Side effects |
|------|-----|---------|-------------|
| (none) | draft | User creates | — |
| (none) | pending | AI suggests (MCP) or Document Mode paste | Creates AiSuggestion |
| draft | pending | User "submit for review" | AI validation pipeline (optional) |
| draft | accepted | User self-create + accept (if milestone not locked) | Lock req editing |
| pending | accepted | User approves | Lock req editing, update version_history |
| pending | rejected | User rejects | Trigger 30-day deletion timer |
| accepted | draft | User "reopen for edit" | **Breaks enforcement**, creates new version on save, requires re-accept |
| accepted | deprecated | User marks obsolete | Removes from enforcement scope |
| deprecated | accepted | User un-deprecates | Restores enforcement |
| accepted | rejected | — (not directly allowed) | Must go accepted → draft → rejected |
| rejected (30d) | permanently deleted | Automated | Hard delete + cascade |

### Enforcement scope

**Hook scripts enforce**: `status = 'accepted' AND milestone.locked = true`.

Если milestone unlocked: warnings only, no blocking.

## Versioning

### Append-only version history

```
ReqVersion {
  id                STRING  PRIMARY
  req_id            STRING  FK
  version_n         INT     (starts from 1)
  timestamp         TIMESTAMP
  changed_by        ENUM    (user | ai_mcp_agent | import)
  changed_by_id     STRING  FK user_id (nullable для ai/import)
  change_reason     STRING  (optional 1-line)
  snapshot          JSON    (full Requirement-state at this version)
}
```

### When new version created
- Every save to Requirement (UI-driven edit).
- Every status transition (auto-appended).
- Every MCP-agent update.

### NOT в MVP versioning
- Branching (multiple divergent paths)
- Merge UX
- Restoring to specific version (read-only history only)

### Version access (MVP)
- UI: hover req → "history" icon → modal with list of versions
- Show: timestamp, changed_by, change_reason, diff from previous (snippet-level)
- No "revert" button в MVP (deferred to v2)

## Locking

### Milestone lock

**Before lock**:
- hard_cap not enforced strictly; soft warning at 80% of cap
- Reqs freely add/edit/remove

**At lock trigger** (user clicks "Lock milestone"):
- Check: count(accepted reqs в milestone) > hard_cap?
  - Yes → blocking UI: "must trim before lock"
  - No → proceed
- Set `Milestone.locked = true, locked_at = now()`
- Mark all accepted reqs in milestone `locked_at = now()` (if not already)
- Enable enforcement hooks pipeline for reqs в этой milestone
- Generate/update HookConfig entries

**After lock**:
- New reqs for this milestone → go to backlog (no milestone_id)
- Editing accepted reqs requires explicit reopen (status → draft)
- Unlock (user-initiated) requires confirmation: "enforcement will be weakened"

### Per-requirement lock (accepted status)

Accepted req cannot be edited in-place. User must:
1. Click "Reopen for edit" button
2. Confirm "this will require re-acceptance"
3. Status → draft, new version created
4. User edits
5. User re-accepts → status = accepted, version n+1, locked_at = now()

During "reopen → re-accept" window, hook scripts see stale cached version (yesterday's accepted). Sync post-accept.

### Hard cap enforcement modes

| Milestone state | Attempt add req (would exceed cap) | UI |
|-----------------|-----------------------------------|----|
| Not locked | Allow + soft warning "near cap" | Yellow badge |
| At cap limit + add attempt | Blocked + force trade-off UI | Modal: "Remove one req to add this" |
| Locked | Cannot add accepted; can add to backlog | Move automatically |

Force trade-off UI = key mitigation для F14 (scope creep).

## MCP interaction flow

```
[Claude Code session starts]
        ↓
[Reads MCP: get_requirements(project_id)]
        ↓
[Returns: accepted reqs + milestone context]
        ↓
[User asks agent to implement]
        ↓
[Agent proposes action]
        ↓
[MCP: check_scope(action) — is action within any req scope?]
        ↓
    ┌───┴───┐
    Yes        No
    ↓          ↓
  Allow    [Block + suggest: "create new req or pick existing"]
    ↓          ↓
  [Agent executes]    [User creates AiSuggestion]
                          ↓
                     [User reviews, accepts → new Requirement]
```

## Lifecycle acceptance criteria (for PRD)

- User story: "As a user, I can lock a milestone only if all its accepted reqs fit hard_cap. Otherwise forced trim."
- User story: "As a user, I can reopen an accepted req for edit, understanding enforcement will pause until re-accept."
- User story: "As an AI agent via MCP, I can propose new reqs but cannot silently add them to accepted scope."
- User story: "As a stakeholder with Guest Link, I see only accepted reqs; draft/rejected invisible."

## Open questions for Phase 9 Creative Net

1. Hard cap — should be visible badge в UI header of milestone (e.g., "4/5 locked"), или hidden until approaching limit?
2. Force trade-off UI — modal vs inline? UX impact.
3. AiSuggestion vs direct accepted — should MCP-suggested reqs default to pending (user-reviewed) или to draft (user ignored by default)?
4. Version history — show always or opt-in per-requirement?

→ Resolved by Creative Net ensemble discussion.
