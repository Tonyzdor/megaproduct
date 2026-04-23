# Universal Task Protocol (Phase 12.7)

> **12 tasks, same script for every persona.** Each persona receives their own pre-invented product in `products/persona_PNN_product.md` — that's the ONLY variable between walkthroughs. Everything else is held constant.

---

## Stimulus the persona has access to

1. **Screens** (from `docs/research/phases/12_ux_review/stimulus/as-is/*.png`):
   - `landing.png` (if captured) — headline, subline, CTA
   - `projects.png` — list of 3 seed projects
   - `project_detail_list.png` — MVP project, list view, milestone bar, status pills
   - `project_detail_graph.png` — same project, graph view, force-directed, orphan row
   - `requirement_detail.png` — expanded requirement, priority/milestone/status fields
   - `milestone_lock_kebab.png` — kebab menu on locked milestone chip
   - `shared_project.png` — guest-link readonly view
2. **UX notes** (`docs/research/phases/12_ux_review/stimulus/_notes.md`) — 3 known issues.
3. **`stimulus_bundle.md`** — authoritative textual description of EVERY screen, route, and UI element for the subagent to reference when "looking at" the interface.

---

## Task 0 — Landing page decision

**Given**: Persona lands on homepage after someone recommended this tool.

**Do**:
1. Read the headline, sub-headline, and CTAs.
2. Decide within 10 seconds: sign up, leave, or look for more info.

**Report**:
- Pre-expectation: "Before landing I assumed this tool would ___"
- First 10 seconds — which elements pulled attention?
- Decision + rationale
- 1-5 sentiment on landing
- Friction events (list specific UI elements)
- Delight events (list specific elements)

---

## Task 1 — Sign in & land on projects

**Given**: Persona clicks "Sign in with GitHub" (they do have a GitHub account in profile).

**Do**:
1. Imagine the OAuth redirect; assume it succeeds.
2. Land on /projects page.
3. Describe what they see. Count items. Note absence of any element they'd expect.

