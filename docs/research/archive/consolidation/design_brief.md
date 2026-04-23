# Design Brief for Pencil — megaProduct MVP

**For**: Pencil designer (via MCP tools). Expected output: ≥5 key screens as Pencil document.

## Visual identity

- **Tone**: Confident, developer-focused, modern-minimal. Linear-aesthetic + devtools feel.
- **Color palette**: 
  - Primary: Deep purple/indigo (trust, professional — devtools cue)
  - Accent: Green (success/locked) and amber (pending)
  - Red reserved for "scope breach" warnings
- **Typography**: Inter or similar geometric sans-serif; code/monospace для requirement IDs.
- **Imagery**: Diagram/flow illustrations; не photography.

## Screens — priority order for Pencil

### Screen 1: Landing (HERO)
- **Hero headline**: "Lock the scope. Your AI honors it."
- **Sub**: "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits."
- **Persona selector buttons** ниже hero: [Solo indie] [Freelancer] [Team lead (coming soon)]
- **Social proof** band: "Built for 89K r/vibecoding subscribers. Based on 42 verbatim complaints about scope drift."
- **Value props grid** (3 cards):
  1. 🔒 "Lock + enforce" — hard cap + hook-gen
  2. 🔄 "Context preservation" — MCP + multi-export
  3. 👁 "Scope transparency" — Guest Link for stakeholders
- **Demo CTA**: Large "Try demo (no signup)" button
- **Pricing teaser**: "Free forever. Pro from $15/mo."

### Screen 2: Demo project — list view (default UX)
- **Top bar**: Project title "Demo: Todo App", view toggle (**List**/Graph), milestone selector "v1 MVP (3/3 locked)"
- **Hard cap badge visible**: "3 of 3 max (can change)"
- **List of requirements**:
  - REQ-001 ✅ "User can add a todo" (status: accepted, locked)
  - REQ-002 ✅ "User can mark todo complete" (accepted, locked)
  - REQ-003 ✅ "User can delete todo" (accepted, locked)
  - (In backlog:) REQ-004 📋 "User can archive todo" (draft)
- **Each requirement card** shows: id, title, status icon, owner avatar, history "↻ N" icon
- **Hierarchical indent** where applicable (parent-of edges)
- **Right sidebar**: Selected requirement detail — AC, history, linked edges
- **Inline hint** (if applicable): "Your project is simple — keep list view. Toggle to graph when complexity grows."

### Screen 3: Demo project — graph view (toggle)
- **Same data, different rendering**: force-directed graph
- **Nodes**: requirement cards с title + status color
- **Edges**: typed connections (parent-of solid, depends-on dashed)
- **Edge filter panel** (corner): toggle visibility by type
- **Small controls**: zoom in/out, reset layout, filter by milestone
- **Complexity indicator**: "3 nodes, 2 edges, 0% non-tree" (small badge показывает why list may be better for this size)

### Screen 4: Force trade-off modal (hard cap reached)
- **Center modal overlay**, dimmed background
- **Title**: "3 of 3 max — remove one to add 'User can filter todos'"
- **Three current locked reqs shown** с radio-buttons "remove this one"
- **Explanation text**: "Your milestone has 3 requirements locked. To add another, choose which to move to backlog."
- **Actions**: [Cancel] [Confirm move + add new]
- **Subtle learning note**: "You can edit the cap in project settings."

### Screen 5: Hook-gen setup (post-lock)
- **Title**: "Enforcement activated"
- **Success checkmark**: "Your 3 requirements are now locked."
- **Integration setup card**:
  - Claude Code [Connect via MCP] → when clicked, OAuth flow starts
  - Cursor [Download rules file] → click downloads `.cursor/rules.toml`
  - Manual: "Or [download CLAUDE.md] for any AI tool"
- **Beta disclosure**: "Hook generation is in beta. Fallback manual export always available."
- **Teach moment**: "Your AI will now block commits that modify scope outside these 3 reqs. Use `#scope-override: reason` to bypass with justification."

### Screen 6: MCP integration setup
- **Title**: "Connect Claude Code"
- **Status indicator**: 🟡 "Not connected"
- **OAuth button**: "Authorize Claude Code"
- **Post-connection state**: 🟢 "Connected. Auto-syncs every session start."
- **MCP URL copy-button**: `https://megaproduct.app/mcp/...` for manual setup
- **Test connection**: "Run test query" button — shows recent sync activity

### Screen 7: Guest Link / Client Portal (Pro view)
- **Generate link panel**:
  - Slug auto-generated, editable
  - View scope: [● Locked-only] [○ All-with-status]
  - Expiry: [● Permanent] [○ 30 days] [○ Custom]
  - Brand (Pro+): [Upload logo] [Pick color] [✓ Hide megaProduct brand]
  - Current URL display + copy button
- **Preview** of what client will see (mobile frame)
- **Revoke button** prominently visible

### Screen 8: Guest Link — what client sees (mobile preview)
- Clean, mobile-optimized layout
- Freelancer's logo top-left (if Pro+)
- "Project Scope" header with project name
- List of locked reqs, simplified (title only, status badge)
- Last-updated timestamp
- (Pro+) "Request scope change" button for client

### Screen 9: Pricing page
- **Three tiers side-by-side cards**:
  - **Free**: $0 — 1 project, 30 reqs, list only
  - **Pro**: $15/mo — 5 projects, unlimited reqs, graph, MCP, Guest Link basic
  - **Pro+**: $35/mo — Pro + branded Guest Link, advanced integrations, client approval
- (grayed-out) Team $50/user/mo coming Q3 — email waitlist
- **Feature comparison** expandable table
- **FAQ section** (5 items: refunds, cancellation, data export, team scaling, compliance)

## Design system tokens (для Pencil variables)

- `primary-500`: #5B21B6 (deep indigo)
- `primary-100`: #EDE9FE
- `success-500`: #059669 (green)
- `warning-500`: #F59E0B (amber)
- `danger-500`: #DC2626 (red — scope breach only)
- `neutral-900`: #0F172A
- `neutral-100`: #F8FAFC
- `radius-md`: 8px
- `shadow-md`: elevated card shadow
- `font-sans`: Inter
- `font-mono`: JetBrains Mono (для req IDs)

## UI patterns

- **Status badges**: pill-shaped, icon + text
  - 🟢 accepted, 🟡 pending, 🔵 draft, 🔴 deprecated
- **Hard-cap badge**: visible top-right on milestone header ("3 of 3 max (can change)")
- **"Locked" lock-icon**: когда req cannot be edited (accepted status in locked milestone)
- **History icon**: "↻ N" where N = version count; click → modal timeline

## Instructions for Pencil designer

1. Start with Screen 1 (Landing) — sets tone for brand.
2. Use ↓ Style guide for consistency: get_guidelines("landing-page") + get_guidelines("web-app")
3. Create designs в 1920×1080 desktop frame, но include 375×812 mobile frame for Screen 8 (client portal).
4. Prioritize: Screens 1, 2, 3, 4, 5 must be done. Screens 6, 7, 9 если time permits.
5. Use design tokens above for consistency.
6. Each screen — separate page в Pencil file.
7. Include annotations for key interactions (button states, hover effects).

## Ready for Pencil tool execution

All specs above. Next step: Pencil MCP tools invocation.
