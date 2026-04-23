# Stimulus Bundle (Phase 12.7)

> **Authoritative textual description** of the current megaProduct UI, verified against source code on 2026-04-18. Subagent personas MUST ground their walkthroughs in this bundle — absence of an element here = absence in product. Absent features are flagged **[MISSING]**.

---

## Screen 1 — Landing page (`/`)

**Route**: `/` when unauthenticated.

**Layout**: single centered card on slate-950 background.

**Visible elements**:
1. H1 headline (5xl, white, extrabold, 2 lines):
   > "Lock the scope.
   > Your AI honors it."
2. Sub-headline (lg, slate-400, centered, max-width ~32rem):
   > "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits."
3. CTA button (large, violet-600 bg, white text, rounded-xl):
   > "Sign in with GitHub"

**Interactions**:
- Clicking CTA → `/api/auth/github` OAuth flow → callback → `/projects`

**[MISSING]**:
- No hero video, no screenshots, no demo gif
- No pricing page link in any header
- No "How it works" section
- No social proof / testimonials
- No "Continue with Google" or email sign-up
- No footer (no links to privacy / terms / docs)
- No product tour
- No company logo other than the text wordmark

---

## Screen 2 — Projects list (`/projects`)

**Route**: `/projects` after login.

**Layout**: top header + centered main content.

**Top header** (slate-900 bg, border-b):
- Left: text "megaProduct" (violet-400, extrabold)
- Right cluster:
  - "+ New project" button (violet, primary)
  - UserMenu avatar (circle, opens dropdown with "Logout")

**Main content** (max-w-4xl, centered, p-8):
- H1: "Your Projects" (2xl, white)
- If 0 projects: dashed-bordered card with "No projects yet" + "Create your first project" button
- If ≥1 projects: grid of cards, each:
  - Project name (semibold white)
  - Description (sm, slate-400, optional)
  - Right side: "{N} reqs" + "{N} milestones" (counters)
  - Hover: border turns violet-600

**"+ New project" inline form** (appears inline above list, NOT a modal):
- H2 "New Project"
- Input: name (required)
- Textarea: description (optional, 2 rows)
- Buttons: "Create" (primary) + "Cancel" (ghost)

**[MISSING]**:
- No template selector ("Start with blank / SaaS MVP / PRD / …")
- No import from Notion / Markdown / CSV
- No search / filter for projects
- No sort (alphabetical / recent / …)
- No archive button on project cards
- No AI-drafting entry point (e.g., "Describe your project, we create requirements")
- No recent activity digest
- No team invitation flow

---

## Screen 3 — Project detail, LIST view (`/projects/:id`, default)

**Route**: `/projects/:id`.

**Top bar** (slate-900, border-b):
- Left: "megaProduct" wordmark → link back to /projects, `/`, project name (sm, white)
- Right cluster:
  - **ViewToggle** — pill toggle between "List" / "Graph" (list is default-selected)
  - **KebabMenu (⋯)** — top-right actions: "Export…", "Share…"
  - **UserMenu** avatar

**MilestoneHeader** (second row, slate-900/50, border-b, horizontal-scroll):
- "All" button (filter, shows all reqs when pressed)
- Then one chip per milestone:
  - Milestone name (e.g., "v0 Foundation Fix")
  - Violet pill with: `🔒 {count} of {hardCap} max` OR `🔓 {count} of {hardCap} max` (lock emoji matches locked state)
  - Kebab menu (⋯) next to each chip with items: "Lock milestone" / "Unlock milestone" (toggles)

**Error banner** (appears above milestone chips when lock fails, e.g., "milestone has unready requirements" or "hard_cap_exceeded")

**Main split**:
- **Left 280px**: RequirementList (see Screen 3a)
- **Right flex-1**: RequirementDetail (see Screen 3b) OR empty state:
  > "No requirement selected
  > Select a requirement from the list or create a new one"

### 3a — RequirementList (280px left sidebar)

**Header**: "Requirements" + count badge (top-right)

**Scrollable list**:
- Grouped by milestone (uppercase section headers with milestone name)
- Plus "Unassigned" section for reqs with no milestone
- Each row = clickable button:
  - Colored status dot (7 colors; see Status-color key below)
  - Title (truncated if long)
  - 🔒 amber icon if locked (tooltip: "Individually locked" or "Locked via milestone")
  - Selected row: bg-violet-600/10 + left border violet-500

