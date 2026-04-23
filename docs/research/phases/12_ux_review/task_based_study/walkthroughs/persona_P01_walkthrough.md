# P01 Alex — Task-based walkthrough (Phase 12.7)

> Product being built: LingoDeck (spaced-repetition flashcards with AI sentences)
> Persona ground truth: docs/research/phases/12_ux_review/interviews/persona_P01.md
> Stimulus: docs/research/phases/12_ux_review/task_based_study/stimulus_bundle.md

## T0 — Landing page decision

**Pre-expectation**: Before landing I assumed this was gonna be another PRD-generator thing my buddy recommended — "hey try this req tool." I figured Notion-but-for-reqs, maybe a graph gimmick, probably overbuilt for a solo guy like me.

**First 10 seconds — attention grabs**:
- The H1 "Lock the scope. Your AI honors it." — that's the hook, reads like it was written by someone who actually ships with Cursor
- Sub "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits."
- Big violet "Sign in with GitHub" button — no email fallback, which tells me this is dev-first
- Empty-feeling centered card layout, no screenshots, no gif
- No footer, no pricing link — slightly sus but I clicked through

**Decision**: sign up — the headline does the job. The hook-generation promise is literally the reason I'd consider switching from my Notion-doc-plus-inline-comments hack. 10 seconds, zero hesitation on the CTA but a small "is this real or vapor?" voice in my head.

**Sentiment (1-5)**: 4/5

**Friction events**:
- No demo gif or screenshot — minor — I'm clicking on faith, which is fine for me but most indie folks bounce
- No pricing visible anywhere — minor — I need to know if this is $5 or $50 before I invest reqs into it
- No footer / privacy / docs link — minor — looks unfinished, but for an indie tool I let it slide

**Delight events**:
- The headline copy itself — this is the first tool that talks to vibe-coders in our actual language, not PM-speak
- GitHub OAuth as the only sign-in — respect. No "please verify your email" friction

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: YES — "Sign in with GitHub" is the only action, can't miss it
- Q2 signifier clarity: YES — one button, one intent
- Q3 feedback: PARTIAL — post-click I'll get OAuth flow, but no hint of what's on the other side
- Q4 error recovery: NO — if OAuth fails there's no visible backup path, no docs link

---

## T1 — Sign in & land on projects

**Pre-expectation**: After OAuth I expect to land in a dashboard with either a "create first project" empty state or a list if they seeded anything. Given the tool pitch, I'd kinda want to be greeted with "what AI do you use? Claude Code / Cursor / both" but that's a stretch.

**First 10 seconds — attention grabs**:
- Top-left "megaProduct" violet wordmark — still a placeholder name, noted
- Top-right "+ New project" violet button and a UserMenu avatar
- Three seed project cards (per stimulus): only one meaningfully populated, the other two look like sample clutter
- H1 "Your Projects"
- No search, no filter, no sort — for three projects fine, but yeah

**Decision**: I'm going to skip the seed projects and create LingoDeck. Seed projects feel like someone else's data, not mine — indie brain says "give me my namespace."

**Sentiment (1-5)**: 3/5 — functional landing, no onboarding warmth, no nudge toward the scope-lock story the landing sold me on

**Friction events**:
- Three seed projects sitting there with no "these are examples, yours go above" framing — minor — I have to mentally filter
- No onboarding tour / no "welcome, here's how you lock scope" — major — the landing promise hasn't been introduced to me inside the app yet
- No project search — minor, irrelevant for 3 projects
- No team invite / no AI assist entry point yet — minor at this step, will matter later

**Delight events**:
- Clean card grid, hover-to-violet border feels nice — small touch
- The "+ New project" is where I'd expect, top-right

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: YES — create button is where indie SaaS convention puts it
- Q2 signifier clarity: YES — violet primary button screams click me
- Q3 feedback: PARTIAL — I see the list but no indicator "you're logged in as Alex" beyond the avatar
- Q4 error recovery: YES — I can always go back to /projects

---

## T2 — Create new project

**Pre-expectation**: Click "+ New project", get a modal or inline form with name + description. Maybe a template picker if they're ambitious. Fingers crossed for "describe your idea, AI drafts reqs" — that'd sell me instantly.

**First 10 seconds — attention grabs**:
- Inline form appears above the project list (not a modal — okay, I like that, less context-shift)
- "New Project" H2, name input (required), description textarea (2 rows), "Create" + "Cancel"
- No template picker, no AI draft, no import from Notion

