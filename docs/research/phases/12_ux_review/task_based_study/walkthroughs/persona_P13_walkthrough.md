# P13 Finn — Task-based walkthrough (Phase 12.7)

> Product: RateScope (API rate-limit observability dashboard)
> Persona ground truth: docs/research/phases/12_ux_review/interviews/persona_P13.md
> Invented product brief: docs/research/phases/12_ux_review/task_based_study/products/persona_P13_product.md
> UI ground truth: docs/research/phases/12_ux_review/task_based_study/stimulus_bundle.md
> Phase 12.3 scores to beat: Sean Ellis [b] Somewhat, NPS 7
> Randomization seed: 1 (Landing → Graph → List; ProjDetail B,C,A; GraphView B,A)

---

## T0 — Landing page decision

**Pre-expectation**: "Before landing I assumed this tool would be some kind of spec-as-code or PRD-to-ticket converter — someone on the DevTools Slack pinged me 'check this out, it makes Claude Code honor your scope.' I was half-expecting a marketing page in the shape of a Linear clone — product shots, video demo, pricing. Anthropic did that with Claude Projects, Linear did that for Agent tier. My bar is Linear's landing page."

**First 10 seconds — element scan**:
- H1 "Lock the scope. Your AI honors it." — pulls attention first, it's tooling-brain language and it hits the exact pain I wrote about in our last retro
- Sub-headline "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits." — this is speaking my dialect, I'm a Cursor user, this is a real problem
- Violet "Sign in with GitHub" CTA — fine, expected for dev-tools audience
- Then my eyes go looking for… a product screenshot, a sub-nav with "Pricing / How it works / Docs," a scroll-cue — and I find nothing. It's a single centered card on slate-950. That's it.

**Decision**: I'd click through. But I'm side-eyeing the sparseness. Same reaction I had in Phase 12.3 Q1 — it looks like week-two of a YC company. I want to know pricing before I sign up with my GitHub, and that's not here. There's no hero video, no "seen at" logos, no "built by ex-Linear/Stripe/whoever" social proof, no footer with privacy/terms. For a tool that wants my GitHub OAuth scope, that's a trust ask with zero trust-building.

**Sentiment (1-5)**: 3/5. The promise is sharp, the delivery is bare.

**Friction events**:
- [Minor] No pricing link anywhere in the landing. I want to know if this is $15/mo ChatPRD territory or $50/seat Jama territory before I OAuth.
- [Minor] No product screenshot or demo gif. I'm OAuth-signing blind.
- [Minor] No social proof / "trusted by" / customer logos. A tool promising to gate my AI commits needs to earn that trust — this landing doesn't try.
- [Minor] No footer with privacy/terms links. For a startup that needs GitHub OAuth, that's a compliance smell.
- [Minor] No alternate auth (no email, no Google). Fine for dev-tools demographic but narrows the funnel.

**Delight events**:
- [Delight] Headline "Lock the scope. Your AI honors it." — that's the rare landing H1 that tells me the job in seven words. Compare to Notion's "The everything app" or Linear's "Purpose-built for product development" — this is sharper.
- [Delight] Sub-headline names Claude Code + Cursor explicitly. That's the anti-generic move — they're not pretending to serve every AI coding workflow, they're picking a lane. I respect that.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — "Sign in with GitHub" is the only CTA, there's no choice paralysis.
- Q2 (find the right control?): YES — single button, centered, can't miss it.
- Q3 (know the action was correct?): PARTIAL — assuming OAuth redirects correctly, I'd trust it, but there's no "what happens next" microcopy.
- Q4 (recover if wrong?): PARTIAL — if I OAuth and it's not what I thought, I'd have to go revoke the app in GitHub settings. That's a cost.

---

## T1 — Sign in & land on projects

**Pre-expectation**: "After OAuth I expect a /projects page with a grid of project cards and a 'New project' button. Maybe an empty state with a sample project if I'm new. Linear shows you an onboarding wizard for team/workspace setup; Notion drops you into a template picker. This is a dev-tools product, so I expect the scrappier 'straight to the app' flow."

**First 10 seconds — element scan**:
- Top header: "megaProduct" wordmark (violet, extrabold) on left — wait, "megaProduct"? Name's a placeholder. Already flagged this in Phase 12.3 Q12. ScopeLock, Intent, Guardrail — anything but "megaProduct."
- Right: "+ New project" violet button + avatar with Logout dropdown. Clean.
- Main content: H1 "Your Projects" + grid of cards. I see 3 seed projects. Only one ("megaProduct MVP") looks meaningfully populated — 21 reqs, 3 milestones. The others are thin.
- No template selector, no import, no search, no sort controls.

**Decision**: RateScope is my project; none of the seeds are mine. Branch → Task 2 to create it.

**Sentiment (1-5)**: 3.5/5. It's functional. It's not welcoming.

**Friction events**:
- [Minor] No search/filter on /projects. At 3 projects fine; at 30 I'm hunting.
- [Minor] No "recent activity" digest. Linear shows me a cycle health summary on dashboard load. Here, zero signal about what's happening in the projects I already have.
- [Minor] No template ("SaaS MVP," "PRD," "Feature spec"). I'm building from scratch — fine, but ChatPRD has templates, Notion has templates, every PM tool has templates.
- [Minor] No import from Notion/Markdown/CSV. My existing RateScope brief is in a Notion doc; I'm going to retype everything.
- [Minor] No AI-drafting entry. "Describe your project, we draft requirements" would be a wedge move — ChatPRD does exactly this. Noted absence.
- [Minor] No team invitation flow visible. I'm a solo PM at a 12-person startup, but I have two engineers who'd want to view this. Where's "invite teammate"?

**Delight events**:
- [Delight] "+ New project" is primary-violet and top-right — I don't have to hunt. PM-tool convention respected.
- [Delight] Cards show "{N} reqs / {N} milestones" counters. Nice density signal without having to drill in.
- [Delight] Dashed empty-state card pattern for 0-state — I can tell this team thought about first-run. Though I don't hit it since there are seed projects.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — "Your Projects" + "+ New project" is unambiguous.
- Q2 (find the right control?): YES — top-right, violet primary, convention-matching.
- Q3 (know the action was correct?): YES — I can see my projects, I can see the new-project button.
- Q4 (recover if wrong?): PARTIAL — if I click "+ New project" exploratively and want out, is there a Cancel? I'd hope so.

---

## T2 — Create new project

**Pre-expectation**: "I'll click '+ New project,' get a modal with name + description fields, maybe a template picker, maybe a 'describe this project' AI box. Submit, land in the project with an empty milestone bar and an empty list. Linear takes me through a wizard; Notion drops a blank page; I'd bet this does the simplest thing."

**First 10 seconds**:
- Clicked "+ New project." Instead of a modal, an **inline form** slides open above the project grid. H2 "New Project," name input (required), description textarea (2 rows, optional), "Create" primary + "Cancel" ghost. That's actually a nice pattern — no context switch.
- Type name: `RateScope`.
- Type description: `Real-time rate-limit observability dashboard for small B2B SaaS teams. Plug in Cloudflare/Fastly/Stripe API keys, see which customers are burning your quotas.`
- Click Create.

**Decision**: Landed in the new project. Looks like List view by default. Empty state on the right: "No requirement selected." Left sidebar empty. MilestoneHeader shows just an "All" filter. OK — clean canvas. Now I need milestones.