**Empty state**: "No requirements yet"

**Bottom input**: "Type title, press Enter" input (quick-add).
- On Enter: creates requirement with title only (priority/milestone default, status=draft)
- Input disables while pending

**[MISSING]**:
- No multi-select / bulk actions
- No sort controls (priority / recent / alphabetical)
- No filter toggle (e.g., "hide won't", "show only locked")
- No drag-to-reorder
- No color legend for status dots
- No search-within-list

### 3b — RequirementDetail (flex-1 right panel, only when req selected)

**ReqHeader** (top, border-b, p-4):
- Editable title input (large, white, semibold)
- Status dropdown (xs, 6 options — "Accepted" hidden, reachable only via Lock flow):
  - Draft / Active / In Progress / In Review / Rejected / Archived
- "Close" button (ghost)

**ReqBody** (p-4):
- Label "Description" (xs, uppercase)
- Textarea (8 rows, slate-950 bg, violet-500 focus border)
- Placeholder: "Describe the requirement…"
- Autosaves on blur (no explicit Save button)

**ReqMeta** (grid 2 cols, border-t, p-4):
- Priority dropdown: Must / Should / Could / Won't
- Milestone dropdown: "— none —" + list of milestones
- Tags input (comma-separated, col-span 2)

**ReqDependencies** (border-t, p-4) — **READ-ONLY** section:
- Label "Dependencies" (xs, uppercase)
- If no edges: section is hidden entirely
- Subsections "Outgoing" + "Incoming", each showing:
  - Small colored badge with edge type label ("blocks", "depends on", "parent of", "relates to", "conflicts with", "refines")
  - Target req title
  - Click navigates to that req's detail
- **[MISSING]**: no "Add dependency" button, no drag handles, no edge-type picker in the UI. Creating dependencies is only possible via API (`POST /projects/:id/edges`) — there is **no web UI to create edges**.

**ReqLockPanel** (border-t, p-4):
- Shows lock state and lock/unlock button (button only when req is in status=review/accepted/rejected)
- "Requires review/accepted/rejected status before locking" messaging

**Bottom danger zone** (mt-auto, border-t, p-4):
- "Delete requirement" button (danger red, disabled if locked)
- Click → ConfirmDialog: "{title} will be permanently removed along with its version history" + [Cancel] [Delete]

**[MISSING]**:
- No user-story template (no "As a [user] / I want [action] / So that [outcome]" fields)
- No acceptance criteria list / rubric
- No assignee field (no "Owner" / "Reviewer")
- No comment thread
- No activity feed / audit log
- No attachments / file uploads
- No business-impact / metric field
- No linked-PR / linked-issue field
- No effort estimate / story points
- No due date / target date on individual req
- No rich text (bold/italic/lists/code blocks) — plain textarea only
- No AI drafting entry (no "/draft" prompt)
- No reviewer-required toggle
- No versioning UI (though `RequirementVersion` exists in DB)

---

## Screen 4 — Project detail, GRAPH view (`/projects/:id?view=graph`)

**Top bar + MilestoneHeader**: identical to List view.

**Center**: Cytoscape.js force-directed graph, flex-1.

**Right 400px**: RequirementDetail panel (same as list view, shown when node selected; else empty state).

**Graph rendering** (from `GraphView.tsx`):
- Nodes:
  - Circle, size = 16px + edgeCount × 6 (min 20)
  - Background color = status hex (see Status-color key)
  - Label = title, below node, 11px, slate-200