**Decision**: Type `LingoDeck` in the name field, paste `Spaced-repetition flashcards with AI-generated example sentences. Import vocab, review daily, learn faster than Anki.` into description. Click Create. Land on /projects/:id which opens the list view.

**Sentiment (1-5)**: 3/5 — functional, fast, but zero magic. The landing promised AI-native and creation is as dumb as a Google Form.

**Friction events**:
- No template picker (e.g., "SaaS MVP / mobile app / research project") — major — I'd have paid for a LingoDeck-shaped starter
- No "paste my Notion PRD, we create reqs" import — major — this is my single biggest friction vs my current workflow, and it's missing
- No AI-assist on creation ("Describe your project, we draft requirements") — major — this is the obvious product wedge
- Description is only 2 rows, plain text — minor — for a short pitch it's fine

**Delight events**:
- Inline form instead of a modal — small, but I appreciate it; no focus-trap context-switch

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: YES — button is labeled exactly what I want
- Q2 signifier clarity: YES — form fields are self-evident
- Q3 feedback: YES — after submit the project appears in the list and I land inside it
- Q4 error recovery: YES — Cancel button right there, required-field validation assumed

---

## T3 — Add milestones

**Pre-expectation**: I've got three milestones for LingoDeck (v0.1 Core loop, v0.2 AI + mobile, v0.3 Monetization). I expect an "Add milestone" button in the milestone bar, a small inline form with name + goal + maybe target date.

**First 10 seconds — attention grabs**:
- Milestone bar is there — second row, horizontal-scroll area with an "All" filter chip and... that's it for my project. No existing milestones because it's new.
- No "Add milestone" button visible. At all. I check the kebab in the top-right, I check the "All" chip. Nothing.
- I try right-clicking on the empty milestone bar. Nothing.
- I check the "+ New project" pattern for inspiration — no parallel "+ Add milestone" exists.

**Decision**: Okay, I'm stuck. I cannot add a milestone from the UI. The stimulus says milestones are API-only. I could hit `POST /api/projects/:id/milestones` with curl if I knew the schema, but first-run me doesn't know that, and even if I did, this is a massive "are you kidding?" moment. I'll fall back to just using the "Unassigned" grouping and mentally tagging reqs, but that loses the whole milestone-lock workflow the tool is built around.

**Sentiment (1-5)**: 1/5 — hard fail. This is a blocker for the core mental model of the tool.

**Friction events**:
- No "Add milestone" button in UI — BLOCKER — cannot complete task via UI at all
- No inline "+" at end of milestone chip row — BLOCKER — standard web pattern absent
- No error / message / hint that milestones are API-only — BLOCKER — I'd think I'm missing something, poke every button for 2-3 minutes, then give up
- Kebab menu on empty milestone bar doesn't exist (only exists per-chip, and there are no chips) — BLOCKER
- Product uses milestones as first-class concept on the landing story, but the UI can't create them — BLOCKER — this is the kind of gap that makes me lose trust in the whole product

**Delight events**:
- None. This is a dead zone.

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: NO — no affordance exists to signal milestones can be created
- Q2 signifier clarity: NO — there is literally no control to find
- Q3 feedback: NO — no error, no hint, no empty state telling me how to create one
- Q4 error recovery: NO — without an API-docs link, I'm cooked

---

## T4 — Add first 4 requirements (quick-add bulk)

**Pre-expectation**: Alright, milestones are cursed, but the stimulus-bundle shows a bottom-of-list "Type title, press Enter" input. That's a pattern I know from Linear / Things / Todoist and I like it. I'll just dump the first 4 LingoDeck reqs in as titles.

**First 10 seconds — attention grabs**:
- Bottom-left of the RequirementList sidebar: input with placeholder "Type title, press Enter"
- 280px sidebar, empty state above says "No requirements yet"
- Detail pane on the right shows "No requirement selected"

**Decision**: I type the four reqs one by one, hitting Enter between each:
1. `User can sign up with Google OAuth`
2. `User can import vocab CSV (word, translation columns)`
3. `User can review a deck card-by-card`
4. `SR scheduler computes next-review-at based on SM-2 rating 0-5`

They appear in the list under "Unassigned" since I have no milestones. Each gets the grey draft dot. Input clears after each Enter, input disables briefly while pending — okay that feels responsive.