**Sentiment (1-5)**: 4/5. The inline-form instead of modal was a mild delight. But the post-create state is empty-empty — no "next step: add your first milestone" nudge.

**Friction events**:
- [Minor] Description is just a plain textarea. No rich text, no markdown preview. My Notion muscle memory wants to paste formatted content. I'll live.
- [Minor] No template picker ("SaaS MVP / PRD / DevTools product / …"). I'm starting from bare floor.
- [Minor] No AI-assist drafting ("describe RateScope in 3 sentences, we'll scaffold 10 requirements"). The ChatPRD competition is right here and the tool doesn't surface a counter.
- [Minor] After Create, no onboarding toast, no "here's your next step" hint. I'm dumped into an empty project and have to figure out the right sequence.

**Delight events**:
- [Delight] Inline form > modal. Less jarring. Matches modern PM-tool convention (Linear's new-issue is inline).
- [Delight] Description is optional. Nothing more annoying than a PM tool demanding a 500-word charter to create anything.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES.
- Q2 (find the right control?): YES.
- Q3 (know the action was correct?): PARTIAL — I see my project land, but no confirmation toast; I'm inferring from the URL change and the empty state rendering.
- Q4 (recover if wrong?): YES — Cancel button is there. If I mis-named, I can go back to /projects and… hmm, can I rename a project from /projects? No archive button either. Edge case, not blocking.

**Time bucket**: < 30s.

---

## T3 — Add milestones

**Pre-expectation**: "I have 3 milestones: M1 v0.1 Prototype, M2 v0.5 Real integration + auth, M3 v1.0 Multi-provider + billing. I'll click the '+ Add milestone' button on the MilestoneHeader bar — standard PM-tool convention, Linear has it, Jira has it, Asana has it. Fill in name, maybe a target date, a description. Add 3 of them."

**First 10 seconds — element scan on the MilestoneHeader bar**:
- "All" button on the left — filter, shows all reqs.
- Then… nothing else. Empty bar. No chips (because I haven't added milestones). And no **"+ Add milestone"** button.
- I scan the kebab menu in the top-right — that's got "Export…" and "Share…" — no milestone creation.
- I look at the ProjectDetail kebab on individual milestone chips (I remember this from the stimulus) — but I don't have any chips yet, so nothing to kebab into.
- I scroll the MilestoneHeader — it's `overflow-x-auto` per the stimulus. Nothing hidden on the right.
- I try right-clicking the bar. Nothing.
- I try the "All" button. It's just a filter.

**Decision**: I'm stuck. There's no visible affordance to add a milestone. This is a **blocker** for my workflow — RateScope has 3 milestones and I can't create any of them in the UI. Per the stimulus bundle §Milestone object: "MilestoneHeader UI does NOT have an 'Add milestone' button. Milestones can ONLY be created via POST /api/projects/:id/milestones (API call). There is no web form for milestone creation." That's… a bug in the truest sense. Not a missing nice-to-have — a core PM primitive has no UI.

**Sentiment (1-5)**: 1.5/5. This is the friction point where I'd message a founder and say "hey, there's a whole verb missing."

**Friction events**:
- [BLOCKER] No "+ Add milestone" button anywhere in the UI. I cannot proceed with milestone creation through the interface. Per stimulus: "When a persona asks 'add milestone X,' they CANNOT do it in the UI — they are stuck." Confirmed. I'm stuck.
- [Workaround assumed] If I were motivated, I'd curl the API from my terminal. But that's week-three-engineer energy, not a PM's Saturday. A PM shouldn't need to `curl POST /api/projects/:id/milestones`.
- [Major] Even if the button existed, there's no sign of target-date, description, or ordering fields on milestones. For a product meant to be a handoff artifact, "target date" is not optional — engineering asks "when's M1 due?" on Monday morning.
- [Major] No "unassigned" concept clarity. The stimulus notes reqs without milestone land in an "Unassigned" group. Fine — but if I can't create milestones, everything I add later goes to Unassigned by default, and the whole milestone-grouping value prop dies.

**Delight events**:
- Honestly, none. This task is broken.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): NO — user intends to add a milestone; there's no affordance.
- Q2 (find the right control?): NO — it does not exist in the UI.
- Q3 (know the action was correct?): N/A — the action cannot be taken.
- Q4 (recover if wrong?): N/A — nothing to recover from.

**Success verdict**: FAIL — blocker. In a real handoff I'd either (a) hack the API as a workaround and note "this is absurd for a PM tool," or (b) put RateScope back into Notion until this ships.

**Time bucket**: ~45s hunting, then quit the task.

**Note to product team (in my head)**: This is the single biggest concrete blocker I've hit. More blocking than the "no Linear integration" or "no acceptance criteria." Because at least those I can work around with copy-paste. Missing milestone creation means the entire milestone-structure value prop — which is half of the product's differentiation — is unreachable.

**Pretending for the rest of the walkthrough that I seeded milestones via API** (because otherwise every downstream task fails). I'll assume M1, M2, M3 exist. Note this assumption is the kind of contamination that real users won't tolerate — they'd bounce right here.

---

## T4 — Add first 4 requirements (quick-add bulk)

**Pre-expectation**: "At the bottom of the list I'll find a 'Type title, press Enter' input — Phase 12.3 I already noted this. I'll rip off R1-R4 of the RateScope brief. Expected behavior: title in, req appears in list with default priority (probably 'Must' or 'Should'), default status ('Draft'), default milestone (maybe 'Unassigned' or whatever I last selected). No way to set priority or milestone at quick-add — that'd be a detail-pane thing."

**First 10 seconds**:
- Scroll the left 280px sidebar to the bottom. Yes — "Type title, press Enter" input. Placeholder is clear.
- Type: `User pastes Cloudflare API token on onboarding screen`. Enter. Appears in the list.
- Next: `Dashboard shows top-5 customers by request count last 24h`. Enter. Appears.
- Next: `Per-endpoint table shows rate-limit % consumed`. Enter.
- Next: `Chart updates every 60 seconds`. Enter.

Four reqs added. Each shows up with a grey status dot (draft), no padlock, title truncated if long. All grouped under "Unassigned" since no milestone was set.

**Decision**: This is the fastest part of the whole flow. Quick-add works. But — as expected — no priority, no milestone, no acceptance criteria at quick-add. Everything's in Draft, Unassigned, MUST default (I think — can't tell from quick-add alone). I'll have to go into each req's detail pane to flesh out. That's Task 5.

**Sentiment (1-5)**: 4/5. Bulk-entry speed is there.

**Friction events**:
- [Minor] No way to set priority/milestone at quick-add. If I'm batch-entering 12 reqs, I'm clicking into each of 12 detail panes afterward. Linear's quick-add is the same but it at least infers from context (current view's filter). Here there's no context to infer from.
- [Minor] No visible "saved" indicator / toast after each add. I infer from the list row appearing. Phase 12.3 I flagged this absence. Still missing.
- [Minor] No "undo" if I Enter too fast. If I typo "Dashboardd shows…" and press Enter, it's in the list. No undo toast. I'd have to click in, edit, save.
- [Minor] Tags field — can't set at quick-add. Sticky-state issue per Phase 12.3 will bite me in T5 (pre-filled "backend, api" from prior selection).