- Edges:
  - Default style: bezier curve, grey (#64748B), 1.5px, triangle arrow
  - `parent_of`: thicker violet (#8B5CF6), no arrow
  - `depends_on`: indigo (#818CF8)
  - `blocks`: red (#F87171)
  - `relates_to`: grey (#475569)
  - `conflicts_with`: red dashed (similar to blocks)
  - `refines`: grey thin
- Default layout: force-directed ("cose" or similar cytoscape default)
- No zoom/pan controls visible; mouse-drag and wheel-zoom work via cytoscape defaults
- Clicking a node selects it (highlights via cytoscape + calls onSelectNode)
- Orphan nodes (no edges) end up somewhere in the layout — in seed data they cluster at the bottom as a long horizontal row of disconnected dots (Phase 12.3 convergent finding)

**[MISSING]**:
- No legend for node colors (user must infer status from dot color)
- No legend for edge colors/types
- No layout switcher (no hierarchical / swimlane / tree)
- No filter bar ("show only blockers", "hide won't", "highlight path from X")
- No orphan cluster treatment (no "unconnected" separator, no dim, no filter)
- No mini-map
- No search "jump to node"
- No right-click context menu on nodes/edges
- No drag-to-connect affordance for creating new edges
- No saved layouts / viewports

---

## Screen 5 — Export drawer (right-side Drawer, opened from kebab "Export…")

**Drawer** (slide-in from right, width="md" ≈ 512px):
- Tab header: "Export" / "Share" (toggle)
- Closable via X

**Export tab content** (`DownloadPanel`):
- Label "Format"
- Radio group (4 options):
  1. **CLAUDE.md** — "For Claude Code projects"
  2. **.cursorrules** — "For Cursor IDE"
  3. **AGENTS.md** — "Generic agent guidance"
  4. **hook config (JSON)** — "Claude Code / Cursor hooks" → `hooks.json`
- Below: rendered text preview (read-only, mono font, bg-slate-950)
- Bottom buttons: "Copy" + "Download"

**[MISSING]**:
- No PDF export
- No Markdown (generic) export
- No CSV / JSON export for data pipelines
- No Linear / Jira / Notion direct push — only file download
- No scheduled export / email report
- No templating / customization of export
- No API key / webhook visible

---

## Screen 6 — Share drawer (opened from kebab "Share…")

**Share tab content** (`SharePanel`):
- Label "View scope for new link"
- Select dropdown:
  - "Locked only — accepted + rejected from locked milestones"
  - "All with status (except archived)"
- Primary button "Create guest link"
- List of existing links, each:
  - URL (monospaced, violet-300, truncated) with view count
  - Scope label (small)
  - [Copy] [Revoke] buttons (revoke confirms via ConfirmDialog)
- Empty state: "No guest links yet."

**[MISSING]**:
- No email invite (no "Share via email to x@y.com")
- No per-user permissions (no "read / comment / edit" tier)
- No expiration date
- No password protection
- No "link last viewed by {name}" signal
- No read receipts
- No comment/reaction capability in guest view
- No teammate invitation (to give them a user account, not just a link)

---

## Screen 7 — Guest view (`/shared/:slug`)

**Route**: `/shared/:slug` (public, no auth required).

**Top header** (slate-900):
- "SHARED PROJECT" uppercase mini-label
- H1: project name (2xl, white)
- Subtitle: "Shared by {ownerName}"

**Progress section** (border-b):
- "{N} of {N} accepted" counter
- Progress bar (green fill, slate-700 track)
- Percentage right-aligned

**Requirements grouped by milestone**:
- Milestone name as section header (uppercase slate-500)
- Each req row:
  - Status dot + title + priority badge + status badge (full pill) + link count
- "No milestone" section at bottom for orphans

**Footer**: "Powered by megaProduct" (fixed, bottom, small grey)

**Error states**:
- 410: "This shared link has expired"
- 404: "This shared link does not exist"

**[MISSING]**:
- No comment / reaction / approve button for stakeholder
- No "last updated" timestamp on reqs
- No business-impact column
- No history / change log
- No stakeholder identification (no "you are: {email}") — link is fully anonymous
- No request-to-edit / ask-question CTA

---

## Status color key (authoritative)

| Status | Label | Hex | Meaning (inferred from code) |
|---|---|---|---|
| `draft` | Draft | `#64748B` grey | Initial state on creation |
| `active` | Active | `#A78BFA` violet | Being worked on |
| `in_progress` | In Progress | `#F59E0B` amber | Active coding / in-flight |
| `review` | In Review | `#818CF8` indigo | Awaiting review before lock |
| `accepted` | Accepted | `#4ADE80` green | Locked in scope (reached only via Lock action) |
| `rejected` | Rejected | `#F87171` red | Decided not to do |
| `archived` | Archived | `#475569` dark | Hidden from active work |

**No visible legend in app.** Persona would need to hover or experiment to decode.

---

## Priority key (4 values)

| Priority | Label | Color | Meaning (inferred) |
|---|---|---|---|
| `must` | Must | red | MoSCoW must |
| `should` | Should | amber | MoSCoW should |
| `could` | Could | blue | MoSCoW could |
| `wont` | Won't | grey | MoSCoW won't (currently) |

---

## Edge type key (6 values, API-only to create)

| Type | Label | Color | Notes |
|---|---|---|---|
| `parent_of` | parent of | violet | Thicker, no arrow |
| `depends_on` | depends on | indigo | With arrow |
| `blocks` | blocks | red | With arrow |
| `relates_to` | relates to | grey | Default, thin |
| `conflicts_with` | conflicts with | red | With arrow |
| `refines` | refines | grey | With arrow |

---

## Milestone object (shape)

Each milestone has:
- `id` (CUID)
- `name` (string, e.g., "v0 Foundation Fix")
- `hardCap` (integer, max # of accepted requirements)
- `locked` (boolean)
- `_count.requirements` (integer)
- Lock sequence: review-required → lock OK if all reqs at review/accepted/rejected status, cap not exceeded → becomes Accepted

**Important**: The MilestoneHeader UI does NOT have an "Add milestone" button. Milestones can ONLY be created via POST `/api/projects/:id/milestones` (API call). There is **no web form for milestone creation**. This is a bug / gap. When a persona asks "add milestone X", they CANNOT do it in the UI — they are stuck.

---

## Seeded data in existing screenshots

Projects listing (stimulus `projects.png`): 3 seed projects. Only 1 is meaningfully populated ("megaProduct MVP").

"megaProduct MVP" project has:
- 3 milestones: "v0 Foundation Fix" (locked, 7 reqs accepted + overflow "8 of 7 max"), "v1 CRUD Completion", "v2 Discovery & Depth"
- ~21 requirements across milestones
- ~10-14 edges (various types)
- 10+ orphan nodes visible in graph

**This is dogfood data** — product team uses their own tool. Milestone names read as engineering jargon for stimulus purposes.

---

## Known UX issues (from stimulus `_notes.md`)

**issue-001: Kebab-menu on milestone chip clipped by `overflow-x-auto` parent**. Only a narrow sliver is visible. Stimulus uses inline fix; production would need Portal.

**issue-002: Status selector in requirement_detail shows "Draft" for accepted requirement**. Race between optimistic update and initial state, OR incorrect mapping at open. Visible in current stimulus.

**issue-003: Orphan row in graph view**. 10+ disconnected nodes form a horizontal line at bottom of viewport, reading as debug overlay.

---

## Frontend routes summary

| Route | Auth | Purpose |
|---|---|---|
| `/` | no | Landing |
| `/auth/callback` | callback | OAuth return |
| `/projects` | yes | Projects list |
| `/projects/:id` | yes | Project detail (list view default) |
| `/projects/:id` + ViewToggle | yes | Graph view |
| `/shared/:slug` | no | Guest view |

**[MISSING routes]**:
- No `/pricing`
- No `/settings` / `/account`
- No `/docs` or `/help`
- No `/onboarding` / `/tour`
- No `/team` / `/invite`
- No `/cli` / `/api` / `/integrations` page

---

## Keyboard shortcuts (from code)

- Enter in quick-add input → create req
- Escape / close button → close detail pane
- Tab to navigate form fields

**[MISSING]**:
- No documented shortcuts page
- No `?` overlay
- No Cmd+K command palette
- No J/K list navigation
- No G+L / G+G view switch shortcuts

---

## Backend API summary (what's technically possible, even if UI doesn't surface)

Routes exist for:
- Projects CRUD
- Milestones CRUD (create via API, but no UI)
- Requirements CRUD + lock/unlock
- Edges CRUD (create via API, but no UI)
- Guest links
- Export (claude-md / cursorrules / agents-md / hook-config)
- Auth (GitHub OAuth)

Routes DO NOT exist for:
- Comments
- Activity / audit
- Assignees
- Linear / Jira / Slack integrations
- CLI (no telemetry or sync endpoints)
- MCP server

---

## Persona guidance for walkthrough

When walking through this bundle:
1. **Assume the UI is exactly what this doc describes.** No more, no less.
2. If the persona wants to do X and X is **[MISSING]**, report it as a friction event with severity:
   - Blocker: persona cannot continue task at all
   - Major: persona has a workaround but it's costly
   - Minor: persona continues but notes it
3. Graph-view orphan cluster should be flagged if it affects their interpretation.
4. Lock semantics (milestone lock vs req lock, "8 of 7 max" overflow) should be probed — what do they infer? Is it clear?
5. When a backend feature exists but UI doesn't surface it (e.g., edge creation), persona should treat it as NOT available — they don't have API-hacking habits on first run, and even if they do, note the friction.