**Sentiment (1-5)**: 3/5 — the quick-add works, but because I can't create milestones, all my reqs are dumped into "Unassigned" which defeats the roadmap vibe. The input is good. The context around it is broken.

**Friction events**:
- Quick-add doesn't accept priority — minor — I can set it later but for 4 reqs that's 4 extra trips to the detail pane
- Quick-add doesn't accept milestone — major — even if I had milestones created, I can't assign here
- Everything lands in "Unassigned" — major — because T3 failed upstream, this whole flow feels off
- No keyboard shortcut to jump focus back to the quick-add input after clicking a req — minor
- No visible count update animation — minor — hard to tell the add actually succeeded without scanning the list

**Delight events**:
- Input disables during pending — small, but it's the kind of polish I notice
- Enter-to-add is exactly the pattern I wanted

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: YES — the placeholder text literally tells me what to do
- Q2 signifier clarity: YES — input + Enter is universal
- Q3 feedback: PARTIAL — new row appears, but no toast or number-count change to confirm
- Q4 error recovery: YES — I can click the req and edit if I typo'd

---

## T5 — Flesh out remaining requirements + set priority + milestone

**Pre-expectation**: Add R5-R11 with descriptions, priorities, milestones. I expect a clean detail pane: click req, see fields, type description, pick priority from dropdown, pick milestone from dropdown, move on.

**First 10 seconds — attention grabs**:
- Click R5 — detail pane opens on the right
- Editable title at top, Status dropdown (says Draft), Close button
- "Description" label + 8-row textarea
- Priority dropdown: Must / Should / Could / Won't
- Milestone dropdown: "— none —" only (because I have no milestones)
- Tags input (comma-separated)
- Dependencies section hidden (no edges yet)
- "Delete requirement" danger button at bottom

**Decision**: I fill in the description for R5 `GPT-4o-mini generates an example sentence per card on import`. Priority = Must. Milestone = ... wait, I have no milestones. Dammit, T3 still haunts me. I skip milestone, set priority, type description, click away — autosaves on blur apparently. No toast, but I trust it. Repeat for R6-R11.

For R5 description I want to write out acceptance criteria like "On card create, call OpenAI... Fallback to empty string on API failure." but there's no AC field — I dump it into the description textarea. Feels messy.

**Sentiment (1-5)**: 2/5 — the shape is right, the missing fields are brutal.

**Friction events**:
- No user-story template ("As a user / I want / So that") — major — I've been conditioned by every other tool to have this scaffold
- No Acceptance Criteria list — major — I want checkable AC, not a text blob
- No rich text (no lists, no code blocks) — major — for a req like R8 I want `` `checkout.session.completed` `` in code formatting
- No autosave indicator / "Saved" toast — major — I'm blurring on faith, and with issue-002 (status says Draft when it's actually something else) already on my radar, I don't trust state
- Milestone dropdown is useless because T3 failed — BLOCKER carry-over
- No AI-draft button on description ("Tell me what you mean, I'll write the AC") — major — this is exactly where the landing's AI story should show up
- No effort / story-point / target-date field — minor for me as solo, bigger if I had a team
- No business-impact or metric field — minor
- "Accepted" is hidden from the status dropdown and only reachable via lock flow — major — I read this and immediately felt confused; "wait, how do I accept a req then?"

**Delight events**:
- 8-row textarea is big enough to actually write in, not a 1-row stub
- Tags input is there, that's table-stakes done right
- Priority dropdown has Won't option, which I respect — most MoSCoW tools hide that

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: PARTIAL — I find fields but the Accepted-hidden thing throws me
- Q2 signifier clarity: PARTIAL — dropdowns are standard but "Accepted only via lock" isn't signaled
- Q3 feedback: NO — no save indicator at all; I literally blur and hope
- Q4 error recovery: PARTIAL — Delete button has a ConfirmDialog apparently, but accidental field changes have no undo

---

## T6 — Change status on 2 requirements

**Pre-expectation**: Mark R1 Accepted, R3 Accepted, R5 In Review. I expect a status pill or dropdown in the detail pane, click, pick, done.

**First 10 seconds — attention grabs**:
- Status dropdown in ReqHeader: options are Draft / Active / In Progress / In Review / Rejected / Archived
- "Accepted" is NOT in the dropdown — the stimulus says it's hidden, reached only via Lock action
- No separate visible Lock button for the req unless status is review/accepted/rejected per the ReqLockPanel rules