**Delight events**:
- [Delight] The bottom-of-sidebar quick-add is in the right place — muscle memory from Linear's cmd+K and from Todoist/Notion. Press Enter repeatedly, reqs stack up.
- [Delight] Input disables while pending — good optimistic-update hygiene.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — placeholder text is explicit.
- Q2 (find the right control?): YES — bottom of sidebar, convention-matching.
- Q3 (know the action was correct?): PARTIAL — the row appearing is the confirmation, but no explicit toast or undo.
- Q4 (recover if wrong?): PARTIAL — I can click the row, edit the title, but there's no undo-toast for the quick-add itself.

**Time bucket**: ~25s for 4 reqs. Fast.

**Count of clicks to add 4 reqs with priority+milestone set** (extrapolated for Task 5 comparison): 4 reqs × (1 click to select + 2 clicks to change priority dropdown + 2 clicks for milestone dropdown + return) = ~20 clicks. Linear's inline-edit on list gets this down to ~8 clicks. Friction compounding.

---

## T5 — Flesh out remaining requirements + set priority + milestone

**Pre-expectation**: "I have 8 more requirements (R5-R12 from my brief) to add and flesh out. Detail pane should have: title, description, priority, milestone, acceptance criteria, story points, tags, assignee, comments. I'll click in, fill each field, move on. Realistically — based on Phase 12.3 — I know assignee/story-points/acceptance-criteria don't exist. Let me see how bad it actually is when I try to do real work."