**Report**:
- Pre-expectation for post-login state
- Observed project list (based on stimulus: 3 seed projects visible)
- Missing elements (from this persona's mental model)
- Success verdict
- 1-5 sentiment, friction, delight

**Decision branch**: if persona imagines their OWN project is missing, they must **create it** (→ Task 2). If persona imagines existing projects suffice, they pick one and SKIP creation but still must add their requirements into that picked project (adapted Task 2).

---

## Task 2 — Create new project

**Given**: Persona wants to create a project for `<their invented product>` (from `products/persona_PNN_product.md`).

**Do**:
1. Click "Create project" or similar CTA (verify presence).
2. Enter project name (from invented product).
3. Enter project description (1-2 sentence pitch from invented product).
4. Submit.
5. Navigate into newly-created project.

**Report**:
- Where is the "Create" button? Is it obvious or hunted-for?
- Is there a description field? If no, how does persona feel about it?
- Any preview / template / AI-assist during creation? Expected?
- Success verdict + time bucket
- 1-5 sentiment, friction, delight

---

## Task 3 — Add milestones

**Given**: Invented product has 2-3 milestones (from `products/persona_PNN_product.md` §Milestones).

**Do**:
1. Locate milestone bar.
2. Add milestone 1 (name + goal).
3. Add milestone 2.
4. Add milestone 3 (if plan has 3).

**Report**:
- Is there an obvious "Add milestone" button / inline-add?
- What fields does the milestone form have?
- Can you set a target date? A description? Order?
- What happens if you create a milestone without a date? Does the tool care?
- Friction events (any UI not discoverable)
- Delight events
- Success + time bucket

---

## Task 4 — Add first 4 requirements (quick-add bulk)

**Given**: First 4 requirements from invented product backlog.

**Do**:
1. Find the "Type title, press Enter" input at the bottom of the list (confirmed in stimulus).
2. Add requirements one by one: type title, press Enter.
3. Each appears in the list — observe which milestone / status they inherit.

**Report**:
- Does quick-add allow priority/milestone assignment? Or just title?
- How many clicks to add 4 reqs with priority + milestone set?
- When do newly-added reqs "settle" (any optimistic update lag visible)?
- Does the input feel natural or is it hidden?
- Success + time bucket
- 1-5 sentiment, friction, delight

---

## Task 5 — Flesh out remaining requirements + set priority + milestone

**Given**: Remaining 4-8 requirements from invented product backlog.

**Do**:
1. For each remaining req: click, open detail pane.
2. Set priority (must/should/could/won't).
3. Set milestone assignment.
4. Optionally add description / body text.
5. Save (verify no explicit save button).

**Report**:
- Detail pane layout — what fields, what's missing?
- Is there an "Acceptance criteria" field? User story template?
- Can you write rich text, or plain?
- Autosave behavior — visible confirmation?
- Does absent field block the persona's workflow?
- Friction events (specific elements)
- Delight events
- Success + time bucket

---

## Task 6 — Change status on 2 requirements

**Given**: Persona wants to mark 2 requirements as "Accepted" and 1 as "In Review".

**Do**:
1. Open first requirement detail.
2. Click status chip / dropdown. Observe options.
3. Change status.
4. Verify change persisted (reload mental model).
5. Repeat for second + third requirement.

**Report**:
- What are the 7 statuses? Are they self-explanatory?
- Which status did persona pick first and why?
- Any confirmation dialog on destructive status change (e.g., "Rejected")?
- Does the list view update in real time?
- Friction events (status semantics!)
- Delight events
- Success + time bucket

---

## Task 7 — Switch to graph view; interpret connectivity

**Given**: Same project; persona switches from list → graph.

**Do**:
1. Click the view toggle (find it).
2. Describe what appears.
3. Identify: which nodes are which requirements? Which edges? Which clusters?
4. Zoom / pan / drag — what's possible?
5. Find a specific requirement by node.

**Report**:
- Is the toggle obvious?
- First visual impression (force-directed impressions, orphan row)
- What's understandable without a legend?
- What's confusing?
- Can persona identify THEIR just-added requirements in the graph?
- How much time to visually locate a specific node?
- Friction events
- Delight events
- Success + time bucket
- **Key H1 signal**: would persona prefer this view as primary (vs list)? Why?

---

## Task 8 — Create 3-5 dependencies (edges)

**Given**: 3-5 dependencies in invented product plan (e.g., "Req-A depends on Req-B").

**Do**:
1. Determine how to add a dependency. Is it:
   - Drag-connect in graph view?
   - Form field in list view detail pane?
   - Something else?
2. Create first dependency.
3. Repeat for 2-4 more.
4. Verify edges appear correctly in both views.

**Report**:
- Discoverability of dependency creation
- How many clicks per edge?
- Edge types — does the tool support different edge types (blocks / relates / depends)?
- Can you delete / re-route an edge?
- Real-time update in graph view?
- Friction events
- Delight events
- Success + time bucket (if blocker: describe blocker)

---

## Task 9 — Find blocked requirements

**Given**: "Which of my requirements are blocked by an upstream unfinished one?"

**Do**:
1. Attempt via list view — look for filter / indicator.
2. Attempt via graph view — look for visual cue.
3. Identify all blocked requirements (from invented product where this is known).

**Report**:
- Did list view solve it? (expected: no, per Phase 12.3 convergent finding)
- Did graph view solve it? (expected: partially, needs visual cue)
- What would persona want added to make this easy?
- Friction events
- Delight events
- Success + time bucket

---

## Task 10 — Share project via guest link

**Given**: Persona wants to share the project with a stakeholder (CEO / co-founder / client).

**Do**:
1. Locate share / guest-link feature.
2. Generate link.
3. Open stakeholder view (shared_project stimulus).
4. Imagine stakeholder reaction.

**Report**:
- How obvious is the share feature?
- What does the stakeholder view show / hide?
- Can the stakeholder comment / reply?
- Is there a "read receipts" or "last viewed" signal?
- Would this actually solve the persona's share pain?
- Friction events
- Delight events
- Success + time bucket
- **Key**: compare to persona's current share workflow (Notion link / Slack msg / PRD doc).

---

## Task 11 — Assign / comment on a requirement

**Given**: Persona wants to assign a requirement to a teammate (if they have one) and leave a comment.

**Do**:
1. Open requirement detail.
2. Look for assignee field.
3. Look for comment thread.

**Report**:
- Assignee field present? If NO, what's persona's reaction?
- Comment thread present? If NO, how does persona work around?
- Impact on their actual workflow
- Friction events (expected: strong — these are Sprint B features not yet shipped)
- Delight events (unlikely at this task)
- Success verdict (expected: fail — gracefully note absence)
- Does absence of this feature change persona's WTP or Sean Ellis? By how much?

---

## Task 12 — Export / CLI / external integration

**Given**: Persona wants to use this tool from their own context:
- Vibe-coder: generate `.cursorrules` or `CLAUDE.md` from requirements
- PM: push requirements to Linear / Jira
- Founder: export a PDF / Markdown for investor update
- Mobile dev: use CLI to check requirements while offline

**Do**:
1. Locate export / integration feature.
2. Attempt to use it for their specific goal.

**Report**:
- Is there any export button?
- Integration menu?
- CLI mentioned anywhere?
- MCP mentioned in landing or docs?
- Friction events (expected: strong — CLI/MCP is Sprint B.1)
- Delight events
- Success verdict
- Does absence of this feature change persona's WTP or Sean Ellis?

---

## Post-session questionnaire (after T12)

### PS1. Overall task experience

Rate 1-5 for:
- Ease of use
- Speed to complete
- Confidence in the result
- Trust that the tool is ready for my workflow

### PS2. Would you use this tomorrow?

- Yes / No / Maybe
- Why (1-2 sentences)

### PS3. Top 3 persisting frictions

List 3 specific UI or flow issues that kept surfacing across tasks. Rank by how much they slowed / blocked you.

### PS4. Top 3 delights

List 3 things that surprised positively.

### PS5. Revised Sean Ellis

**How would you feel if you could no longer use this product?**
- (a) Very disappointed
- (b) Somewhat disappointed
- (c) Not disappointed
- (d) N/A — I no longer use it

If this moved from your Phase 12.3 answer: state specifically which task experience caused the shift.

### PS6. Revised NPS (0-10)

Same scale as Phase 12.3. Rationale in 1 sentence.

### PS7. Revised WTP

After task experience, what would you pay monthly?
- Free tier hard requirement? (yes/no)
- Paid tier acceptable for this: $___/mo
- Ceiling before you churn: $___/mo

### PS8. Top 3 fixes

Rank the 3 changes that would most move you from current Sean Ellis to "Very disappointed":
1. ___ (estimated Sean Ellis lift)
2. ___
3. ___

### PS9. Open mic

Anything else you'd tell the product team in 60 seconds?

---

## Cognitive walkthrough framework (mandatory per task)

For every task T0-T12, the subagent MUST record internally (not emit verbatim, but use to populate outputs):

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES / PARTIAL / NO + 1 sentence |
| Q2 — Will they find the right control? | YES / PARTIAL / NO + 1 sentence |
| Q3 — Will they know the action was correct? | YES / PARTIAL / NO + 1 sentence |
| Q4 — Will they recover if wrong? | YES / PARTIAL / NO + 1 sentence |

Each "NO" → friction event with severity:
- **Blocker**: persona cannot continue
- **Major**: persona continues but spends 2x expected time OR workarounds
- **Minor**: persona continues but notes annoyance