**Decision**: Okay so to mark R1 Accepted I have to:
1. Change status to In Review first (because Lock requires review/accepted/rejected)
2. Then somehow find the Lock button
3. Click Lock, which transitions to Accepted

That's... a three-step flow for what should be one click. I do this for R1. For R3, same dance. For R5 I just set status to In Review and stop there.

Status dot colors update (I think — no explicit toast), list view seems to reflect immediately. But I'm staring at R1 wondering if "locked" means "accepted" means "frozen" or "WIP-capped." The "8 of 7 max" overflow from the seed project burns in my head — will my milestone explode?

Also: the persona-transcript issue-002 — status dropdown says "Draft" for a req that the list shows as Accepted. If I hit that, I'm gonna panic and re-save, potentially overwriting state. Trust hit.

**Sentiment (1-5)**: 2/5 — the semantics are genuinely confusing for a first-run user.

**Friction events**:
- "Accepted" hidden from the dropdown — BLOCKER for my naive mental model — I have to learn the lock dance to accept
- Status → Lock → Accepted is a multi-step flow with no tutorial — major
- No tooltip explaining "Locked = in-scope, committed" — major
- No state-change confirmation for destructive statuses (Rejected, Archived) — major
- issue-002 (status shows Draft when actually Accepted) — major — trust killer, makes me afraid to touch
- No undo for status changes — minor — but in combination with the trust issue, scary

**Delight events**:
- List view status dots update live — good
- 7 statuses is comprehensive (matches the project's dogfood seed MEMORY.md note about the 7-status enum being finalized)
- Rejected is retained as a status, not a delete — I actually like that, it preserves decisions

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: NO — "how do I make this accepted" has a non-obvious answer
- Q2 signifier clarity: NO — Accepted's absence from the dropdown is a mystery
- Q3 feedback: PARTIAL — list updates but no "status changed" toast
- Q4 error recovery: NO — no undo, no version history surfaced

---

## T7 — Switch to graph view; interpret connectivity

**Pre-expectation**: Click the view toggle, see a force-directed graph of my 11 reqs. I expect to see clusters by milestone, see my dependencies as edges, identify blocked stuff visually. If the landing's hero was scope-lock, this is the killer view.

**First 10 seconds — attention grabs**:
- ViewToggle pill in top-right, List/Graph — I click Graph
- Cytoscape canvas fills the center, 400px RequirementDetail panel on the right
- My 11 reqs appear as dots — but I don't have any edges yet (T8 hasn't happened) so they're all orphans
- Because zero edges, every node is disconnected — they cluster at the bottom as a horizontal strip per the stimulus-known issue-003
- Node sizes are tiny (16px + 6×0 = 16-20px floor), labels in small slate-200 text underneath
- No legend for status colors

**Decision**: I squint at the horizontal row of 11 dots and... there's nothing to interpret. It's a debug output. Without edges (which I can't yet create because T8 is ahead of me, and spoiler it's gonna be hard), the graph view gives me literally nothing beyond what the list view gives me. The orphan row looks broken, not "empty state awaiting your input."

I try to drag a node to another node to make an edge — nothing happens, cytoscape default just moves the node around. I try right-click — no context menu. I try shift-click — nothing. There's no "add edge" affordance anywhere.

**Sentiment (1-5)**: 2/5 — same feeling I had in Phase 12.3. The graph as shipped is a 30-second overview, not a daily driver. With zero edges and orphan nodes it's worse than the list.

**Friction events**:
- No legend for node colors — major — I can't decode status from color without hovering 7 times
- No legend for edge colors — n/a here (no edges yet) but major when T8 happens
- No layout switcher (hierarchical would be way better per Phase 12.3 Q20) — major
- No filter ("show only in-progress") — major
- No orphan cluster treatment — major — debug row on a clean project looks like a bug
- No "jump to node" search — minor now, major at 50+ reqs
- No drag-to-connect — BLOCKER carry-over for T8
- No zoom/pan controls visible — minor — mouse-wheel works but no reset-view