**First 10 seconds — detail pane layout on selecting a req**:
- Top: editable title input + Status dropdown (6 options: Draft / Active / In Progress / In Review / Rejected / Archived — note "Accepted" is hidden, reached only via Lock flow) + Close button
- Middle: "Description" label + 8-row plain textarea with placeholder "Describe the requirement…"
- Grid 2-col: Priority dropdown (Must/Should/Could/Won't) + Milestone dropdown (— none — + milestone list)
- Tags input (comma-separated, full width)
- Dependencies section (READ-ONLY, no "Add dependency" button — confirmed from stimulus, I'll hit this again in T8)
- Lock panel
- Red "Delete requirement" button at bottom

**What's missing that I need (from Phase 12.3 Q8 + RateScope brief)**:
- **Acceptance criteria field** — TABLE STAKES. My engineers won't accept a handoff without "Given/When/Then" or a bulleted criteria list. In Notion I'd write `## Acceptance Criteria` and use a checklist. Here? I'd have to cram it into the description textarea. That's a bookkeeping tax and it breaks parseable export.
- **Story points / effort estimate** — I need this for sprint planning. My engineers will Linear-ticket this and assign points, but my PRD-level estimate ("2 days? 2 weeks?") informs milestone scope.
- **Assignee** — absent. I'm prototyping with 2 engineers; "Nate owns R5, Jamie owns R8" is how handoff works.
- **User-story template** — no "As a [user] / I want / So that" scaffolding. I'd want this because RateScope R6 ("team accounts with 3 roles") begs for 3 user stories.
- **Business impact / metric field** — R10 (usage-based pricing) needs to tie to ARR target. Nowhere to capture that.
- **Linked Linear issue / PR** — absent. Whole point of handoff is bidirectional link.
- **Comment thread** — absent. Can't ask "hey Nate, should this also support Vercel?"
- **Rich text / markdown** — the description is plain text. Can't bold "MUST", can't link to RFC docs, can't embed a code snippet for the token-exchange flow.
- **Due date on individual req** — absent. Milestone has target-ish concept but req-level dates are for stretch/squeeze decisions.

**Actual work done on R5-R12**:

- **R5 (OAuth 2.0 flow with Cloudflare)**: Click, set Priority = Must, Milestone = M2. Paste the multi-line description into the textarea. It lands as plain text — no markdown rendering. Tags field pre-fills "backend, api" because I had those in an earlier edit (sticky state, Phase 12.3 convergent issue). I have to manually clear it before setting "auth, oauth." Minor annoyance #1.
- **R6 (Team accounts)**: Must, M2. Description in. I want to add acceptance criteria "Owner can send invite / Admin can add integration / Viewer cannot modify" as checkboxes. No checkbox field. I paste them into description as `- [ ] Owner can invite teammates via email link / - [ ] Admin can connect new integrations / - [ ] Viewer has read-only access`. It renders as plain text, not as rendered markdown checkboxes. Ugh.
- **R7 (Slack webhook alert)**: Should, M2. Description in. Same AC problem.
- **R8 (Fastly provider)**: Must, M3. Description in.
- **R9 (Stripe provider)**: Should, M3. Description in. I'd want to dependency-link this to R5 (OAuth abstraction) — but dependency creation isn't available in UI (per Task 8 in the protocol, that's the T8 surprise). Noted.
- **R10 (Usage-based pricing)**: Must, M3. This one's critical. I want to capture "success metric: $20/mo × 50 customers by month 6 = $1k MRR contribution." No field for it. Going in the description.
- **R11 (CSV export)**: Could, M3. Description in.
- **R12 (Onboarding tour)**: Should, M3. Description in.

**Autosave behavior**: I fill the textarea and then click into Priority. Per stimulus, "Autosaves on blur." Did it save? I have no toast, no checkmark, no "saved 2s ago" stamp. I re-click into the req from the sidebar — yes, my description's still there. Infer from post-hoc check. Same PMpay-attention issue as Phase 12.3.

**Decision**: I got through 8 more reqs but I'm spending 2× longer than I'd spend in Notion because I'm cramming acceptance criteria into a description textarea without markdown rendering. And every time I click into a new req, I'm re-checking that sticky tags got cleared.

**Sentiment (1-5)**: 2.5/5. The flow works mechanically. The **shape** of a requirement in this tool is PM-hostile because it's missing the three fields (acceptance criteria, story points, assignee) that turn a requirement into an engineerable ticket.

**Friction events**:
- [MAJOR] No acceptance criteria field. This is my #1 platform gap from Phase 12.3 Q8 and it's unchanged. I cram it into description — which means on export (Task 12), AC blob is not structured, not parseable, not pushable to Linear as a ticket's AC field.
- [MAJOR] No story points / effort field. Can't sprint-size from this PRD.
- [MAJOR] No assignee / owner field. Can't hand off.
- [MAJOR] No comment thread. Can't async-discuss.
- [Major] No rich text / markdown in description. 2026 and we're on `<textarea>`. Basic markdown rendering is solved-problem infrastructure.
- [Major] Tags field pre-fills sticky state from prior req. Every click-in I have to check/clear. Time tax.
- [Major] No autosave indicator. I'm doing the Notion "squint at the tab title for the unsaved-dot" ritual except this tool doesn't even have that. I blind-trust.
- [Minor] "Accepted" is hidden from the status dropdown — it's Lock-flow-only. That's clever semantically (Accepted means locked-in-scope) but from the detail pane's dropdown I can't set "Accepted" directly, which is counterintuitive the first time.
- [Minor] Status dropdown shows "Draft" for a req that was actually Accepted in seed data (stimulus issue-002 confirms). Saw this once. Broke my trust for a moment.
- [Minor] Delete button is dangerously adjacent to the description textarea. Phase 12.3 flagged this; still there.

**Delight events**:
- [Delight] 8-row textarea (not a 2-row stub) — the tool respects that descriptions can be long. Notion takes a few clicks to expand; here it's visible.
- [Delight] Priority = MoSCoW (Must/Should/Could/Won't) — opinionated, not "P0/P1/P2" which is less semantically loaded. I like opinionated defaults.
- [Delight] Milestone dropdown is right there in the detail pane, not buried in a secondary panel. Quick to re-assign if I change my mind.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): PARTIAL — I know what *I* want to do (write a complete spec); the tool doesn't give me the fields for it, so I'm improvising.
- Q2 (find the right control?): PARTIAL — for what's there (priority, milestone, desc), yes. For what I need (AC, story points, assignee), the control does not exist.
- Q3 (know the action was correct?): PARTIAL — no autosave toast, sticky-state tags field. Low trust per click.
- Q4 (recover if wrong?): PARTIAL — delete button is there but dangerous; status Accepted-mismatch bug from stimulus issue-002 undermines trust.

**Time bucket**: ~8 minutes for 8 reqs. In Notion I'd do this in ~12 min with richer formatting but lose graph. In Linear this isn't the right tool (issues not reqs). So on balance: faster than ideal, but the artifact is shallower than I need.

---

## T6 — Change status on 2 requirements

**Pre-expectation**: "Change R1 → Accepted, R2 → Accepted, R5 → In Review. The stimulus says 'Accepted' is hidden from the status dropdown and only reachable via Lock flow. I'll test this. Expected friction: I'll click the status dropdown, won't see Accepted, and will have to hunt for the lock button."

**First 10 seconds on R1**:
- Click R1 ("User pastes Cloudflare API token") in sidebar. Detail pane opens.
- Click Status dropdown. Options: Draft / Active / In Progress / In Review / Rejected / Archived. **No "Accepted."**
- OK — Lock flow. Need status to be review/accepted/rejected to lock. So: first set to "In Review." Then scroll down to the LockPanel, click "Lock" button. That transitions to Accepted.
- Status chip updates — assumed. No toast.

**R2 ("Dashboard top-5 chart") → Accepted**: Same flow. In Review → Lock → Accepted.

**R5 ("OAuth flow") → In Review** (per brief, needs security review before ship): Set status In Review. Done. Don't lock.

**Decision**: The 2-step lock-to-accept flow is semantically defensible — "Accepted means locked in scope." It's also unconventional. If I hadn't read the stimulus I'd have spent 30s hunting for "where's Accepted?" and potentially slacked the product team. PM-hostile friction on a first-run.

**Sentiment (1-5)**: 3/5. Works once you know the trick. Discoverability is poor.

**Friction events**:
- [Major] "Accepted" is hidden from the status dropdown. A first-time user cannot discover the lock-flow connection without docs or accidental experimentation. There's no help text "Accepted reached via Lock," no tooltip.
- [Minor] No confirm on status change. If I accidentally pick "Rejected" on a req I'd meant to Accept, it just flips. "Rejected" is a decision-state and should probably have a soft-confirm or at least an undo toast.
- [Minor] No visible audit — who changed status, when. In Linear I see "Nate moved to In Review 2h ago." Here, nothing.
- [Minor] List view: does the status dot color update in real time? Stimulus says yes. I don't see a transition animation but I trust the color change. No persistence anxiety but no celebration either.
- [Minor] "Archived" is in the dropdown. What does archiving do to graph edges? I don't see docs. Would need to probe.

**Delight events**:
- [Delight] 7-status palette with meaningful colors (per stimulus status key). Grey/violet/amber/indigo/green/red/dark-slate — it's opinionated. Less hand-wavy than "custom workflows" that some tools force you to define.
- [Delight] Lock-to-accept semantically says "this is binding, you can't unilaterally flip it." As a PM trying to lock scope against AI drift, that's the right shape. Matches "Lock the scope, your AI honors it" landing promise.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): PARTIAL — status change yes, Accepted-via-Lock no.
- Q2 (find the right control?): PARTIAL — dropdown yes, lock button needs scroll/hunt.
- Q3 (know the action was correct?): PARTIAL — color dot update but no toast.
- Q4 (recover if wrong?): PARTIAL — unlock is behind a kebab, no undo.

**Time bucket**: ~90s for 3 status changes. First one took 40s hunting for Accepted. Second and third went faster.

---

## T7 — Switch to graph view; interpret connectivity

**Pre-expectation**: "This is where Phase 12.3 Q2 I called it 'Obsidian meets a dependency DAG.' I'm bullish. I want it to be pretty, legible, and opinionated. Expected gripes: no legend for node colors or edge types, orphan row cluttering the bottom, no layout switcher."

**First 10 seconds — click View toggle (top-right of top bar), flip to Graph**:
- Force-directed Cytoscape.js layout blooms. Nodes are colored circles with labels below. Edges visible — grey default, violet for parent_of, indigo for depends_on, red for blocks, etc.
- Size of node scales with edge count (16px + edgeCount × 6). So R5 (OAuth, which 4 other things depend on) is noticeably bigger than R11 (CSV export, orphan-ish).
- I can see a spine of connected reqs in the middle — R5 → R6 → R7 and R5 → R8/R9 fan-out and R6 → R10.
- **Orphan row at the bottom** — per stimulus issue-003, 10+ disconnected dots form a horizontal line at viewport bottom. In my RateScope graph with 12 reqs and 5 deps, reqs that have no edges cluster here: R1 (oh wait, R1 → R2 exists so it's not orphan), R3, R4, R11, R12. These four dots line up at the bottom like a debug overlay. Per Phase 12.3 Q2 I noted this as "orphan dots along the bottom" — confirmed.

**What's understandable without a legend**:
- Nodes exist, labels are readable. I can click and select.
- Edges exist with colors and arrows. I *infer* the types by comparing to stimulus bundle — but without reading that doc, I'd have no idea what red-vs-indigo-vs-grey means.
- Bigger nodes = more connected. I pick that up within ~15s.

**What's confusing**:
- No legend for node colors. My R5 has a violet dot (Active? or is it indigo = In Review?). I genuinely can't tell violet from indigo without hovering. Nothing says "violet = active, indigo = in review."
- No legend for edge types. I know blocks is red and depends_on is indigo, but only because I read the stimulus. A new user sees a tangle.
- No layout switcher. Phase 12.3 Q20 I picked alt-graph-A (hierarchical with legend) as better because "that's how I'd actually present a roadmap to stakeholders." Still missing.
- Orphan row at bottom. Tells me 4 of my 12 reqs have zero dependencies. Useful info if framed as "here are your leaf nodes" but rendered as "debug detritus at page bottom" it reads as noise.
- No "show critical path" highlight. PM question: "walk me from M1 start to M3 complete via the longest dep chain." Tool has edges, tool doesn't have path-ology.

**Can I identify my just-added reqs?**: Yes — I can hover/click and see titles. I can find R10 (usage-based pricing) because it's connected to R6 (team accounts) via depends_on. Finding R11 (CSV export) takes a little longer because it's down in the orphan row.

**Would I prefer this as primary (H1 signal)**: From Phase 12.3 Q18 I said "[c] Both equally — list for daily triage and bulk edits, graph for weekly walkthroughs with eng." I'll re-affirm. Graph is great for weekly "walk eng through the spec" meeting. It is NOT great for daily triage — I'd spend more time zooming/panning than actioning. For this specific walkthrough task (understanding RateScope's shape), graph wins — I can see at a glance that R5 is the critical bottleneck for all of M2 and M3.

**Rate graph view 1-5**: 4/5 — same as Phase 12.3. Edges are real, connectivity is legible. Missing legend and layout switcher hold it back from 5/5.

**Sentiment (1-5) on this task**: 4/5.

**Friction events**:
- [Major] No color legend (node OR edge). Every new user has to reverse-engineer the status palette. Phase 12.3 convergent finding — still not fixed.
- [Major] No layout switcher. Force-directed is great for exploration, bad for presenting. I'd want hierarchical or swimlane-by-milestone for the Monday review.
- [Major] Orphan row at bottom reads as UI bug (per stimulus issue-003). Should either be dimmed, grouped explicitly as "Unconnected," or filtered out with a toggle.
- [Minor] No "critical path" highlight. My Phase 12.3 Q19 flagged "can't see dependencies clearly" — specifically, can't answer "what's blocked by locked items." Graph doesn't solve this either.
- [Minor] No mini-map. At 12 reqs it's fine. At 120 I'd drown.
- [Minor] No search/jump-to-node. I zoom to find.
- [Minor] No filter bar ("show only MUST," "hide Won't," "highlight blocker chain").

**Delight events**:
- [Delight] Force-directed layout actually settles into something readable. Spent weekends fighting Cytoscape's `cose` in side projects; their tuning here works.
- [Delight] Node size = edge count. That's a cheap visual heuristic that surfaces critical reqs (R5 is fat and central, obvious).
- [Delight] Different edge colors per type. Even without a legend, I can see that "red edge = something bad/blocking, violet thick = hierarchy." Implicit semantics work.
- [Delight] Click → select → detail pane on right. Same pattern as list view. View-shift but interaction-model preserved. Clean.
- [Delight] The graph is **actually a graph** (real edges, not tree-pretending-graph). Phase 12.3 Q10 I said this was the positive surprise; still true.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): PARTIAL — "switch to graph view" yes; "interpret it" requires prior knowledge.
- Q2 (find the right control?): YES — View toggle is top-right, pill-style, default selected List.
- Q3 (know the action was correct?): YES — the graph renders.
- Q4 (recover if wrong?): YES — toggle back to List.

**Time bucket**: ~30s to orient, then ~60s to comprehend the full graph.

---

## T8 — Create 3-5 dependencies (edges)

**Pre-expectation**: "5 deps to add from my RateScope brief. I expect one of two UI patterns: (a) drag-connect in graph view — like Figma's auto-layout connections, or (b) an 'Add dependency' section in the detail pane with a req-picker dropdown and an edge-type picker. I'd accept either. My ideal is drag-connect + the form as fallback."

**First 10 seconds**:
- Open R2 detail pane. Look for "Add dependency" / "+ link" / "Create blocker" — anywhere. Scroll through the detail pane.
- Find the "Dependencies" section — stimulus explicitly marks it **READ-ONLY**. Subsections "Outgoing" and "Incoming" show existing edges with edge-type badges. **No "+ Add" button.**
- Flip to graph view. Try drag-from-node-to-node. Nothing happens. Per stimulus: "No drag-to-connect affordance for creating new edges."
- Try right-clicking a node. Nothing — per stimulus: "No right-click context menu on nodes/edges."
- Check the kebab on the milestone chip. "Lock / Unlock." No edge creation.

**Decision**: Stuck. Per stimulus, "Creating dependencies is only possible via API (POST /projects/:id/edges) — there is no web UI to create edges." This is a **blocker** for the entire dependency-first value prop. The graph view *renders* dependencies that someone else (or a seeded dataset) created. A user cannot create new ones.

**Sentiment (1-5)**: 1/5. This is worse than the milestone-add blocker because dependency-graph is the product's #1 pitched differentiator. Phase 12.3 Q22 vs. Pathmode: "we-do-better — visual graph and hosted share-link view." If I can't *create* edges through the UI, the graph is a rendering of someone else's work, not my workspace.

**Friction events**:
- [BLOCKER] No UI for dependency creation — not in detail pane, not in graph view, nowhere. Per stimulus: "no 'Add dependency' button, no drag handles, no edge-type picker in the UI." This is the product's differentiator and it's UI-less.
- [BLOCKER] Graph view has no drag-to-connect. Stimulus explicitly says absent.
- [Major] Even if the form existed, no docs on what the 6 edge types mean semantically. `parent_of` vs. `refines` — non-obvious.
- [Major] No edge deletion UI. If I somehow got an edge wrong, can I delete it? Presumably via DELETE API. Same PM-hostile.

**Delight events**: None. Task broken.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — I know I want to add a dependency.
- Q2 (find the right control?): NO — it doesn't exist.
- Q3 (know the action was correct?): N/A.
- Q4 (recover if wrong?): N/A.

**Success verdict**: FAIL — blocker. In a real handoff I'd either (a) script a curl to POST edges (engineer-brain hack, not PM-brain), or (b) give up on this tool for dependency tracking and go back to Notion + arrows-I-drew-on-a-whiteboard-photo.

**Time bucket**: ~60s hunting, then quit.

**Tangent frustration**: This combined with the T3 blocker (can't add milestones) means two of the three core primitives of the product — milestones and edges — have no creation UI. The user can only create requirements and edit their fields. For a product whose pitch is "graph of requirements with milestones and lock state," that's a 33% feature-completeness shipped.

---

## T9 — Find blocked requirements

**Pre-expectation**: "From my RateScope brief: R6 is blocked by R5 (OAuth), R7 is blocked by R6 (team accounts), R10 is blocked by R6, R8/R9 depend on R5. That's 4 blocked reqs. If I'm writing the Monday handoff packet, I need a one-click answer to 'what can't eng touch this sprint?' In Linear that's the 'has blocker' filter. In Jira it's JQL. In this tool — Phase 12.3 Q19 I already flagged this as my #1 friction."

**Approach 1 — List view**:
- Scan the list for filter chips. "All" button exists. That's the only filter chip.
- No "blocked" filter, no "has incoming edge," no "milestone locked → downstream unlocked."
- Padlocks are visible on locked rows. I can eyeball which reqs are locked vs. unlocked. But that's not the question — I need to know which *unlocked* reqs are *blocked by locked ones*. Different question, no answer.
- Search? No search bar. Phase 12.3 Q8 flag, still absent.

**Approach 2 — Graph view**:
- Edges are visible. I can trace: R5 (In Review → should be Accepted after lock) has outgoing arrows to R6, R8, R9. R6 has outgoing to R7, R10.
- But there's no visual cue distinguishing "blocked by locked" from "just has an upstream dep." If R5 is locked-accepted, its downstream reqs are unblocked — but the edge color is the same regardless. No "live" state on edges.
- No filter like "highlight all reqs whose upstream is not yet Accepted."
- I'd have to manually trace with my finger on the screen. At 12 reqs, doable. At 120, I'd quit.

**Decision**: Graph view gets me closer than list view, but neither solves it cleanly. For a real handoff packet I'd screenshot the graph, annotate in Figma with "these are blocked," and paste into Notion. Ridiculous. In Linear it's a 2-click filter.

**Sentiment (1-5)**: 2/5. Phase 12.3 Q19 convergent — this is my top task-friction and unchanged.

**Friction events**:
- [MAJOR] No "blocked" filter in list view. Matches Phase 12.3 Q19. Unchanged. PM's single most common handoff question, no one-click answer.
- [MAJOR] No edge-state styling in graph (no "this edge crosses an unmet dependency"). Phase 12.3 Q5 flag. Unchanged.
- [Major] No search in list view. Can't "find all reqs with 'Fastly' in title." Unchanged from Phase 12.3 Q8.
- [Major] No "critical path" / "show me everything downstream of X" affordance.
- [Minor] No equivalent of Linear's "has blocker" pill or Jira's JQL. Convention-gap.

**Delight events**:
- [Delight] Edges exist, so the question is at least *answerable* with eyeballs. Many PM tools don't even have this.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — "find blocked reqs" is a clear intent.
- Q2 (find the right control?): NO — filter doesn't exist in list, no highlight in graph.
- Q3 (know the action was correct?): N/A — I'm manually inferring, not asking the tool.
- Q4 (recover if wrong?): PARTIAL — I can re-trace, but I have no tool support.

**Time bucket**: ~3 minutes to manually trace 5 edges. In Linear, ~5 seconds.

---

## T10 — Share project via guest link

**Pre-expectation**: "Kebab menu top-right of the project view has 'Share…' per stimulus. Click it, drawer opens, generate a link, copy URL, imagine pasting in Slack to my CEO. Stakeholder view should be read-only and scannable."

**First 10 seconds**:
- Top-right kebab (⋯). Click. Menu: "Export…" / "Share…"
- Click "Share…" → right-side drawer slides in, width ~512px.
- Label "View scope for new link" + select dropdown with two options:
  - "Locked only — accepted + rejected from locked milestones"
  - "All with status (except archived)"
- Primary button "Create guest link."
- Click. New row appears in the list: URL (violet mono, truncated), scope label, view count 0, [Copy] [Revoke] buttons.
- Click Copy. URL copied (I assume — no toast).

**Stakeholder view** (follow the link mentally):
- `/shared/:slug`. Public, no auth.
- Header: "SHARED PROJECT" mini-label, H1 "RateScope", subtitle "Shared by Finn"
- Progress section: "7 of 12 accepted, 58%", green progress bar.
- Wait — I only Accepted R1 and R2, and R5 is In Review. So progress bar would show 2 of 12, ~17%. (Adjusting for my actual state.) The guest-link metric is accepted-vs-total. Fine heuristic.
- Requirements grouped by milestone. Each row: status dot + title + priority badge + status pill + link count.
- Footer: "Powered by megaProduct" — note the naming problem again. A guest link in front of my CEO says "megaProduct" at the bottom. That's not shippable branding.

**Decision**: This is the single feature in the app I'd ship tomorrow. Clean, readonly, scannable, milestone-grouped. My CEO (non-technical, series-seed operator) could digest this in 30 seconds. This is what I use **today** — I paste a Notion link or a Google Doc. This is better.

**Sentiment (1-5)**: 4.5/5. Delight.

**Friction events**:
- [Minor] No "last viewed by" signal on the guest link. I don't know if my CEO opened it. In Notion I'd check Page Views; here it's a view count integer but no identity.
- [Minor] No comment/approve/reaction in guest view. If my CEO wants to say "R10 pricing is too aggressive," they have to Slack me — no in-tool affordance. Phase 12.3 Q14 I wanted "ask a question" CTA.
- [Minor] No "last updated" timestamp on reqs in guest view. My CEO asks "when was this last touched?" — no answer.
- [Minor] No per-user permissions tier (read / comment / edit). For RateScope series-seed stakeholders that's fine; at scale it breaks.
- [Minor] No expiration date. If I share this with a prospective-customer design-partner and we don't close, I have to remember to revoke.
- [Minor] No password protection. For a sensitive roadmap ("Fastly integration coming Q3") I'd want a gate.
- [Minor] "megaProduct" in the footer. I already complained in Phase 12.3 Q12. A guest link is the most public branding moment — this undercuts the whole share value.
- [Minor] No toast on "Copy." I don't know if clipboard actually took.

**Delight events**:
- [Delight] Two scope options ("Locked only" vs "All with status except archived"). That's thoughtful — I can share a "committed scope only" version to my CEO vs. a "all work in progress" version to my eng team. Clear use-case separation.
- [Delight] Progress bar with green fill + percentage. Visual scan takes 2 seconds. Matches what Linear cycles show.
- [Delight] Milestone grouping in guest view. At 12 reqs it's fine; at 80 it'd scale. Phase 12.3 I flagged this was missing in the guest view; in the current stimulus it's shown as present. Small discrepancy from my Phase 12.3 reading (maybe I misread the earlier stimulus); noting but not rage-flagging.
- [Delight] The share-link + guest view is the one artifact I'd use TOMORROW. Phase 12.3 Q3/Q10 I said this. Still true. Would pay real money just for the share-link + guest view.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — "share" is kebab-convention, everyone looks there first.
- Q2 (find the right control?): YES — kebab + drawer + Create guest link is obvious.
- Q3 (know the action was correct?): PARTIAL — link appears in list, but no toast on Copy, no confirmation.
- Q4 (recover if wrong?): YES — Revoke button with ConfirmDialog. Good.

**Time bucket**: ~20s to create link.

**Compare to current share workflow**:
- Current: I export PRD from Notion → paste Notion link in Slack → CEO opens Notion → I pray the formatting survived. Or: I copy-paste the user-story list into a Google Doc, share that.
- This tool: Single link, grouped view, progress bar, no auth friction. 10× better for the PM handoff use case.
- Residual: no comment/approve workflow. CEO has to Slack me reactions.

---

## T11 — Assign / comment on a requirement

**Pre-expectation**: "This is the biggest gap from Phase 12.3 Q8. I explicitly listed 'assignee field' and 'comments or threaded discussion on a requirement' as table-stakes missing. I'll open a req, scan for assignee, scan for comments. Expectation: both absent. Confirming."

**First 10 seconds**:
- Click R6 ("Team accounts with 3 roles").
- Scan detail pane: title / status / description / priority / milestone / tags / dependencies / lock / delete.
- **No assignee field**. No "Owner," no "Reviewer," no "@mention" input.
- **No comment thread**. No input like "Leave a comment…" at the bottom.
- No activity log ("Finn changed status to In Review 2h ago").

**Decision**: This is exactly as broken as Phase 12.3 Q8 said. In my real workflow I'd Slack Nate "hey take a look at R6" and keep the conversation outside the tool. That's the #1 reason this is a requirements **store** not a requirements **workflow** (Phase 12.3 Q11 framing, still applies).

**Sentiment (1-5)**: 1.5/5. The tool has effectively abdicated on the "handoff to engineering" use case.

**Friction events**:
- [MAJOR] No assignee field. Confirmed. Can't hand off a req to Nate or Jamie in-tool.
- [MAJOR] No comment thread. Confirmed. Can't discuss a req with eng async.
- [MAJOR] No activity log. No audit of who changed what when. For a tool that claims to lock scope and enforce it against AI commits, the **lack of an audit trail** is ironic — how do I prove to my CEO that R6 was locked on 2026-04-15 by me?
- [Major] No @mentions, no notifications, no "someone replied to your comment" signals. Zero async workflow support.
- [Major] No reviewer-required toggle. Who owns the review? No one designated.

**Delight events**: None. Task unshippable as advertised.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — "assign this to Nate" is a trivially clear intent.
- Q2 (find the right control?): NO — doesn't exist.
- Q3 (know the action was correct?): N/A.
- Q4 (recover if wrong?): N/A.

**Success verdict**: FAIL — feature absent.

**Time bucket**: ~15s to confirm absence.

**Impact on WTP**: This alone drops my willingness to pay from "$30-50/mo personal tool" (Phase 12.3 Q15) toward the lower end. Without assignee and comments, I won't replace my ChatPRD + Notion subscription — it'd just be an additional tool, which means I'm paying $30 for marginal value on top of my existing $15 ChatPRD + $10 Notion.

---

## T12 — Export / CLI / external integration

**Pre-expectation**: "My engineers live in Linear. My ideal export is a 'Create Linear tickets' button that posts each Accepted req as a Linear issue in the right project, with AC and dependency links. Phase 12.3 Q14 I literally described this: 'spec-to-ticket one-click.' My second-tier need is a CLAUDE.md / .cursorrules export for my own Cursor workflow. Both are fine. Linear push is the one I'd pay for."

**First 10 seconds**:
- Top-right kebab, "Export…". Click. Right-side drawer opens.
- Tab header: "Export" / "Share." Export tab is selected.
- Label "Format." Radio group:
  1. **CLAUDE.md** — for Claude Code projects
  2. **.cursorrules** — for Cursor IDE
  3. **AGENTS.md** — generic
  4. **hook config (JSON)** — hooks.json for Claude Code / Cursor
- Preview pane renders the text below. "Copy" + "Download" buttons at bottom.

**Decision**: This is a **dev-tools output** export. All 4 options serve the "feed my AI coding agent with locked scope" loop. That's actually on-brand for the landing page promise — "auto-generate hooks for Claude Code + Cursor." The export materializes that promise.

But my workflow isn't just me-and-Cursor. My workflow is:
- I draft spec.
- Handoff to eng.
- Eng creates tickets in **Linear**.
- Eng ships.

The export has nothing for the Linear side. No "Push to Linear," no "Generate Jira issues," no "Create GitHub Issues," no "Slack message with summary." All 4 export options are for MY machine's AI agent. That's a **mismatch for the PM handoff use case**.

I'd use CLAUDE.md for my personal Cursor sessions on the Saturday prototype. I would not use it for handing off to Nate and Jamie — they don't run Claude Code; they hand-code in VS Code + Copilot + Linear tickets.

**Sentiment (1-5)**: 2.5/5. The export **works**, but for MY workflow only half of my workflow. The other half (Linear handoff) has nothing.

**Friction events**:
- [MAJOR] No "Push to Linear" button. This is the #1 export I'd pay for. Per Phase 12.3 Q14 and Q8. Unchanged.
- [MAJOR] No Jira, no Notion, no GitHub Issues push. ChatPRD has these (per competitor card). Pathmode ships to Linear/Jira. This tool exports only to AI-agent-configuration files.
- [Major] No PDF export for investor update or quarterly review.
- [Major] No CSV or generic Markdown export. Closest is AGENTS.md but that's AI-agent-flavored, not stakeholder-flavored.
- [Major] No scheduled export / weekly digest email. "Email CEO the locked scope every Monday" would be a killer feature.
- [Major] No API key or webhook surface visible. Can't build my own integration.
- [Minor] No CLI mention. No MCP mention. No "npx megaproduct sync" hinted anywhere.

**Delight events**:
- [Delight] Four Claude/Cursor export formats is more than most competitors ship. ChatPRD writes Markdown; this writes configurable hook configs. That's a wedge for the specific "PM using Cursor + Claude Code" persona.
- [Delight] Copy + Download both present. Respects different user workflows.
- [Delight] Live preview pane — I can see exactly what's in CLAUDE.md before I download. No surprise export.
- [Delight] `hooks.json` for actual Claude Code / Cursor hooks is the materialization of the landing-page promise. That's coherent product storytelling.

**Cognitive walkthrough Q1-Q4**:
- Q1 (know what to do?): YES — kebab → Export is conventional.
- Q2 (find the right control?): YES — drawer is obvious.
- Q3 (know the action was correct?): YES — preview renders before download.
- Q4 (recover if wrong?): YES — I can switch formats or close drawer.

**Success verdict**: PARTIAL — export works for MY machine's AI loop, doesn't work for team handoff to Linear.

**Time bucket**: ~30s to explore all 4 formats.

**Impact on WTP**: No Linear push = I'm still manually copy-pasting from this tool into Linear tickets. That's the exact pain Phase 12.3 Q16 said would force me to ChatPRD + Linear + manual. Unchanged.

---

## Post-session

### PS1. Overall task experience

| Dimension | Rating (1-5) |
|-----------|--------------|
| Ease of use | 2.5 |
| Speed to complete | 2.5 |
| Confidence in the result | 2.5 |
| Trust that the tool is ready for my workflow | 2 |

Rationale: Quick-add + share-link are genuinely fast and confidence-inducing. Milestone-add and dependency-add are outright broken (blockers). Missing acceptance criteria + assignee + comments + Linear push mean the tool **produces a requirements list** but doesn't **enable the handoff workflow** — which is the PM's actual job-to-be-done. Trust is low specifically because two core primitives (milestones, edges) have no UI — that's the kind of shipped-incomplete that makes me wonder what else is half-built.

### PS2. Would you use this tomorrow?

**Maybe.** Specifically: I'd use the share-link feature tomorrow to send my CEO a readonly snapshot of RateScope's scope. That alone is worth something. I would NOT use this tomorrow to manage RateScope's full lifecycle — I'd keep that in Notion + Linear. The tool is **use-case-specific to the stakeholder-review moment**, not a full-stack PM tool.

### PS3. Top 3 persisting frictions (ranked by how much they slowed/blocked me)

1. **No UI for adding milestones or dependencies** — the two most-important primitives of the product, unreachable through the web app. This is a **ship-blocker**, not a polish issue. Without these, the tool's graph-first differentiator is non-functional for net-new work. (Affects: T3, T8.)

2. **No acceptance criteria, assignee, or comments field on requirements** — the three fields that turn a requirement into an engineerable ticket. Without them, the output of this tool is a requirements *list*, not a requirements *handoff*. Same #1 gap from Phase 12.3 Q8. Unchanged. (Affects: T5, T11.)

3. **No "push to Linear" or Linear bidirectional sync** — the whole premise of "spec that becomes engineering work" is broken without this. I'd export CLAUDE.md for my own Cursor loop, but my engineers live in Linear and there's no path. Same #1 ask from Phase 12.3 Q14. Unchanged. (Affects: T12.)

### PS4. Top 3 delights

1. **Dependency graph with real edges** — Phase 12.3 Q10 positive surprise still holds. Node-size = edge-count, colored edges, force-directed layout actually settles into a legible shape. This is the differentiator.

2. **Share-link + guest view** — clean readonly artifact with milestone grouping + progress bar. This is the feature I'd ship tomorrow. Replaces my current "paste Notion link in Slack" workflow cleanly.

3. **Landing headline "Lock the scope. Your AI honors it."** — seven words, clear job, picks a specific AI-coding-agent lane. Among the sharpest product H1s I've read this year. (Delivery beneath it is sparse, but the copy is real.)

### PS5. Revised Sean Ellis

**[b] Somewhat disappointed.** Same as Phase 12.3.

No change. The task experience confirmed my Phase 12.3 instinct: the share-link + graph are real differentiators, but the missing handoff plumbing (acceptance criteria, assignee, comments, Linear push) means I'd route around this tool, not live in it. The T3 and T8 blockers (no milestone / no edge creation UI) would have made me drop to [c] Not disappointed if this were my first exposure, but because the tool *does have something I'd miss* (the share-link view specifically), I stay at [b].

**If T3 and T8 had working UIs**: I'd consider [a] Very disappointed once acceptance criteria + assignee + Linear push shipped. That's a 3-feature gap to "Very."

### PS6. Revised NPS (0-10)

**6.** Down from Phase 12.3's 7.

Rationale: Phase 12.3 was a 5-second-impression read — I was bullish on the promise. Task-walkthrough exposed that milestones and edges have no creation UI, which is a ship-blocker I didn't see in screenshots. That's a -1. If those UIs shipped, I'd go back to 7. If acceptance criteria + Linear push shipped on top, I'd go to 8.

Caveat attached to any recommendation: "It's early, use it for the spec graph and the share link, don't expect Linear parity yet, and don't expect to create milestones or edges through the UI."

### PS7. Revised WTP

- **Free tier hard requirement?** For me personally, no — I'd pay for a tool that solves my share-link pain. For a solo vibe-coder or indie hacker, yes, they'd want a free tier for 1 project / 10 reqs.
- **Paid tier acceptable for this:** **$25/mo** (down from Phase 12.3's $30-50/mo). Reason: T3 and T8 blockers materially reduce value until fixed. $25/mo is "I pay for the share-link + graph view, tolerate the rest."
- **Ceiling before I churn:** **$40/mo** for current state. If Linear push + acceptance criteria + milestone-UI + edge-UI all shipped, ceiling rises to **$80/mo** (the mental ceiling I quoted Phase 12.3 Q15 for a "fully-integrated" version). At $80 I'd expect team-seat pricing with admin tooling.

### PS8. Top 3 fixes (ranked by impact on moving me from [b] to [a] Very disappointed)

1. **Ship "Add milestone" and "Add dependency" UIs** (T3, T8 blockers) — estimated Sean Ellis lift: +0.3 (not alone enough to get me to [a], but required preconditions). Without these, the graph-first pitch is demoware.

2. **Add acceptance criteria field (markdown checklist) + assignee field + comment thread** (T5, T11 gaps) — estimated Sean Ellis lift: +0.5. Turns the tool from "requirements store" into "requirements workflow." This is the biggest single lift.

3. **Add "Push to Linear" (or at least "Export as Linear CSV")** (T12 gap) — estimated Sean Ellis lift: +0.3. Bridges the spec-to-ticket handoff. Without this, I'm still copy-pasting.

Stacking #1 + #2 + #3 = I'd move from [b] Somewhat to [a] Very disappointed. Each alone is insufficient. Together they close the gap.

### PS9. Open mic (60 seconds to the product team)

"You've got a real wedge with the lock-the-scope-against-AI-commits pitch, and the graph + share-link are genuinely differentiated artifacts I don't see anywhere else. But right now the UI is 40% product and 60% demo of what a product could be. You're shipping a tool where I can render dependencies but not create them, group by milestones but not create them, and hand off to engineering with no assignee and no Linear push. Fix the two create-UI gaps first (milestones, edges) — those are weekend tickets and they're blockers. Second, ship acceptance-criteria-as-first-class and a comment thread — that converts requirements-store to requirements-workflow. Third, rename the product from 'megaProduct' to literally anything meaningful (ScopeLock, Intent, Guardrail — you were naming the promise on the landing page, now name the product). Fourth, add a 'Push to Linear' button or a Linear Zapier integration — without it, every PM in my demographic still lives in Linear and you're a side-tool. And one more — add a color legend to the graph. It's a fifteen-minute ticket and every user asks within ninety seconds."

---

## Quant summary table

| Task | Success | Sentiment | Blockers | Majors | Minors | Delights |
|------|---------|-----------|----------|--------|--------|----------|
| T0 Landing | Pass | 3/5 | 0 | 0 | 5 | 2 |
| T1 Projects | Pass | 3.5/5 | 0 | 0 | 6 | 3 |
| T2 Create project | Pass | 4/5 | 0 | 0 | 4 | 2 |
| **T3 Milestones** | **FAIL** | **1.5/5** | **1** | **2** | 0 | 0 |
| T4 Quick-add | Pass | 4/5 | 0 | 0 | 4 | 2 |
| T5 Flesh out | Partial | 2.5/5 | 0 | 4 | 5 | 3 |
| T6 Status change | Pass | 3/5 | 0 | 1 | 4 | 2 |
| T7 Graph view | Pass | 4/5 | 0 | 3 | 4 | 5 |
| **T8 Dependencies** | **FAIL** | **1/5** | **2** | **2** | 0 | 0 |
| T9 Find blocked | Partial | 2/5 | 0 | 2 | 3 | 1 |
| T10 Share link | Pass | 4.5/5 | 0 | 0 | 8 | 4 |
| **T11 Assign/comment** | **FAIL** | **1.5/5** | 0 | **3** | 2 | 0 |
| T12 Export | Partial | 2.5/5 | 0 | 6 | 1 | 4 |
| **Totals** | **8 pass / 3 fail / 2 partial** | avg **2.9/5** | **3 blockers** | **23 majors** | **46 minors** | **28 delights** |

### Aggregate signal

- **3 task blockers**: T3 milestone creation (1), T8 dependency creation (2). Same pattern: "primitive has no UI."
- **Highest-sentiment tasks**: T10 share-link (4.5/5), T7 graph view (4/5), T4 quick-add (4/5), T2 create project (4/5). Pattern: what's shipped is often polished.
- **Lowest-sentiment tasks**: T8 dep creation (1/5), T3 milestones (1.5/5), T11 assign/comment (1.5/5). Pattern: critical PM primitives missing.
- **Scores delta vs Phase 12.3**: Sean Ellis [b] → [b] (no change), NPS 7 → 6 (−1).
- **WTP delta**: Phase 12.3 $30-50/mo → $25/mo, ceiling $40/mo (down from $80/mo qualified).
- **H1 (graph-first) signal**: 4/5 graph rating confirms "Obsidian meets dep DAG" bullishness; but graph **cannot be a daily-primary view** without filter/search/legend + edge-creation UI. Same Phase 12.3 Q18 answer: "[c] Both equally."

### Cross-task convergent patterns

1. **"Rendering > creating" asymmetry**: The product reliably *renders* milestones, edges, status, dependencies. It unreliably (or not at all) lets me *create* them through the UI. Milestones and edges are API-only. That's a shipped-incomplete smell.
2. **"Handoff surface" missing**: acceptance criteria, assignee, comments, Linear push — all absent. The product is optimized for PM's *private spec* workflow, not for the engineering-handoff moment that's the PM's actual job.
3. **"Landing over-promises, app under-delivers"**: Landing's H1 and CTA are sharp. First-run inside the app has no onboarding, no empty-state tutorial, no "how to configure your first hook." The thing the landing sells (AI scope-locking via hooks) is invisible inside the app UI — it's only realized at the Export step. That's a gap in product storytelling.
4. **"Name undercuts everything"**: "megaProduct" on the guest-view footer, "megaProduct" wordmark in the header — it's a placeholder that breaks the professional polish of the share-link, which is otherwise the strongest feature. Phase 12.3 Q12 unchanged.