**Delight events**:
- ViewToggle is a pill, obvious and clean
- Right-side detail pane works in graph mode too — consistent with list mode, good

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: PARTIAL — I found graph, but "what to do in it" is unclear
- Q2 signifier clarity: NO — nothing tells me how to interact
- Q3 feedback: PARTIAL — clicking a node does select it and populate the detail pane, that's something
- Q4 error recovery: YES — ViewToggle back to List works fine

**Key H1 signal**: would I prefer graph as primary? No — same as Phase 12.3. Graph-first H1 is weak for me. Maybe with a hierarchical layout and an orphan filter it'd move, but right now list is home.

---

## T8 — Create 3-5 dependencies (edges)

**Pre-expectation**: I have 5 dependencies mapped out (R3→R2, R4→R3, R5→R2, R6→R3, R9→R8). I want to create them in the graph view by drag-connect, or failing that, in the detail pane with a "+ Add dependency" button.

**First 10 seconds — attention grabs**:
- Graph view: dragging a node just moves it. No drag-to-connect.
- Detail pane ReqDependencies section: "Dependencies" label, but if no edges exist the section is HIDDEN entirely per the stimulus
- No "+ Add dependency" button. Anywhere.
- No edge-type picker. No form field.
- The stimulus explicitly says "Creating dependencies is only possible via API (`POST /projects/:id/edges`) — there is no web UI to create edges."

**Decision**: Okay this is T3 déjà vu. Edges are API-only. I literally cannot build the graph the product sold me on from within the product. I could curl the API, but:
(a) I don't know the schema without digging into docs that don't exist in the app
(b) I'm supposed to be evaluating the UX, not the REST API
(c) If edges are this hard to create, I'm never going to maintain them as my req list grows

I give up on the task. My graph stays edge-less.

**Sentiment (1-5)**: 1/5 — hard blocker, and it's the second time in this walkthrough a landing-promised feature is API-only in practice.

**Friction events**:
- No drag-to-connect in graph view — BLOCKER
- No "+ Add dependency" button in detail pane — BLOCKER
- ReqDependencies section hidden when empty (no "create first edge" empty state) — BLOCKER — zero discoverability
- No edge-type picker anywhere — BLOCKER
- No tooltip or hint that edges are API-only — BLOCKER — silent failure is worse than no feature
- The whole scope-lock-via-dependencies story falls apart without this — BLOCKER — undermines the core product pitch

**Delight events**:
- None. This is the second dead zone after T3.

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: NO — no control exists to find
- Q2 signifier clarity: NO — same as T3
- Q3 feedback: NO — no empty state, no prompt
- Q4 error recovery: NO — without API-docs link I'm cooked

---

## T9 — Find blocked requirements

**Pre-expectation**: I want to see which reqs are blocked by upstream unfinished ones. In my LingoDeck case, R3 depends on R2, R4 depends on R3, etc — so if R2 is not Accepted yet, R3 and R4 are "blocked." I want a filter "show blocked" or a visual cue in the graph.

**First 10 seconds — attention grabs**:
- List view: no filter for "blocked" — I scan status dots and lock icons manually
- Graph view: no edges because T8 failed, so there's literally nothing to trace
- Even if I had edges, per the stimulus there's no visual distinction "this edge points into an unfinished upstream"
- No filter bar, no "isolate blocked path" button

**Decision**: I can't complete this task. Two reasons: (a) I don't have edges because T8 was blocked; (b) even if I did, neither view supports "filter to blocked" natively. I'd have to eyeball edge origins, which is exactly the pain I'm trying to avoid.

**Sentiment (1-5)**: 1/5 — this task is the concrete unlock for graph-first being valuable, and the tool just doesn't do it.

**Friction events**:
- No "show blocked" filter in either view — major — this is THE high-signal filter for dep-graphs
- No red-pulse / badge on blocked reqs — major — visual language exists, tool doesn't use it
- No "path from X" or "impact of X" view — minor now, major at scale
- Graph has no edges to trace thanks to T8 — BLOCKER carry-over
- List view has lock icons that I initially confuse for "blocked" (they mean "frozen") — minor — it's a semantic collision

**Delight events**:
- None. Full carry-over from T8 failure.

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: NO — no surface even suggests this query is possible
- Q2 signifier clarity: NO — no filter UI
- Q3 feedback: NO — nothing to show
- Q4 error recovery: n/a — I can't even start

---

## T10 — Share project via guest link

**Pre-expectation**: I want to send a link to a hypothetical co-founder / friend so they see the LingoDeck scope without signing up. I expect a "Share" button → generates a URL → stakeholder view is clean.

**First 10 seconds — attention grabs**:
- Top-right kebab (⋯) menu → "Share…" opens a drawer
- SharePanel: "View scope for new link" dropdown with two options — "Locked only" or "All with status (except archived)"
- Primary button "Create guest link"
- Link list below (empty at first), each with Copy / Revoke buttons on create
- No email send, no per-user auth, no expiration

**Decision**: I click "Create guest link" with scope "All with status" (because nothing is Locked yet and "Locked only" would be empty). Link generated. Copy it. Open the `/shared/:slug` view:
- Clean top header with "SHARED PROJECT" mini-label and "LingoDeck"
- Progress bar "0 of 11 accepted" (or whatever the count is after my T6 attempts) — 0% or low %
- Reqs grouped by milestone — except everything is in "No milestone" because T3 failed
- Status dots + priority badges + title — readable for non-devs

**Sentiment (1-5)**: 3/5 — the stakeholder view is genuinely clean. But upstream failures (no milestones, no edges, scattered statuses) mean the shared view is showing a sad, ungrouped list.

**Friction events**:
- Shared view has no comment / approve button — major — as I said in Phase 12.3 Q6, "solves the 'show them a digest' problem, creates the 'now they email me back' problem"
- No "last updated" timestamp on reqs — minor — for a one-shot share okay, but weekly share it matters
- No email-invite option, just raw URL — minor — I copy-paste to Slack anyway
- No expiration date — minor — concerning for privacy
- "Locked only" scope is useless when nothing is locked — minor workflow quirk
- "No milestone" dumping ground thanks to T3 — major carry-over — my stakeholder sees an ungrouped blob, not a roadmap

**Delight events**:
- Shared view is genuinely clean and non-jargony — I said this in Phase 12.3 and it still holds
- Two scope options in the share dropdown is a thoughtful touch — "locked only" for formal, "all" for wip
- Guest link is public, no auth required for stakeholder — friction-removal for non-devs

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: PARTIAL — kebab (⋯) isn't as obvious as a "Share" button in the top bar would be
- Q2 signifier clarity: YES — once drawer open, controls are labeled
- Q3 feedback: YES — link appears in list, copy button works
- Q4 error recovery: YES — Revoke with confirm dialog is reassuring

**Compare to current workflow**: My Notion page share link does about 70% of what this does, plus comments, plus my stakeholders already know Notion. So this is a wash-to-slight-upgrade for me personally. For someone without a Notion habit it's a clear win.

---

## T11 — Assign / comment on a requirement

**Pre-expectation**: I'm solo so this task is mostly about noting absence. I'd still expect an Assignee field and a Comment thread for when I bring in a contractor or a design buddy to review R6.

**First 10 seconds — attention grabs**:
- Detail pane ReqMeta has: Priority, Milestone, Tags
- No Assignee field
- No Owner / Reviewer field
- No comment thread section
- No activity feed
- No @-mention

**Decision**: I'm solo, so the assignee absence is not a day-1 blocker. But the comment thread absence means if I want a second brain (hey Cursor buddy, review R5's prompt) I can't leave a note on the req itself. I'd have to DM on Discord or paste into Notion. Back to the old workflow.

I note the absence and move on.

**Sentiment (1-5)**: 3/5 — solo gets me through this, but the "this tool is single-player" vibe confirms what I said in Phase 12.3 Q13. Zero impact on my WTP right now, but if I hire a contractor in month 3 I'm churning.

**Friction events**:
- No assignee field — minor for solo me, major for anyone on a team (→ bad for NPS recommendation surface)
- No comment thread — major — even solo I want to leave breadcrumbs for future-me
- No activity / audit log — minor — I don't need it yet, but trust-builder missing
- No @-mention / notification — minor

**Delight events**:
- None — this task is pure absence.

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: NO — no field exists
- Q2 signifier clarity: NO — no control
- Q3 feedback: NO — nothing
- Q4 error recovery: YES — nothing to recover from, no destructive path

---

## T12 — Export / CLI / external integration

**Pre-expectation**: The landing promised ".cursorrules export" and hook generation. This is the task where my entire reason-to-use hinges. If export to .cursorrules works and drops a usable file in my repo, I'm way more bullish.

**First 10 seconds — attention grabs**:
- Top-right kebab (⋯) → "Export…" opens the same drawer (different tab)
- ExportPanel: "Format" radio group with 4 options:
  1. CLAUDE.md — "For Claude Code projects"
  2. .cursorrules — "For Cursor IDE"
  3. AGENTS.md — "Generic agent guidance"
  4. hook config (JSON) — "Claude Code / Cursor hooks"
- Preview pane with rendered text, mono font, dark bg
- Copy / Download buttons

**Decision**: I pick `.cursorrules` — see a preview. Based on my scattered LingoDeck reqs (no milestones, no edges, mostly Draft status, a couple Accepted via my T6 attempts), the export is going to be thin. But it exists! I click Copy → paste into a fresh `.cursorrules` in my Cursor project. Then I try the hook config (JSON) export → `hooks.json` downloads. Does it actually block AI drift in Cursor? Can't tell from this walkthrough, but the file is real and I trust it enough to try.

BUT: no CLI. No MCP server. No "connect via Claude Code extension." The export is one-shot — I have to re-export every time reqs change. That's a sync problem. I'd want a CLI `megaproduct pull .cursorrules` in my Git hooks or a megaproduct-mcp so Claude Code reads my reqs live.

**Sentiment (1-5)**: 4/5 — because the core export works and lands in my tooling. But the lack of CLI/MCP is exactly the missing piece that would move me from "paying $15/mo" to "evangelizing to my Discord."

**Friction events**:
- No CLI — major — every export is manual, drift risk is high
- No MCP server — major — Claude Code can't read my reqs natively; I'm back to copy-paste
- No scheduled/automatic sync — major — same root cause
- No Linear / Jira / Notion push — minor for me (I don't use them), noted absence
- No API key / webhook visible — major — closes the door on any self-service automation
- Export is one-shot, not live — major — but honestly the biggest deal

**Delight events**:
- `.cursorrules` is literally listed as a supported export format — this is the single biggest landing-promise-delivered moment in the whole walkthrough. Big deal for me.
- Four format options (CLAUDE.md, .cursorrules, AGENTS.md, hook JSON) covers the whole AI-coding tool surface area
- Preview before copy — good UX, I can see what I'm getting
- Hook config as a downloadable file — if this thing works, it's the tool's killer feature

**Internal cognitive walkthrough (Q1-Q4)**:
- Q1 goal discoverability: PARTIAL — kebab Export is the same pattern as Share, so once I know one I know both
- Q2 signifier clarity: YES — radio options are labeled precisely for vibe-coders
- Q3 feedback: YES — preview pane shows what I'm about to get
- Q4 error recovery: YES — Copy / Download are non-destructive, I can try all four

---

## Post-session

### PS1. Task experience (1-5)
- Ease of use: **2/5** — quick-add and export work; everything involving milestones, edges, or scope-lock mechanics was friction-heavy
- Speed: **3/5** — when a flow works, it's fast; when it doesn't (T3, T8), I lose 3-5 minutes poking for a button that doesn't exist
- Confidence: **2/5** — issue-002 (status drift) and no save indicators mean I don't trust my state
- Trust: **2/5** — the landing promise of scope-lock-via-hooks is real (T12 delivered), but the tool's core dependency graph I can't even build via UI

### PS2. Would you use this tomorrow?
**Maybe.** I'd use the export for my one active Cursor project as a one-shot rules generator, yes. But I wouldn't move my req-tracking off Notion + inline code comments until milestone creation, edge creation, and a CLI/MCP path exist. Right now it's a promising export tool wearing a req-manager costume.

### PS3. Top 3 persisting frictions
1. **No UI to create milestones (T3) or dependencies (T8)** — the tool's two first-class concepts (milestones, edges) are both API-only. This is a fundamental mismatch between landing promise and delivery. Slowed me from productive to blocked within 10 minutes.
2. **No AI surface inside the app** — landing sold "AI honors your scope" and I see exactly one AI-adjacent thing (the export). No in-app draft assist, no paste-PRD-to-reqs, no scope-check chatbot. Carry-over from Phase 12.3 Q19 and confirmed worse after tasks.
3. **Status semantics and state trust** — Accepted hidden from dropdown, issue-002 drift, no save indicator, "8 of 7 max" math that doesn't compute. Makes every click feel like I'm gambling on state.

### PS4. Top 3 delights
1. **`.cursorrules` export actually works** (T12) — the single feature that validated the landing pitch for me. File downloads, lands in my repo, my agents see it.
2. **Shared guest view is genuinely clean** (T10) — non-jargony, progress bar, milestone grouping (when you have milestones). My non-dev friend could read this.
3. **Landing copy** (T0) — "Lock the scope. Your AI honors it." is the first headline in this space that talks to vibe-coders like me. Still true after an hour of tasks.

### PS5. Revised Sean Ellis
- **(b) Somewhat disappointed** — unchanged from Phase 12.3
- Delta vs Phase 12.3: **same**
- Rationale: T3 and T8 blockers pulled me toward (c) Not disappointed, but T12 export working pulled me back. They roughly cancel. My Phase 12.3 answer ("could limp along with Notion + inline code comments for another quarter") is still accurate — confirmed by actually trying the tasks.

### PS6. Revised NPS (0-10)
**5** — down from 6 in Phase 12.3. T3 and T8 being API-only is a concrete "don't recommend to a solo builder on day 1" signal I didn't have in Phase 12.3. T12 rescued it from dropping to 4, but the core workflow gaps are now known-to-me instead of hypothetical.

### PS7. Revised WTP
- Free tier required? **Yes** — 1 project, export limited to one format per month, enough to evaluate. No free tier = bounce.
- Paid tier acceptable: **$10/mo** (down from $15 in Phase 12.3) — until milestones and edges ship in UI, I can't justify $15. At $10 I'll try it for a month on LingoDeck.
- Ceiling before churn: **$25/mo** (down from $30) — same reason. Feature gaps tightened my wallet.

### PS8. Top 3 fixes ranked by Sean Ellis lift
1. **Ship "Add milestone" and "Add dependency" in the UI** — est. lift: +30% Sean Ellis "Very disappointed." This is the single biggest gap; it literally unlocks the advertised product. Moves me from (b) Somewhat → likely (a) Very disappointed.
2. **Ship a CLI or MCP server for live sync** — est. lift: +15% Sean Ellis "Very disappointed." One-shot export is 40% of the value; live sync is 100%. With MCP my Cursor sees reqs without me copy-pasting.
3. **Fix status semantics: show Accepted in dropdown, kill issue-002 drift, add "Saved" toasts** — est. lift: +10% Sean Ellis "Very disappointed." Pure trust-building; small surface fix with outsized confidence gain.

### PS9. Open mic (60 seconds to product team)
Look — the landing pitch is THE best in the market, I mean it. "Lock the scope, your AI honors it" is where I live. The export actually delivering .cursorrules is legit. But you've built a req-tracker that can't let me add milestones or edges from the UI, and those are literally the two primary nouns in the product. That mismatch is the whole story. Ship those two creation flows plus a CLI or MCP for live sync and I'm a paying evangelist. Stay here and OpenSpec will eat you in my Discord within a quarter — they're free, repo-native, and YC-funded. You have the pitch, you have the export pipeline; bridge the middle before someone else does.

---

## Quant summary table

| Task | Success | Time bucket | Sentiment | Friction count | Severity max |
|---|---|---|---|---|---|
| T0 | complete | low | 4/5 | 3 | minor |
| T1 | complete | low | 3/5 | 4 | major |
| T2 | complete | low | 3/5 | 4 | major |
| T3 | fail | high | 1/5 | 5 | blocker |
| T4 | partial | low | 3/5 | 5 | major |
| T5 | partial | med | 2/5 | 9 | blocker (carry) |
| T6 | partial | med | 2/5 | 6 | blocker |
| T7 | partial | med | 2/5 | 8 | major |
| T8 | fail | high | 1/5 | 6 | blocker |
| T9 | fail | med | 1/5 | 5 | blocker (carry) |
| T10 | complete | low | 3/5 | 5 | major |
| T11 | partial | low | 3/5 | 4 | major |
| T12 | complete | low | 4/5 | 6 | major |

**Completion rate**: 5/12 fully complete (T0, T1, T2, T10, T12) + 5 partial (T4, T5, T6, T7, T11) + 3 fail (T3, T8, T9) = **41.7% full, 83.3% at-least-partial**
**Total friction events**: 70 (8 blockers distinct across T3/T5/T6/T8/T9 plus carry-overs, 26 majors, 36 minors — rough counts from per-task lists)
**Total delight events**: 14 (heavy concentration at T0, T10, T12)
