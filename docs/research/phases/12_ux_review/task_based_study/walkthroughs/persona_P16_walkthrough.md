# P16 Aria — Task-based walkthrough (Phase 12.7)

> Product: CopyForge (AI copywriting for Shopify)
> Persona ground truth: docs/research/phases/12_ux_review/interviews/persona_P16.md
> CopyForge brief: docs/research/phases/12_ux_review/task_based_study/products/persona_P16_product.md
> Stimulus: docs/research/phases/12_ux_review/task_based_study/stimulus_bundle.md
> Phase 12.3 baseline: Sean Ellis [a] Very disappointed, NPS 8, WTP $40–$80/mo
> Context: Aria is H-NEW-1 archetype, the only [a]+NPS≥7 in Phase 12.3 (1/20). Primary target segment. Her delta here is the single highest-stakes signal in Phase 12.7.

---

## T0 — Landing page decision

**Pre-expectation (before landing)**
> "Someone in my Boston founder Slack DM'd me the link with 'this might actually be what you were drawing in Mermaid.' I'm assuming it's another scope-of-work SaaS. I'm hoping it's the enforcement layer I can't build myself. If it's a fancy checklist, I close the tab inside ten seconds."

**First 10 seconds — attention order**

1. The H1 pulled me immediately: "Lock the scope. Your AI honors it." That's sharp. Two short clauses, a contract and its counterparty. Most landing pages open with a feature ("Plan faster"). This opens with a relationship — me vs the AI — and tells me who's in charge. I like that.
2. Sub-headline second: "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits." Okay, this is specifically for the stack my contractor uses. Not generic "AI coding agents" — named tools. That lowers my epistemic cost to evaluate.
3. CTA third: "Sign in with GitHub." Violet button, centered. I click it with my eyes but not with my mouse — I'm still looking for…
4. …the thing that isn't there. No screenshot. No "how it works" diagram. No pricing. No 90-second video. No logo wall. No footer. The page is one card floating on slate.

**Decision**

Look for more info — but there's nowhere to go. So: sign up, grudgingly, because the promise is acute and I've been in the market for this tool for two months. In Phase 12.3 I said I'd "click further because the hook promise is exactly my pain, but bounce fast if the next page is a config file." Same call now. I'd sign in to see inside, but I'm carrying a mental note: *no trust artifacts on the landing*. No SOC2 badge, no funding, no roadmap page, no "Company" link.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES — CTA is the only action; zero ambiguity. |
| Q2 — Will they find the right control? | YES — single button dead-center. |
| Q3 — Will they know the action was correct? | PARTIAL — clicking launches OAuth but I don't know what's on the other side. No "here's what you'll see next" preview. |
| Q4 — Will they recover if wrong? | PARTIAL — I can close the tab and forget this tool existed, but I've already granted GitHub OAuth by then if I hesitate mid-flow. |

**Sentiment**: 4 / 5. Headline nails the pain. Sub-headline is specific to my stack. Two friction scars: no visual proof, narrow CTA funnel.

**Friction events**
- **Minor**: No hero screenshot/video — I'm asked to commit OAuth scope before seeing one pixel of the product. In 2026 this is an unusual amount of trust to ask for from a landing page.
- **Minor**: No secondary sign-up (Google, email). Narrow funnel. "Sign in with GitHub" assumes GitHub-first identity which is true for my contractor but barely true for me.
- **Minor**: No footer / company info — no SOC2 roadmap, no funding, no trust page. For a requirements-of-record tool I'd want to know who's on the other side before I migrate my Mermaid diagrams in.

**Delight events**
- **Major**: The headline-as-contract construction. "Lock the scope. Your AI honors it." That's language written by someone who understood the problem from the inside, not marketing. Two months of my Mermaid scribbling compressed into nine words.
- **Minor**: Naming Claude Code + Cursor explicitly. Lowers my evaluation cost — I know immediately this is for my stack.

---

## T1 — Sign in & land on projects

**Pre-expectation for post-login state**

> "After OAuth I expect either (a) an empty state asking me to name my first project, or (b) a guided onboarding that imports something from GitHub. Either is fine. What I don't want is a dashboard full of strangers' seed data."

**Observed state** (from `/projects` description)

- Top header: "megaProduct" wordmark (violet), "+ New project" button (violet), user avatar.
- Main: "Your Projects" H1.
- Three seed projects. Per the stimulus bundle, only one ("megaProduct MVP") is meaningfully populated. The other two are apparently sparse.
- Each card shows name, description, "{N} reqs", "{N} milestones" counters.

**Reaction**

Wait — why do I already have three projects? I'm signing in for the first time. This is seed data the product team left turned on, probably for investor demos. Two of them are empty husks. That's the dogfood mistake — the real empty-state experience is never what the founders see, because they always log in with test data pre-populated.

I'd click into "megaProduct MVP" to explore the shape of a populated project before I create my own. This is actually useful for orientation — I get to see what a mature project looks like. But it also reads as "this tool has three customers and one of them is its own team."

**Missing from my mental model**

- No empty-state / onboarding path — I hit `/projects` with three inherited projects, not a "welcome, let's get started" flow.
- No template selector on "+ New project" — I'd expect "Blank / PRD / SaaS MVP / Marketing campaign" at minimum. In 2026 every PM tool has templates.
- No "Import from Notion / Markdown / Linear" — I have a Mermaid dependency graph and a Notion doc ready to go. This tool wants me to type everything from scratch.
- No recent-activity digest — I don't see "last edited by…" on cards. First signal that activity/audit surface is thin.
- No search / filter / sort for projects. Three is fine without sort; thirty wouldn't be.
- No "Your trial expires in X days" or pricing context anywhere.

**Decision**

I'll create my own project for CopyForge (the AI copywriting SaaS I'm speccing). The three seed projects don't represent my product, so I proceed to T2 with creation.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES — "+ New project" is top-right, violet, obvious. |
| Q2 — Will they find the right control? | YES. |
| Q3 — Will they know the action was correct? | PARTIAL — seed data clutter makes it harder to recognize my own creation later. |
| Q4 — Will they recover if wrong? | YES — cards are clickable, misclicks reversible. |

**Sentiment**: 3 / 5. The button is where I expect it. The seed-data clutter and the absence of empty-state / template / import knocks me down.

**Friction events**
- **Minor**: Seed projects pre-populated on first login. Reads as demo data, undermines trust that this is *my* workspace.
- **Minor**: No import path from Notion / Markdown / Mermaid. I'd have migrated a Mermaid diagram in ten seconds if the button existed.
- **Minor**: No templates. Every project is blank.

**Delight events**
- **Minor**: "+ New project" is a primary violet button top-right — the one thing a PM tool gets right by default, here also gotten right.
- **Minor**: Counters on cards ("N reqs, N milestones") — compact, scannable. I don't need a preview pane, the counters tell me a project's maturity at a glance.

---

## T2 — Create new project

**Do**: click "+ New project", enter CopyForge, enter description.

**Observed flow**

1. Click "+ New project" top-right.
2. Stimulus says: inline form appears above the list (NOT a modal). H2 "New Project". Input name, textarea description (optional, 2 rows). Buttons "Create" / "Cancel".
3. I type `CopyForge` in name.
4. I type the description from my brief: *"AI copywriting for small Shopify sellers. Clone your brand voice from 3 samples, then auto-generate product descriptions, Google Ads copy, and abandoned-cart emails."*
5. Click "Create."
6. Navigate into the new project.

**Reaction**

Inline form, not modal — that's actually the correct choice here. Modals are the cheap way out; inline forms keep me in the list-context so I understand the project I'm creating lives in this page. This is a small taste decision that says the designer cared.

But three specific absences bite me:

- **No template selector**: I just typed a one-sentence description; I'd love an "AI generate 5–10 starter requirements from this description" button. That's what I'd pay for. In 2026 "Describe your project, AI drafts the first pass" is a baseline expectation. Its absence is especially glaring given the product's entire thesis is that I work alongside AI.
- **Only name + description fields**: no visibility / privacy toggle (is this public, private, team?), no tags, no "linked repo" field — which is weird given the landing page promise is "auto-generate hooks for Claude Code + Cursor" which implies some knowledge of my codebase. I'd expect at minimum a "What's the repo this will govern?" field. There's no hint of one.
- **No AI-draft entry**: Phase 12.3 Q8 I said "where is 'generate acceptance criteria from title'?" — same complaint applies to project creation. I'd expect "Describe your product, we draft requirements + milestones."

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES — inline form after button click, clear labels. |
| Q2 — Will they find the right control? | YES. |
| Q3 — Will they know the action was correct? | YES — navigate into the project post-create. |
| Q4 — Will they recover if wrong? | PARTIAL — no obvious "Delete project" or "Archive project" mentioned in stimulus. I'd have to dig. |

**Success + time**: Success. ~45 seconds including typing.

**Sentiment**: 3 / 5. Form works; the missing AI-draft entry and missing repo-link tie to the enforcement-promise are what dock it.

**Friction events**
- **Minor**: No AI-drafting entry point at project creation. In a tool whose thesis is AI-human collaboration, this is ironic. "Describe your project → we generate a starter requirement set" is the obvious wedge.
- **Minor**: No field asking which repo/codebase this project governs. The landing said "block out-of-scope AI changes before they hit your commits" — but I never told it which commits to watch.
- **Minor**: No templates / no import — same as T1.

**Delight events**
- **Minor**: Inline form (not modal). Taste.

---

## T3 — Add milestones

**Do**: Add M1 "v0.1 Voice cloning + product descriptions", M2 "v0.2 Ads copy + email sequences", M3 "v0.3 Billing + onboarding polish".

**Observed flow**

I'm now inside my newly-created CopyForge project. The stimulus says:

- MilestoneHeader (second row) has "All" filter chip, then one chip per milestone.
- Each chip has name, a violet pill with `🔒 N of hardCap max` or `🔓 N of hardCap max`, and a kebab menu with "Lock milestone" / "Unlock milestone."
- **But there's no "+ Add milestone" button anywhere on the chip bar or elsewhere in the UI.**

I look at the top of the screen. No "+" on the chip row. I look in the kebab menu in the top bar (which has "Export…" and "Share…"). Not there. I look in the existing milestone chips' kebab menus — they have "Lock/Unlock" but not "Add". I scroll. Nothing.

**Wait — what?**

*(long pause)*

This is a blank project I just created. There are no milestones yet. The MilestoneHeader should be empty or showing a "Create your first milestone" prompt. Instead I'm staring at a chip row with just "All" and no way to add anything.

Let me try the kebab in the top-right of the project detail header. That's got "Export…" and "Share…" only. No "Project settings" or "Milestones" option.

Let me check the detail pane of an existing requirement… well, I don't have any requirements yet either. Let me quick-add a throwaway one to see if there's a milestone dropdown — sure, the req detail has a Milestone dropdown with "— none —" and presumably the list of milestones, but the list is empty because I haven't created any. The dropdown is a consumer of milestones, not a producer.

**WTF moment.** This is an obvious UX gap. In 2026, every tool with a milestone / sprint / epic concept has an "Add" affordance exactly where you'd look for one. I genuinely can't add a milestone through the UI.

**What I'd do in real life**

As an ex-Python engineer I might — *might* — open devtools, inspect the network, find the `POST /api/projects/:id/milestones` endpoint, craft a curl with my session cookie, and create milestones via CLI. Because I dog-food this sort of workaround for fun. But that is not a normal user path, and I shouldn't have to. Most of my Boston founder friends (the ICP) would get stuck here and DM me "is this broken?"

For the walkthrough, I'll assume the milestones exist (magically seeded) so subsequent tasks can continue, but I'm flagging T3 as a **BLOCKER**.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | NO — no Add affordance anywhere. |
| Q2 — Will they find the right control? | NO — it does not exist in the UI. |
| Q3 — Will they know the action was correct? | N/A — cannot take the action. |
| Q4 — Will they recover if wrong? | N/A — cannot take the action. |

**Success + time**: BLOCKER. UI cannot complete the task. In real life I'd burn ~5 minutes before either (a) escalating to support, (b) hacking the API. Non-tech founders in my network would just abandon.

**Sentiment**: 1 / 5. This is the kind of gap that makes me question if the tool is actually shipped or if I'm in a pre-alpha demo. The scope-lock enforcement promise hinges on milestones (since milestone-lock is half the primitive), and I can't create one.

**Friction events**
- **BLOCKER**: No "+ Add milestone" UI. Cannot complete T3. Milestones only creatable via API (`POST /api/projects/:id/milestones`). This is the kind of gap that would generate an immediate support ticket from every single person who tries this tool.
- **Major**: "8 of 7 max" overflow on the seed data is also on my mind — looking at seed project earlier, I saw that a *locked* milestone somehow had more accepted items than its hard cap. If the Add path existed, I'd still be worried about cap semantics. But I can't even get to that problem.

**Delight events**
- None on this task.

---

## T4 — Add first 4 requirements (quick-add bulk)

**Given**: Assume milestones exist (per T3 workaround). First four requirements from CopyForge brief:

1. Seller signs up with Shopify OAuth
2. Seller uploads 3 brand-voice sample texts
3. System extracts voice fingerprint (tone, style, vocabulary)
4. Seller picks a product and generates description

**Observed flow**

I see the left 280px sidebar with "Requirements" header + count badge. Empty state says "No requirements yet." Bottom input: "Type title, press Enter" — exactly as described.

I type R1 title, press Enter. Row appears at top of list. Status dot = grey (draft, per status key). Priority defaults to — well, the stimulus doesn't tell me what priority defaults are set. I'll assume Must (or Should) as the default. Milestone = "Unassigned" section (no milestone).

I type R2, press Enter. Row appears. Same defaults.
I type R3, press Enter. Same.
I type R4, press Enter. Same.

Forty seconds, four reqs, clean. The Enter-to-commit rhythm is correct — it's the one thing that makes bulk-add feel native rather than form-heavy.

**But here's what's missing that bites**

- **No priority picker at quick-add**. All four go in at whatever default priority. I wanted R1, R2, R4 as Must and R3 as Must (all are foundational). If I had Should or Could reqs in the batch, I'd need to go edit each one to change priority. The Notion equivalent is a template with pre-set properties; here I'd need keyboard modifiers (Shift+Enter?) or inline syntax (`/must`) — neither exists.
- **No milestone assignment at quick-add**. Everything lands in "Unassigned" and I'll need to bulk-move. Except there's no bulk-move either (stimulus says "no multi-select / bulk actions"). So I have to open each one and set milestone.
- **No preview of what was just added** as a mini-toast. The row appears in the list, but if I'm rapid-fire typing four titles, I can't tell if there's a silent validation failure on one.

**The input behavior is actually pretty good**

The "disables while pending" note in the stimulus tells me there's proper optimistic/pessimistic handling. The title-only-then-refine pattern is the right pattern. It's just capped at title; I want title + priority + milestone as the baseline.

Clicks to add 4 reqs with priority + milestone set properly:
- 4 × (type title + Enter) = 4 Enters
- Then 4 × (click row, open detail, click priority dropdown, pick, click milestone dropdown, pick, close) ≈ 4 × 6 clicks = 24 clicks
- Total: ~28 interactions, ~2 minutes of clicking.

In Notion with a database template this would be: 4 × 3 clicks (new row, tab through preset template) ≈ 12 clicks. Notion wins on this mechanic by ~2× and that's a surprise given Notion usually loses on speed.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES — placeholder text is self-documenting. |
| Q2 — Will they find the right control? | YES — pinned at bottom of list column, visible by default. |
| Q3 — Will they know the action was correct? | YES — row appears in list. |
| Q4 — Will they recover if wrong? | PARTIAL — no undo on creation; you'd need to delete the req via detail pane. |

**Success + time**: Success for titles-only. ~40 seconds for four titles. Another ~2 minutes if I want priority + milestone set — so total ~3 minutes, mostly in the follow-up configuration loop.

**Sentiment**: 3 / 5. Quick-add works as promised. It just stops at title, when I wanted title + priority + milestone.

**Friction events**
- **Major**: Quick-add only takes title. I have to open each req individually to set priority + milestone. For a 10-req batch this is a lot of clicking.
- **Minor**: No undo / no "req created → click to configure" inline prompt. I have to find the new row and click it.
- **Minor**: No bulk actions downstream, so the "quick-add + then configure later" workflow compounds the first friction.

**Delight events**
- **Minor**: Enter commits. Input disables while pending. Small things done right.

---

## T5 — Flesh out remaining requirements + set priority + milestone

**Given**: Remaining reqs from the CopyForge brief — R5 LLM prompt composer (MUST, M1), R6 Google Ads 3 variants (MUST, M2), R7 abandoned-cart sequence (MUST, M2), R8 voice scorecard (SHOULD, M2), R9 Stripe $29/mo (MUST, M3), R10 guided onboarding (MUST, M3), R11 regenerate-with-feedback (SHOULD, M2), R12 export CSV (COULD, M3), R13 activity log (SHOULD, M3).

Nine more requirements to create + configure.

**Do**: For each, quick-add title → click row → open detail → set priority + milestone + description. Autosave.

**Observed flow (detail pane)**

The stimulus tells me the RequirementDetail pane has:
- Editable title (large, white, semibold)
- Status dropdown (6 visible options: Draft / Active / In Progress / In Review / Rejected / Archived — Accepted is hidden, reachable only via Lock flow)
- Close button
- Description label + 8-row textarea (plain, no rich text)
- Priority dropdown (Must / Should / Could / Won't)
- Milestone dropdown ("— none —" + milestones)
- Tags input (comma-separated)
- Dependencies section (READ-ONLY, no "Add" button)
- Lock panel (visible when req is review/accepted/rejected)
- Delete button (red, disabled if locked)

I type R5 title → Enter → click the row → detail pane slides in.

**Observations as I work through the batch**

- **Title edit is inline and the detail pane's H1**. Good pattern. I rename R5 from the quick-add title to its full statement.
- **Priority dropdown says "Must" title-case**. Phase 12.3 I flagged this — the landing page and shared view treat priority as "MUST" allcaps. Dropdown is "Must" title-case. Small inconsistency but I notice every time. Pick one.
- **Milestone dropdown** includes "— none —" + my three milestones. Fine. I pick M1 for R5.
- **Description textarea**: 8 rows, plain text. No bold/italic/lists/code blocks. No "@-mention" for linking. No slash commands. In 2026 this feels spartan. Notion would give me rich text; Linear would give me Markdown + slash; this gives me a `<textarea>`. For short titles it's fine; for anything requirements-shaped (acceptance criteria, user stories, examples) it's painful.
- **No AI drafting**. Phase 12.3 Q8: "zero AI-assist inside the app." I'd expect a "Generate description from title" button right next to the description label. The one feature that would let me bulk-flesh these nine reqs in two minutes instead of fifteen. Absent.
- **No "As a X, I want Y so that Z" template**. I wrote PRDs for ten years in a former life — I have that scaffolding in my bones. Here I get a blank 8-row textarea and I'm supposed to figure out my own format. Most PMs will create malformed, unreadable descriptions because there's no rubric.
- **No acceptance criteria list**. Not even a separate field, let alone a checkbox rubric ("Given X, When Y, Then Z"). For the MVP of a requirements tool, AC is a bedrock field. Its absence pushes me toward writing AC inside the description textarea, which makes the description unreadable.
- **No assignee / owner field**. Phase 12.3 I mentioned "I have exactly one contractor, I still want his name on the requirements he owns." Absent.
- **Autosaves on blur**. No explicit "Saved" timestamp or toast. I have to trust it. I'd want a tiny "Saved just now" indicator somewhere in the header — the stimulus doesn't show one.
- **Delete button at the bottom, red, single-click with ConfirmDialog per stimulus**. Confirmation dialog is fine; disabled-if-locked is good basic hygiene. This one's done correctly.
- **Dependencies section is READ-ONLY**. I can see outgoing/incoming if I had any, but no "+ Add dependency" button. The stimulus makes this explicit: creating edges requires an API call. We'll deal with this in T8.

**Rhythm for 9 reqs**

1. Type title → Enter (quick-add).
2. Click row (left sidebar).
3. Detail pane opens.
4. Edit title → enter the full statement (if needed).
5. Click priority dropdown → pick.
6. Click milestone dropdown → pick.
7. Click into description → type (or paste from my brief).
8. Close pane (or click next row; I think clicking next row keeps the pane open on that row).
9. Repeat.

~45–60 seconds per req × 9 = ~7–9 minutes. Feels slow but not broken. Would be 2× faster with AI-draft + template scaffolding.

**The priority-label inconsistency (flagging again)**

Phase 12.3 I said "small thing but I notice." Still noticing. Detail pane dropdown: "Must", "Should", "Could", "Won't" (title-case). Landing page: "MUST" allcaps. Shared view screenshot: "MUST" allcaps. Either everyone's MUST (allcaps as enforcement rhetoric — "this is law") or everyone's Must (title-case as a polite label). Pick one and ship it. Mixed casing across surfaces reads as an un-refactored codebase.

**Status lifecycle confusion (I flag this for T6)**

I'm still only at T5 but I notice the status dropdown shows 6 options and Accepted is "hidden, reachable only via Lock flow." So I can't just set status=Accepted via the dropdown. That's going to matter in T6.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | PARTIAL — no template/scaffolding for description; user-story format is unguided. |
| Q2 — Will they find the right control? | YES — priority, milestone, description, tags all present and where you'd expect. |
| Q3 — Will they know the action was correct? | PARTIAL — autosave has no visible confirmation; blur-to-save means I might close and not know if it saved. |
| Q4 — Will they recover if wrong? | PARTIAL — no undo, but fields are editable post-save. Delete button with confirm is fine. |

**Success + time**: Success. ~8 minutes for 9 reqs. Would be ~4 minutes with AI-draft and ~6 minutes with a user-story template.

**Sentiment**: 3 / 5. Fields are where I expect. Absences hurt: no AI-draft (major), no user-story template (minor-to-major), no acceptance criteria field (major), no assignee (minor), priority label inconsistency (minor), no save indicator (minor).

**Friction events**
- **Major**: No AI-draft button on description ("Generate from title"). Phase 12.3 Q8 verbatim: "zero AI-assist inside the app." The product's thesis is AI-human collaboration and there's no AI assist inside the editor.
- **Major**: No acceptance criteria field (separate from description). AC is the load-bearing primitive for any requirements tool; requirements without AC are wishes.
- **Minor**: No user-story template. Free-form description creates inconsistent quality across reqs.
- **Minor**: Priority casing inconsistent: "Must" (dropdown) vs "MUST" (landing / shared). Pick one.
- **Minor**: No autosave indicator ("Saved just now" / timestamp). Have to trust silent persistence.
- **Minor**: Plain textarea, no rich text, no slash commands, no @-mention. Feels spartan vs Notion / Linear baselines.
- **Minor**: No assignee field. Already flagged in Phase 12.3.

**Delight events**
- **Minor**: Delete button has proper ConfirmDialog and disabled-when-locked. Destructive-action hygiene is handled.
- **Minor**: Tags input (comma-separated) exists. Low-ceremony and easy — I can tag "voice", "ads", "email" across reqs.

---

## T6 — Change status on 2 requirements (plus 1 In Review)

**Given**: Mark R1 Accepted, R2 Accepted, R4 In Review.

**Do**: Open R1 detail → status dropdown → pick "Accepted" → verify.

**Observed flow**

I open R1. Status dropdown up top shows the 6 options per stimulus: Draft / Active / In Progress / In Review / Rejected / Archived.

**Wait — Accepted isn't in the dropdown.**

The stimulus says "Accepted is hidden, reachable only via Lock flow." That means I cannot simply say "this requirement is done" and mark it Accepted. I have to go through a Lock action, which requires first setting the req to Review or similar.

That is… a strong opinion. Let me trace the lifecycle: Draft → Active → In Progress → In Review → (Lock) → Accepted. The tool is trying to enforce a gated review before a req is "really" accepted. That is actually philosophically coherent with the scope-lock thesis — "accepted" means "locked against AI modification" means "approved for implementation, no more drift." Okay, I can respect the intent.

But discoverability is ass. Nothing in the dropdown tells me why Accepted isn't there. I'd expect at minimum a greyed-out "Accepted (requires Lock)" option, or a tooltip on the dropdown explaining the lifecycle.

**Walking through the Lock flow**

Stimulus says the ReqLockPanel appears in the detail pane with a "lock/unlock button (button only when req is in status=review/accepted/rejected)." So to Accept R1, I must:

1. Open R1.
2. Change status to "In Review."
3. Scroll down to ReqLockPanel.
4. Click Lock.
5. Status flips to Accepted.

That's a 5-step dance for "mark this done." Three extra clicks compared to a single-click status change. For a requirements tool where Accepted is by far the most frequent terminal status, this is heavy.

**Also note**: stimulus `_notes.md` issue-002 says "Status selector in requirement_detail shows 'Draft' for accepted requirement." So there's a known bug where even after Accepting, the dropdown mis-labels the state. If I happen to see that while double-checking my work, I'll lose trust fast.

**Executing for R1, R2**

Lock flow × 2. ~30 seconds per req. Works. Items turn green (Accepted status color per key).

**Executing for R4 (In Review)**

This one's simpler. Open R4, change dropdown to "In Review." Indigo dot. Done. No Lock step required because In Review is a regular dropdown option.

**List view update**

Stimulus says list updates via standard React state; color dots should change in real time. I'll assume they do.

**Status semantics (the 7 statuses)**

- Draft (grey #64748B) — initial state, self-explanatory.
- Active (violet) — "being worked on" per key. Fine but overlaps with In Progress.
- In Progress (amber) — also "being worked on", more specifically in-flight coding per key.
- In Review (indigo) — awaiting review before lock. Clear.
- Accepted (green) — locked in scope. Hidden from dropdown.
- Rejected (red) — decided not to do. Clear.
- Archived (dark) — hidden from active work. Clear.

**Active vs In Progress distinction**: weak. "Active" and "In Progress" both mean "somebody is touching this." If the intent is "Active = claimed/assigned, In Progress = coding is live" then label them accordingly. As-is, I'll just pick one arbitrarily. Two statuses for the same semantic space is bad enum design.

**No confirmation on Rejected**: setting status=Rejected is a destructive-ish decision (product direction commitment). I'd expect a "Are you sure? This removes the req from active work" dialog, or at least a text field for the "why rejected" reason (for the decision context Aria mentioned about "rejected status stores decision context" in a past conversation). The stimulus doesn't describe a confirmation on Rejected.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | PARTIAL — status dropdown hides Accepted without explanation. User discovers the Lock-gate by trial and error. |
| Q2 — Will they find the right control? | PARTIAL — Lock panel is lower on the detail pane, requires scrolling past Priority/Milestone/Tags/Dependencies. |
| Q3 — Will they know the action was correct? | PARTIAL — stimulus has a known bug (issue-002) where Accepted reqs display "Draft" in the dropdown. Breaks trust. |
| Q4 — Will they recover if wrong? | PARTIAL — Unlock path exists but is similarly buried in kebab menus; destructive consequences flagged in T9. |

**Success + time**: Success. ~90 seconds total for 3 status changes (60s for 2 Lock flows + 30s for In Review). Would be 15 seconds if Accepted were a direct dropdown option. So the gating adds ~75s of friction per Accept.

**Sentiment**: 3 / 5. The Lock-gate philosophy is defensible. The execution is clunky: hidden dropdown option, no tooltip, known display bug, Active/In-Progress enum redundancy.

**Friction events**
- **Major**: Accepted is hidden from status dropdown without explanation. First-time user cannot mark anything Accepted via the obvious path.
- **Major**: Known bug (issue-002): accepted req's dropdown shows "Draft." Would destroy trust if a user noticed it post-acceptance.
- **Minor**: Active vs In Progress enum redundancy. Two labels for one semantic.
- **Minor**: No confirmation / reason-field on Rejected. A rejected req is a product-direction decision; it should capture the why.
- **Minor**: Lock panel requires scrolling past Priority / Milestone / Tags / Dependencies. The flow's load-bearing step is the lowest-priority-visually element.

**Delight events**
- **Minor**: Status colors are distinct enough (grey / violet / amber / indigo / green / red / dark) to be readable at a glance in the list view.
- **Minor**: The Lock-gate concept itself is philosophically aligned with the scope-lock thesis. If the execution got fixed, the gate-before-Accept primitive would be a net win.

---

## T7 — Switch to graph view; interpret connectivity

**Given**: Switch from list to graph view on CopyForge project. Interpret what's there. Find specific reqs.

**Do**: Click the view toggle.

**Observed flow**

Toggle is in top bar (top-right area), labeled "List" / "Graph" with List default-selected. I click "Graph."

Center flex-1 now shows Cytoscape.js force-directed layout. The right 400px is the RequirementDetail pane (same as list view, shown when a node is selected; empty state otherwise).

**First visual impression**

(This is where I light up. Phase 12.3 Q3: "Oh — okay, now we're talking.")

A constellation of colored circles connected by grey edges, arranged by the force-directed algorithm. My CopyForge reqs are ~13 nodes. With my 5 dependencies (once I create them in T8), there should be a cluster around R5 (the prompt composer, which blocks R6, R7, R11) and a chain R2 → R3 → R4. R10 has three incoming deps (R1, R2, R4) so it should cluster with them.

**But wait — in T7 I haven't created the dependencies yet.** Right now the graph is thirteen orphan dots. No edges. Thirteen circles scattered pseudo-randomly across the viewport, some lined up at the bottom as a horizontal row because cose-layout dumps isolated nodes somewhere predictable.

Hmm. So my first impression of the graph is: a field of dots. Which, without context, reads as low-signal. I need to create the edges first to make the graph interesting. Noted — graph utility is edge-proportional, and the default state of a fresh project is all-orphans. Onboarding problem: first-time graph view for a new project has nothing to show.

**Let me mentally simulate the populated graph after T8**

After I create the 5 CopyForge dependencies:
- R3 depends on R2 (voice fingerprint ← upload samples)
- R4 depends on R3 (generate ← fingerprint)
- R5 blocks R6, R7, R11 (prompt composer → all generation types)
- R6 depends on R5 (ads ← composer)
- R10 depends on R1 + R2 + R4 (onboarding wizard ← signup, upload, first-gen)

Would produce a connected subgraph around R5 (prompt composer) as a hub with outgoing edges to R6/R7/R11. A short chain R2 → R3 → R4. R10 as an aggregator pulling R1/R2/R4. R8, R9, R12, R13 orphans.

**What works without a legend**

- Node size hints at connectivity: I can see which req is the most-connected (R5 becomes a visible hub because size = 16 + edgeCount × 6).
- Node color = status, which for a fresh project is mostly grey (Draft). Once R1/R2 are Accepted (green) and R4 is In Review (indigo) from T6, there's visible variety.
- Edge color hints at type: red = blocks, indigo = depends_on, grey = relates_to. But… without a legend, I'd have to infer these by hovering or by trial.

**What's confusing without a legend**

- **Edge differentiation requires a legend**: red / indigo / violet / grey / red-dashed. Six edge types. The stimulus explicitly notes "[MISSING]: No legend for edge colors/types." My Phase 12.3 Q3 complaint stands: "I can't tell 'blocks' from 'relates-to' from 'depends-on.'" Yes, the stylings are different once I look closely, but without a legend I have to hover and squint.
- **Node color = status**: I'd read the colors if I had the key. Without the legend, I'd guess grey=default, red=bad, green=good, but I wouldn't know "indigo = In Review" without reverse-engineering.
- **Orphan row at the bottom**: the stimulus bundle has this in its "known issues" — 10+ disconnected nodes form a horizontal line reading as debug overlay. My Phase 12.3 Q3 complaint literally: "the bottom fifth of the viewport is a long horizontal row of orphan dots with no edges, probably unconnected requirements, and it reads as visual noise, almost like a footer debug-dump." Same reaction here. For CopyForge specifically with 4 orphans (R8, R9, R12, R13), the debug-overlay effect is less bad than megaProduct's 10+ orphans, but still reads as "things the algorithm gave up on."

**Finding a specific req by node**

To find R5 (prompt composer) in the graph:

- If I remember it's a hub, I look for the biggest node. Once edges exist, this works.
- If I don't remember, I need to read labels on each node (labels are below, 11px, slate-200). With 13 nodes I can scan in ~10 seconds. With 30+ nodes this becomes a "where's Waldo" problem.
- **No search / "jump to node"**: stimulus confirms [MISSING]. No Cmd+K, no jump-to. Problematic at scale.

**Pan, zoom, drag**

- Stimulus says "no zoom/pan controls visible; mouse-drag and wheel-zoom work via cytoscape defaults." So no "fit to view" button, no reset-zoom, no mini-map. Acceptable for 13 nodes, painful at 50+.
- Clicking a node selects it and populates the detail pane. That works.

**H1 signal: would I prefer graph as primary?**

Phase 12.3 Q18 I said "[c] Both equally — graph for dependency traversal and scope awareness, list for editing and reading flat content." Same answer.

Specifically: I would use graph as the thinking surface and list as the editing surface. Right now I can edit in the graph view too (click node → detail pane), but I wouldn't — list view's left sidebar is denser and I can scan 20 reqs faster in list than by rotating through the graph. Graph is for traversal (dependency questions, blocked-by), list is for authoring.

**Where graph DELIGHTS**

- Force-directed clustering: once I have edges, clusters form organically around hubs (R5). I literally cannot get this in Notion. I currently hand-draw it in Mermaid. This tool replaces my Mermaid workflow if the graph gets a few fixes.
- Node size encoding connectivity: the hub jumps out visually.

**Where graph DISAPPOINTS**

- Orphan row at bottom (flagged).
- No legend (flagged).
- No filter ("show only blocked", "hide won't", "show only milestone M2") (flagged — stimulus confirms [MISSING]).
- No layout alternatives (hierarchical, swimlane). Phase 12.3 Q20 I said "A hierarchical — projects above milestones above requirements is how I'd draw it in Mermaid anyway, and it shows dependency direction clearly." This tool has one layout: force-directed. That's limiting.
- No saved viewports, no "fit selection."

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | PARTIAL — toggle is obvious; what to DO in graph view is less clear without a legend or tutorial. |
| Q2 — Will they find the right control? | YES for view switch. PARTIAL for interactions (no right-click, no search, no filter). |
| Q3 — Will they know the action was correct? | YES for view switch. Clicking a node selects and populates detail pane. |
| Q4 — Will they recover if wrong? | YES — toggle back to list. |

**Success + time**: Success for view switch (~3 seconds). Success for finding R5 node (~10 seconds, once edges exist). Interpretation quality low without legend.

**Sentiment**: 4 / 5. The graph view is the single most exciting feature in this tool for me — it's what I've been drawing manually in Mermaid for two years and here it is, live and interactive. The rough edges (orphan row, no legend, no filter) pull it down from 5 to 4.

**Friction events**
- **Major**: No legend for node colors (status) or edge colors/types. User must hover-infer or experiment.
- **Major**: Orphan row at the bottom of viewport reads as debug overlay. Should be a collapsible "Unconnected" group, or filtered-out by default with a "show orphans" toggle.
- **Minor**: No filter bar ("show only blocked", "hide won't"). Would dramatically improve dependency-traversal tasks.
- **Minor**: No layout alternatives (hierarchical would be my first pick for dependency direction).
- **Minor**: No search / jump-to-node. Scales badly past ~20 nodes.
- **Minor**: No "fit to view" or mini-map. Acceptable at small scale.

**Delight events**
- **Major**: Force-directed clustering around hubs — this is what I've been hand-drawing in Mermaid for two years. Seeing it live and interactive in my requirements tool replaces that workflow in one move.
- **Minor**: Node size encodes connectivity. Hub nodes visibly larger. Good use of preattentive channels.
- **Minor**: Different edge colors (red / indigo / violet / grey) even without a legend communicate *some* information. Better than monochrome edges. Would be much better with a legend.

**Key H1 signal**: **Not graph-as-primary for authoring, YES graph-as-primary for thinking.** I'd want a flow where I open a project and the graph is my default-landing view when I want to traverse dependencies ("what's blocked?"), but the list is the default when I'm adding/editing reqs. The current default (list) is correct for authoring. A graph-first default would be correct for reviewing. Ideally the tool remembers my last-used view per project. Stimulus doesn't mention per-project view memory.

---

## T8 — Create 3-5 dependencies (edges)

**Given**: CopyForge has 5 dependencies to create:
1. R3 depends on R2
2. R4 depends on R3
3. R5 blocks R6, R7, R11
4. R6 depends on R5
5. R10 depends on R1, R2, R4

That's actually more like 7–8 edges depending on how you count "R5 blocks R6, R7, R11" (3 edges) and "R10 depends on R1, R2, R4" (3 edges). Total: ~8 edges.

**Do**: Determine how to add a dependency.

**Attempt 1: Drag-to-connect in graph view**

I'm the graph-first persona. My mental model is Mermaid. Mermaid has a text syntax (`A --> B`) but tools like Miro, Whimsical, and Lucidchart let you drag from one node to another to create an edge. Given this tool has Cytoscape.js, I assume drag-to-connect is wired up.

I hover over R2 in the graph view. Cursor… probably remains default. I click-drag from R2 toward R3.

**Nothing happens.** The drag moves the node's position in the layout (cytoscape default behavior is "drag repositions"), but there's no edge being drawn, no affordance like a connection handle or a "+" on the node edge, no snap-line.

Let me try from a different starting point: hover, see if a connector handle appears at the edge of the node. No handle. Stimulus explicitly confirms: "[MISSING]: No drag-to-connect affordance for creating new edges."

Okay. Drag-to-connect is not implemented. **Major friction event** for me specifically, because my mental model is drawing edges on a canvas.

**Attempt 2: Right-click context menu**

In Figma, Miro, and Lucidchart, right-clicking a node gives "Connect to…" as a context menu option. I right-click R2.

**Nothing.** Stimulus says "[MISSING]: No right-click context menu on nodes/edges." Confirmed.

**Attempt 3: Detail pane — "Add dependency" button**

I click R2 to open its detail pane. Scroll down to the Dependencies section. The section is READ-ONLY (stimulus explicit). No "+ Add dependency" button. No inline edit. If R2 has no outgoing/incoming edges, the section is "hidden entirely."

**Nothing.**

**Attempt 4: Kebab menus**

Top-right kebab on the project detail has "Export…" / "Share…" only. No "Add dependency." Milestone kebabs have Lock/Unlock only. No help.

**Attempt 5: API / CLI (the engineer escape hatch)**

I'm ex-Python. I know there must be a `POST /api/projects/:id/edges` endpoint because the DB schema clearly has edges (the stimulus confirms edges CRUD routes exist). I could open devtools, inspect cookies, craft a curl, and create 8 edges via API.

But: **I am doing this as a user, not an engineer.** First-run, no API docs page exposed (stimulus confirms [MISSING routes] include no `/cli / /api / /integrations`). Even if I could infer the endpoint, there's no public API docs. I'd be reverse-engineering a network tab.

**This is a BLOCKER for a normal user.** For Aria specifically, I might hack it as an engineer would, but I'd be furious at the tool for making me.

**The deep irony**

This tool's entire thesis is graph-of-requirements as the enforcement primitive. The scope-lock hooks generated for Claude Code depend on the dependency graph being accurate. And there is no UI path to create an edge. The load-bearing primitive of the product is API-only.

From the stimulus "[MISSING]": "Creating dependencies is only possible via API — there is no web UI to create edges." This is a candid acknowledgment in the product team's own stimulus doc. They know.

I'd flag this as the single biggest execution-vs-vision gap.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | NO — no affordance anywhere. Mental model (drag-to-connect) fails. |
| Q2 — Will they find the right control? | NO — it does not exist. |
| Q3 — Will they know the action was correct? | N/A. |
| Q4 — Will they recover if wrong? | N/A. |

**Success + time**: BLOCKER. 2–3 minutes of attempted actions with no result. I'd escalate.

**Sentiment**: 1 / 5. The core graph primitive is API-only. This is the tool's biggest gap.

**Friction events**
- **BLOCKER**: No drag-to-connect. I'm the first persona to try this — my Phase 12.3 mental model is graph-first, I naturally try to draw an edge. Cannot. Multi-finding: (a) mental-model mismatch, (b) load-bearing feature is API-only, (c) the scope-lock thesis depends on edges being authored.
- **BLOCKER**: No right-click context menu, no "+ Add dependency" button in detail pane, no form anywhere. Every attempted path fails.
- **Major** (derived): because I can't create edges, T9 (find blocked) degrades — there are no blocked reqs to find.

**Delight events**
- None on this task.

**Workaround**

In real life:
- As an engineer: I'd open devtools, inspect POST requests, and curl edges via API. ~10 minutes for setup, then ~30 seconds per edge. Viable but absurd.
- As a non-engineer founder (the target user): I'd email support and probably churn before getting a response.

For this walkthrough, I'll assume the 8 edges get created (via the imaginary API dance) so T9 has something to find.

---

## T9 — Find blocked requirements

**Given**: "Which of my CopyForge requirements are blocked by an upstream unfinished one?"

With the 8 edges magically created, the structure is:
- R5 (prompt composer) blocks R6, R7, R11 → R6, R7, R11 are blocked IF R5 is unfinished.
- R3 depends on R2 → R3 blocked if R2 unfinished.
- R4 depends on R3 → R4 blocked if R3 unfinished.
- R6 depends on R5 → R6 blocked if R5 unfinished.
- R10 depends on R1+R2+R4 → R10 blocked if any are unfinished.

So "blocked by unfinished" depends on status of upstream. R1 and R2 are Accepted (from T6). R4 is In Review. Everyone else Draft.

**Reqs currently blocked (by Draft / In Review upstream)**:
- R3 blocked? R2 is Accepted → no, R3 is unblocked.
- R4 blocked? R3 is Draft → yes, R4 is blocked by R3.
- R6 blocked? R5 is Draft → yes.
- R7 blocked? R5 is Draft → yes.
- R11 blocked? R5 is Draft → yes.
- R10 blocked? R1 Accepted, R2 Accepted, R4 In Review (not Accepted) → yes, blocked by R4.

So: R4, R6, R7, R10, R11 are blocked.

**Attempt via list view**

I scan the left sidebar. Each row has colored status dot, title, and 🔒 amber icon if locked. There's no "blocked by" column, no filter chip "Show blocked," no visual indicator per row indicating upstream state.

Phase 12.3 Q5: "the list doesn't give me a 'blocked-by' column or a filter — I'd have to mentally trace." Same here. List view fails to answer this question. I'd have to open each req and read the Dependencies section to see incoming edges, then check each upstream req's status. Tedious, error-prone, doesn't scale.

**Attempt via graph view**

I switch to graph. Now I can *visually* trace edges. The blocks-edges are red (per stimulus edge color key). I can follow red arrows out of R5 to R6, R7, R11. I can follow depends-on arrows (indigo) from R3 to R4, from R5 to R6, from R1/R2/R4 to R10.

But crucially: **the graph doesn't visually distinguish "this req is blocked right now" from "this req is in a chain with no current blocker"**. The edge is there regardless of upstream status. I'd have to:
1. Identify upstream reqs visually (follow arrows backward).
2. Check their status color.
3. If status != Accepted, mark the downstream as currently blocked.

That's manual traversal. Not automated. For 8 edges it's ~30 seconds of looking; for 50 edges it's unsustainable.

**What I'd want**

- **A filter chip: "Show only blocked"** on the milestone header — highlights reqs whose upstream dependencies are not all Accepted.
- **On-hover highlight**: clicking or hovering a node should dim everything not in its upstream/downstream subgraph. Phase 12.3 Q19 verbatim: "highlighting blocked subgraphs on hover would fix 80% of it."
- **In list view: a "blocked" badge per row**, grey pill saying "blocked by R5."
- **In detail pane: a "⚠ Blocked by R5 (Draft)" notice at the top**, above the title, red if any upstream is Draft/Rejected.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | PARTIAL — user knows the goal but has to guess how to answer it. |
| Q2 — Will they find the right control? | NO in list view. PARTIAL in graph (visual but manual). |
| Q3 — Will they know the action was correct? | PARTIAL — after manual traversal, user can be confident, but audit trail is mental. |
| Q4 — Will they recover if wrong? | YES — no destructive action. |

**Success + time**: Partial success via graph view with manual traversal, ~60 seconds for 8 edges. Fails gracefully in list view. Would be <5 seconds with a "Show blocked" filter.

**Sentiment**: 2 / 5. The data is all there, the UI doesn't surface it.

**Friction events**
- **Major**: No "Show blocked" filter in either view. The single most useful dependency-traversal query has no native affordance.
- **Major**: No on-hover subgraph highlight. Clicking a node selects it for editing, but doesn't dim the rest of the graph to show its neighborhood.
- **Minor**: List view has no "blocked-by" column / badge per row. Phase 12.3 complaint reiterated.
- **Minor**: Detail pane has Dependencies section but doesn't interpret upstream status. Just shows edges, not whether they're resolved.

**Delight events**
- **Minor**: Edge colors (red = blocks) at least exist, so visual traversal is faster than undifferentiated edges. Necessary but not sufficient.

---

## T10 — Share project via guest link

**Given**: I want to share CopyForge with my co-founder (non-technical, marketing background) before Monday so she can sanity-check the product direction.

**Do**: Locate share / guest-link feature. Generate link. Imagine co-founder's reaction.

**Observed flow**

Top-right kebab menu has "Export…" and "Share…". I click "Share…" — drawer slides in from the right (512px wide). Tab header is "Export" / "Share" — I'm on Share.

**Share tab content** (per stimulus):
- Label "View scope for new link"
- Select dropdown with two options:
  - "Locked only — accepted + rejected from locked milestones"
  - "All with status (except archived)"
- Primary button "Create guest link"
- List of existing links (none yet, empty state: "No guest links yet.")

I pick "All with status (except archived)" because my CopyForge data has no locked milestones yet. Click "Create guest link."

A URL appears in the list. Mono font, violet-300, with "Copy" and "Revoke" buttons. I copy.

**Now I open the shared_project view mentally**

Stimulus says guest view (`/shared/:slug`):

- Header: "SHARED PROJECT" uppercase mini-label, H1 project name, "Shared by {ownerName}"
- Progress section: "{N} of {N} accepted" counter + progress bar (green) + percentage
- Requirements grouped by milestone, each row: status dot + title + priority badge + status badge (full pill) + link count
- "No milestone" section for orphans
- Footer: "Powered by megaProduct"

**Imagined co-founder reaction**

My co-founder opens the link. She sees:
- Title: "CopyForge"
- "Shared by Aria"
- Progress bar: "2 of 13 accepted, 15%" — wait, this includes all reqs. With R1, R2 Accepted out of 13 total.
- Milestones: M1 has R1, R2, R3, R4, R5. M2 has R6, R7, R8, R11. M3 has R9, R10, R12, R13.
- Within each milestone: rows with status dots and priority badges.

She scrolls. She can tell we're 15% done on paper. She can tell which reqs are Accepted (green) vs Draft (grey) vs In Review (indigo). She can read titles.

**What works for her**

- Clean, stripped-down view. No kebab menus, no padlock icons, no edit affordances. She won't accidentally break anything.
- Groupings by milestone make it scannable. She thinks in "phases," and milestones are phases.
- Priority badges (MUST / SHOULD / COULD / WON'T) communicate "what matters when." For a marketing-brained co-founder, MUST > SHOULD is understandable.
- She can read it in 60 seconds.

**What doesn't work for her**

- **No "last updated" timestamp**. Phase 12.3 Q6 verbatim: "a timeline or 'last updated' column would turn this from a snapshot into a velocity signal." She can see the current state but not whether anything moved this week. For Monday's check-in that means "where did we move since last time" is not answerable from the share view — I'd have to re-tell her manually.
- **No comments / ask-a-question CTA**. She can't leave an async comment on "R7: 3-email abandoned-cart sequence" saying "should the third email offer a discount?" She'd have to Slack me. Which defeats half the purpose of the share — async asynchronous collaboration is impossible.
- **No stakeholder identification**. The link is fully anonymous. If I share the same link with my co-founder AND my advisor, I can't tell who viewed when. "Shared by Aria" is static on the page. "Last viewed by" is absent.
- **No request-to-edit**. She can't flag "this req is wrong" without opening Slack.
- **"Powered by megaProduct" footer**. Fine, but the brand name "megaProduct" reads like a placeholder (per my Q12 in Phase 12.3). An investor or serious stakeholder seeing this footer might think "is this a real product?" If the tool rebrands to "ScopeLock" or "Leash" (my suggestions), the footer gains weight.

**Compared to my current share workflow**

Currently: I export my Mermaid diagram as SVG, paste into a Notion page, add a bullet list of reqs with priorities, Slack my co-founder the Notion link. That's ~10 minutes of manual work every week. This guest link replaces that in one click.

**Net verdict**: Phase 12.3 I said "solves 80% of the share pain tbh." Same here. The remaining 20% is the activity feed / last-updated / comment surface. Fix those three and it's portfolio-quality for B2B PMs.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES — kebab → Share is obvious. |
| Q2 — Will they find the right control? | YES. |
| Q3 — Will they know the action was correct? | YES — link appears, copy button, can preview. |
| Q4 — Will they recover if wrong? | YES — Revoke button with ConfirmDialog. |

**Success + time**: Success. ~30 seconds to create + copy link. Stakeholder view loads clean.

**Sentiment**: 4 / 5. This is the single most finished feature I've touched so far. The gaps (no timestamps, no comments, no read-receipts) are adjacent features, not gaps in the core.

**Friction events**
- **Minor**: No "last updated" timestamp per req on shared view. Limits usefulness for weekly velocity conversations.
- **Minor**: No comment / ask-a-question from stakeholder side. Blocks async collaboration.
- **Minor**: No stakeholder identification (read receipts, viewer log). Link is anonymous.
- **Minor**: No expiration / password / per-user tier on link settings. For a public share this is fine. For "share with investor X only" this is a gap.

**Delight events**
- **Major**: The shared view itself is clean, stripped-down, and stakeholder-ready. Progress bar + milestone groupings + priority/status badges communicate state at a glance. No padlocks, no kebabs, no jargon surfaced.
- **Minor**: The two scope options ("Locked only" vs "All with status except archived") is a tasteful dual affordance — lets me share the stable set (for investor-grade audiences) or the full current state (for weekly co-founder sync).
- **Minor**: The drawer UX for share/export is correct. Shoves the complexity off to the side while keeping me in the project context.

---

## T11 — Assign / comment on a requirement

**Given**: Assign R4 to my contractor, leave a comment asking him to prioritize voice-quality review.

**Do**: Open R4 detail → look for assignee field → look for comment thread.

**Observed flow**

I open R4. Detail pane shows title, status dropdown, description textarea, priority dropdown, milestone dropdown, tags input, dependencies section (read-only), lock panel, delete button.

**No assignee field. No owner field. No comment thread.**

Stimulus confirms: [MISSING] "No assignee field (no 'Owner' / 'Reviewer')", "No comment thread", "No activity feed / audit log."

**My reaction**

I have exactly one contractor. I don't need a team-picker with roles and permissions; I need a single-name text field or a dropdown with a single "Assignee" slot. That's the minimum for a tool that claims to coordinate my AI-assisted development workflow.

Phase 12.3 Q8 I flagged this verbatim: "I have exactly one contractor, I still want his name on the requirements he owns." Unaddressed.

Workaround: I'd put his name in the **Tags** field ("tags: dmitri, voice-quality"). That works but it's a hack. Tags are for semantic grouping, not ownership. And I'd lose the semantic of "assignee" vs "observer" vs "reviewer" — all collapse into tags.

**Comment thread**

Not present. Workaround: I'd write "TODO dmitri: prioritize voice-quality review subjective pass" into the **description** textarea. But that pollutes the requirement's spec with per-person notes.

**Or**: I Slack my contractor. Which is what I do today. This tool adds zero value for that communication layer.

**Impact on my workflow**

This is Sprint B territory per the stimulus, I'm told. Features not yet shipped. But the pain is real today. Assignee is a minimum-viable primitive for coordinating with even one person; comments are the minimum for async context. Their absence means:
- I cannot treat a requirement as a "ticket" I assign.
- I cannot leave per-req async notes for my contractor.
- The tool is for me-only until these ship.

**Change to WTP / Sean Ellis?**

Phase 12.3 I was [a] Very disappointed at $40–$80 WTP. The absence of assignee/comments was known to me then — I flagged it in Q8 and Q14 — and I still said [a]. So it doesn't move me from [a] to [b] on its own. BUT it's a Sprint-B feature in roadmap terms; I priced my [a] at $40/mo assuming the tool gets there. If these don't ship, my willingness to commit erodes. Holding at [a] for now, because my Phase 12.3 WTP and Sean Ellis were priced for the roadmap trajectory, not the current state.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | N/A — feature doesn't exist. User looks and confirms absence. |
| Q2 — Will they find the right control? | NO. |
| Q3 — Will they know the action was correct? | N/A. |
| Q4 — Will they recover if wrong? | N/A. |

**Success + time**: Fail gracefully. ~20 seconds to scan the detail pane and confirm absence.

**Sentiment**: 2 / 5. Absence is expected (per Phase 12.3) but still painful.

**Friction events**
- **Major**: No assignee field. Minimum-viable ownership surface for a team-of-two is missing.
- **Major**: No comment thread. Async per-req communication impossible.
- **Minor** (derived): Tags field absorbs ownership semantics as a hack — muddies the tag vocabulary.

**Delight events**
- None on this task.

---

## T12 — Export / CLI / external integration

**Given**: I want to use this tool from Claude Desktop. I ask Claude, "Show me all MUSTs not yet accepted in v1 of CopyForge." Also I want to generate a CLAUDE.md my contractor can drop into his Cursor workspace.

**Do**: Locate export, MCP, CLI, integrations.

**Observed flow**

**Export**

Kebab menu → "Export…" → drawer with "Export" / "Share" tabs.

Export tab: Format radio group (4 options):
1. CLAUDE.md — "For Claude Code projects"
2. .cursorrules — "For Cursor IDE"
3. AGENTS.md — "Generic agent guidance"
4. hook config (JSON) — "Claude Code / Cursor hooks" → `hooks.json`

Preview below. Copy + Download buttons.

**This is actually well-targeted.** The export formats are specifically for the AI-coding stack my contractor uses. CLAUDE.md and .cursorrules are the right primitives. The hook config (JSON) is the ENFORCEMENT LAYER THE LANDING PROMISED. I click through each format to see the preview.

The CLAUDE.md preview presumably renders my 13 CopyForge reqs as markdown sections with priorities and milestones. Useful — I can download this and commit it to my contractor's repo as a single source of truth.

The hook config (JSON) presumably exports a Claude Code / Cursor hook config that, when installed, blocks the AI from modifying files outside the scope defined by my locked reqs. This is the promise from the landing page materializing in product. If it works end-to-end, this is the hero feature.

**But — no MCP**

I look for an MCP endpoint. MCP (Model Context Protocol) is what Claude Desktop uses to talk to services. If this tool exposed an MCP server, I could do exactly what I wrote above — "Show me all MUSTs not yet accepted in v1 of CopyForge" — in Claude Desktop chat, without clicking into the UI.

Phase 12.3 Q8 I said verbatim: "A MCP/API for me to query from Claude Desktop — I talk to Claude more than I click UIs." Phase 12.3 Q14: "(2) MCP integration so I can query the graph from Claude Desktop conversationally."

**Nowhere in the stimulus do I see an MCP server.** Stimulus confirms: "Routes DO NOT exist for: MCP server."

This is a **MAJOR** absence for me. Tana has MCP. Pathmode has a CLI + GitHub Action. This tool — which is specifically aimed at AI-native workflows — doesn't have an MCP server. That's… surprising. The export formats are beautifully targeted at Claude Code / Cursor, but the *live-query* surface is missing.

**No CLI**

Stimulus confirms: no `/cli` route, no CLI mentioned anywhere in the stimulus. I'd want `scopelock list --priority must --milestone v1 --status '!accepted'` to replace the UI query. Absent.

**No Linear / Jira / Notion push**

Only file download. No "push to Linear" button. No Jira. No Notion. My contractor lives in Linear (per Phase 12.3 Q14). Without a Linear integration, I'd need to manually copy reqs into Linear issues. That's a ~30 minute weekly task.

**No activity feed anywhere**

The most damning absence. Phase 12.3 Q8 — my single most-quoted sentence from the entire 12.3 interview: *"I want a tab in this tool that says 'This week: AI attempted 14 edits, 2 blocked by scope lock, 12 accepted.' That's the dashboard that makes the enforcement real."*

Nowhere in this tool is that tab. The hooks export is the enforcement *primitive* but there's no *telemetry* that tells me if the enforcement is working. I'd export the hook config, my contractor would install it, Claude Code would (presumably) start blocking out-of-scope changes — and I'd have no signal in this tool telling me it happened.

**The enforcement promise has no feedback loop in the UI.**

Stimulus confirms: [MISSING] No activity feed / audit log on reqs, no comments, no CLI telemetry or sync endpoints, no MCP. The entire enforcement-feedback story is absent from the product.

Phase 12.3 Q25 I said: "Second concern: the Activity feed / enforcement feedback isn't visible in what I saw, and without it the scope-lock is a marketing claim I can't verify in product." Unchanged.

**The MCP and Activity Feed are the pivotal missing features for me.** The hooks export is great. But without MCP (to query) and without Activity feed (to verify enforcement), the tool is shipping the promise half-made.

**Cognitive walkthrough**

| Q | Answer |
|---|---|
| Q1 — Will the user know what to do? | YES for Export. NO for MCP/CLI (user looks, doesn't find). |
| Q2 — Will they find the right control? | YES for Export. NO for MCP/CLI/integrations. |
| Q3 — Will they know the action was correct? | YES for Export (preview + copy works). N/A for MCP/CLI. |
| Q4 — Will they recover if wrong? | YES for Export (revoke share link pattern exists; export is non-destructive). |

**Success + time**: Success for Export (~60 seconds to try each format). Fail for MCP / CLI / integrations / activity feed (~2 minutes of looking and not finding).

**Sentiment**: 3 / 5. Export is done well. Everything else is missing. Weighted by my workflow, the missing pieces are heavier than the present one.

**Friction events**
- **MAJOR**: No MCP server. The "query graph from Claude Desktop" gap. Phase 12.3 Q8 explicit request. Tana has it. Absence here is the pivotal missing feature for an AI-native workflow.
- **MAJOR**: No Activity feed / enforcement telemetry. The "AI attempted 14 edits, 2 blocked" dashboard. The enforcement promise has no UI feedback loop. Phase 12.3 Q25 verbatim concern.
- **Major**: No CLI. No `scopelock list …` command.
- **Major**: No Linear / Jira / Notion push. My contractor lives in Linear; I have to manually copy reqs.
- **Minor**: Export drawer only has 4 file formats. No API key visible, no webhook, no scheduled export, no customization.

**Delight events**
- **Major**: Export formats are precisely targeted at the Claude Code / Cursor stack. CLAUDE.md + .cursorrules + hooks.json — these are the exact primitives my contractor's stack consumes. This is the hero feature of Export.
- **Minor**: Drawer UX with live preview below the radio is clean. I can see what I'm about to download without committing.
- **Minor**: hook config (JSON) export is the enforcement layer the landing promised. If it works end-to-end in my contractor's IDE, this is the value prop shipping.

---

## Post-session PS1–PS9

### PS1 — Overall task experience

| Dimension | Rating (1–5) | Note |
|---|---|---|
| Ease of use | 3 | Fields are where I expect them when they exist; too many don't exist. |
| Speed to complete | 3 | Each task either worked quickly or hit a hard wall. Median fine; tails bad. |
| Confidence in the result | 3 | No autosave confirmation and a known "Draft shown for accepted" bug erode trust. |
| Trust that the tool is ready for my workflow | 2 | T3 blocker, T8 blocker, T12 MCP/activity-feed absence, no trust/company page. Not ready — but the bones are right and I'd use it if these fix. |

### PS2 — Would you use this tomorrow?

**Maybe.**

I'd use it for the graph view (replaces my Mermaid), for the guest link (replaces my weekly Notion dance), and for the hook config export (the enforcement layer I've been hand-building). But the T3 + T8 blockers (no Add Milestone UI, no edge-creation UI) mean the tool is authoring-incomplete right now. If I can work around by hitting the API (I can, as ex-eng; my Boston founder friends largely can't), then yes, tomorrow. If I have to wait for the UI to fix, no — I'd stick with Mermaid + Notion until it ships.

### PS3 — Top 3 persisting frictions

1. **Drag-to-connect / edge creation UI missing (T8)**. The graph is the product's thesis and the load-bearing primitive is API-only. This is a BLOCKER. Every graph tool I've ever used supports drag-to-connect. First-persona-to-try-it finds it absent.
2. **No "Add milestone" UI (T3)**. On a fresh project, I cannot create the primitive the whole scope-lock depends on. BLOCKER via UI, engineer-workaround only.
3. **No MCP + no Activity feed (T12)**. The "query graph from Claude Desktop" ask (Phase 12.3 Q8 verbatim) and the "enforcement telemetry" ask (Phase 12.3 Q25 verbatim) are both absent. For an AI-native tool, these are the pivotal missing features.

(Runner-up: legend absence in graph view. Orphan row as debug overlay. Priority casing inconsistency. No AI-draft inside the app. No acceptance-criteria field.)

### PS4 — Top 3 delights

1. **The headline + sub-headline on landing**. "Lock the scope. Your AI honors it." Nine words that compress the pain I've been Mermaid-scribbling for two months. Sharp, specific, tool-named ("Claude Code + Cursor") rather than generic.
2. **Graph view force-directed + node-size encoding**. This is what I've been hand-drawing in Mermaid for two years. Live, clickable, clustered. Replaces a manual workflow in one move. (Held back only by orphan row + no legend.)
3. **The guest share view**. Clean, stakeholder-ready, progress bar + milestone groupings + priority/status pills, no kebabs or padlocks surfaced. Portfolio-quality. Plus the hooks.json export format as a close second — exactly what my contractor's stack eats.

### PS5 — Revised Sean Ellis

**(a) Very disappointed.**

Holding at [a] — but at the lower end of [a]. Phase 12.3 I was confidently [a] because the migration cost (Mermaid + Notion workflow compression) would be sunk once I'm in. Post-task: the migration is real IF the tool ships (a) edge-creation UI, (b) Add Milestone UI, (c) MCP server, (d) Activity feed. Without (a) and (b) today, I can't actually migrate — the authoring surface isn't complete.

**I am [a] on the trajectory, not on the current state.** If the T3 and T8 blockers DON'T ship in the next 60 days, I'd drop to [b] somewhat disappointed, because my trust that the roadmap is actually moving would erode.

**Specific blocker tasks that nearly shifted me to [b]**: T8 (no edge-creation UI). For the graph-first persona, this is the load-bearing task. T3 (no Add Milestone) is the other. Two BLOCKER-severity events in one session is a lot to rationalize.

**Why I didn't drop to [b]**: the Phase 12.3 thesis holds — the graph view itself is real and working, the export formats are precisely targeted, the guest-link view is portfolio-quality, the headline captures the pain. The pieces that exist are good. The missing pieces are named and presumably roadmapped. I'm placing a bet on execution. If that bet fails, [b] is my next stop.

### PS6 — Revised NPS

**7.** (down from Phase 12.3's 8.)

One point off for T3 + T8 blockers. I'd still recommend to my specific tribe of ex-eng non-tech founders, but with a caveat: "the graph is great and the hooks export is great, but you'll need engineer fingers for edges and milestones until they ship the UI."

I could not recommend to my non-engineer marketing co-founder right now. She'd hit the Add Milestone wall and bounce in 2 minutes.

Rationale: 8 → 7, single-point decrement, tied specifically to two BLOCKER tasks that a recommend-worthy product shouldn't have.

### PS7 — Revised WTP

- **Free tier hard requirement?**: No. I don't need a free tier; I'm paying for tools. A 14-day trial is fine.
- **Paid tier acceptable for this** (current state): **$25 / mo**. Down from Phase 12.3's $40 floor. T3 + T8 blockers mean I'd be paying partly for future value. $25 is the floor I'd pay today knowing what I know.
- **Paid tier acceptable for this** (if T3 + T8 + MCP + Activity feed ship): **$50 / mo**. Unchanged from my Phase 12.3 midpoint ($40–$80).
- **Ceiling before I churn**: **$100 / mo**. Same as Phase 12.3. I'm a solo founder; $100 is where I start pushing back hard.

### PS8 — Top 3 fixes (ranked by Sean Ellis lift potential)

1. **Ship drag-to-connect edge creation in graph view**. Unblocks T8. Closes the biggest execution gap between thesis and product. Estimated lift: [b] → [a] for personas who attempt it (me and a few others); for me personally, it's the difference between "working around" and "using natively." **~ +0.5 on Sean Ellis scale for the graph-first segment.**
2. **Ship "+ Add milestone" UI on the milestone chip bar**. Unblocks T3. This is a day-one hygiene bug — every PM tool in 2026 has Add Milestone. Fixing it doesn't create delight, it removes shock. **Removes a [b]-shift risk.** Lift: "I'd confidently recommend to non-engineer founders in my network" — which today I won't.
3. **Ship MCP server + Activity feed**. Closes Phase 12.3's two largest asks (Q8, Q14 verbatim). Activity feed specifically turns the enforcement promise from marketing into an in-product verifiable claim. Estimated lift: **~ +1 notch on Sean Ellis for the AI-native segment**; could move me from "[a] on trajectory" to "[a] unconditional."

### PS9 — Open mic (60 seconds)

> "Okay — here's the thing. The thesis is right. The landing is sharp. The graph is real. The export formats are specifically targeted at my contractor's stack. The guest-link view is portfolio-quality.
>
> But three specific gaps will kill you with my segment:
>
> One — drag-to-connect. Graph-first personas like me will try to draw an edge within ninety seconds of opening the graph. When it fails, we assume the feature doesn't exist at all. Fix this and you land my demo.
>
> Two — Add Milestone. A new project has no way to create a milestone through the UI. You know this — it's in your own stimulus doc. Every day this ships as-is costs you a support ticket.
>
> Three — the enforcement story needs telemetry. You promise "block out-of-scope AI changes before they hit your commits" on the landing, and then there is nowhere in the product where I can verify an enforcement happened. Ship the Activity feed saying 'this week: AI attempted 14 edits, 2 blocked by scope lock' and your marketing claim becomes your product's proof. Right now it's a claim I have to trust.
>
> Four, bonus — MCP. I talk to Claude more than I click UIs. An MCP server that lets me query the graph conversationally from Claude Desktop would be the feature that makes me proselytize. Tana has it. Pathmode has a CLI + GitHub Action. You have neither. This is the table-stakes gap for an AI-native tool in 2026.
>
> Five, meta — name the tool. 'megaProduct' is a placeholder. Ship a real brand before your first customer invoices. And put a Company/Trust page on the landing — funding, SOC2 roadmap, data-export guarantee. Solo founders like me need to know the tool isn't going to ghost in 18 months before we migrate our Mermaid work in.
>
> Fix those five and I'm at $80/mo confidently, recommending to everyone in my Boston founder Slack. Leave them as-is and I'm at $25/mo, waitlisted behind Tana and keeping Notion + Mermaid as my floor."

---

## Quant summary table

| Task | Success | Time | Friction count (B/M/m) | Delight count (M/m) | Sentiment (1–5) |
|---|---|---|---|---|---|
| T0 Landing | Yes (signup) | 10s | 0 / 0 / 3 | 1 / 1 | 4 |
| T1 Sign in + list | Yes | 30s | 0 / 0 / 3 | 0 / 2 | 3 |
| T2 Create project | Yes | 45s | 0 / 0 / 3 | 0 / 1 | 3 |
| T3 Add milestones | **BLOCKER** | 5min+ | 1 / 1 / 0 | 0 / 0 | 1 |
| T4 Quick-add 4 reqs | Yes (titles) | 40s + 2min config | 0 / 1 / 2 | 0 / 2 | 3 |
| T5 Flesh out reqs | Yes | ~8min | 0 / 2 / 5 | 0 / 2 | 3 |
| T6 Status changes | Yes (w/ Lock flow) | 90s | 0 / 2 / 3 | 0 / 2 | 3 |
| T7 Graph view | Yes (view); partial (interpret) | 15s + 30s | 0 / 2 / 4 | 1 / 2 | 4 |
| T8 Create deps | **BLOCKER** | 2–3min attempts | 2 / 1 / 0 | 0 / 0 | 1 |
| T9 Find blocked | Partial (graph manual) | 60s | 0 / 2 / 2 | 0 / 1 | 2 |
| T10 Share link | Yes | 30s | 0 / 0 / 4 | 1 / 2 | 4 |
| T11 Assign/comment | Fail (absent) | 20s | 0 / 2 / 1 | 0 / 0 | 2 |
| T12 Export/CLI/MCP | Partial (Export yes; MCP no) | 3min | 0 / 4 / 1 | 1 / 2 | 3 |

**Friction legend**: B = Blocker, M = Major, m = minor.
**Delight legend**: M = Major, m = minor.

**Blockers**: 2 (T3 Add Milestone UI absent; T8 edge-creation UI absent).
**Major frictions**: 16 across tasks.
**Minor frictions**: 31.
**Major delights**: 4 (landing headline, graph force-directed, guest share view, export formats targeted at stack).
**Minor delights**: 17.

### Phase 12.3 vs Phase 12.7 delta summary

| Metric | Phase 12.3 | Phase 12.7 | Delta |
|---|---|---|---|
| Sean Ellis | [a] Very disappointed | [a] Very disappointed (lower end) | Held — on trajectory, not on state |
| NPS (0–10) | 8 | 7 | -1 |
| WTP today | $40–$80 / mo | $25 / mo | -$15 floor |
| WTP if roadmap ships | (implicit $40–$80) | $50 / mo | Approx held |
| WTP ceiling | $100 / mo | $100 / mo | Unchanged |
| View preference | [c] Both equally | [c] Both equally | Unchanged |
| Biggest friction (self-id) | [d] Can't see dependencies clearly | Ranks: T8 edge creation > T3 milestone UI > T12 MCP/activity feed | Shifted to execution-gap awareness post-task |

**Sean Ellis delta analysis**

Aria is the single highest-stakes Sean Ellis signal in Phase 12.7. In Phase 12.3 she was the only [a]+NPS≥7 in the 20-persona panel — the anchor of H-NEW-1 targeting. In Phase 12.7, she:
- Held [a] overall.
- But shifted from "[a] on current state" (Phase 12.3 read, with her not having seen T3 or T8 hit a wall) to "[a] on trajectory" (Phase 12.7 read, after experiencing the BLOCKERS first-hand).
- Dropped 1 NPS point (8 → 7) and dropped $15/mo on today-WTP.
- **Explicitly named two BLOCKER tasks as the shift-risk**: T3 (Add Milestone UI) and T8 (edge creation). If these don't ship in 60 days, she forecasts [a] → [b].

This means: the Phase 12.3 [a] was partly priced on assumed roadmap execution. The Phase 12.7 task experience revealed that two load-bearing authoring primitives are currently absent in the UI. Aria's [a] remains contingent on fixes to these primitives. The signal for the product team: **ship T3 and T8 UIs before the next cohort or risk losing the anchor persona.**

---

## Appendix: annotated observations Aria specifically made that were NOT in Phase 12.3

- **Seed-data-as-demo-data on first login** (T1): Phase 12.3 didn't probe the empty-state path for a new user; T1 surfaces that the initial `/projects` has three seed projects, which reads as demo data rather than a workspace.
- **Project creation lacks "link this to a repo" field** (T2): the landing promises hooks for Claude Code + Cursor, implying repo awareness. Project creation never asks which repo. Gap between promise and authoring flow.
- **Active vs In Progress enum redundancy** (T6): Phase 12.3 only mentioned status lifecycle at a high level; T6 walkthrough revealed these two status labels have no clear semantic distinction.
- **Lock-gate for Accepted is philosophically correct but UX-unclear** (T6): Phase 12.3 didn't probe why Accepted was missing from dropdowns. T6 surfaced the lock-gate mechanism and flagged that it's philosophically aligned with scope-lock but discovered-by-accident rather than by design cue.
- **First-time graph view shows all orphans** (T7): Phase 12.3 saw the populated megaProduct graph with 10+ orphans as visual noise. T7 reveals an additional problem: a brand-new project's graph is ALL orphans until edges exist, which is itself a poor first-run experience.
- **T8 drag-to-connect attempt and failure was the single most predictive moment of the session**: Aria is the graph-first persona explicitly called out in the task protocol as "the first persona to try it." The attempt failed exactly as predicted. This is the cleanest signal in the study that graph-first personas have a mental-model mismatch with the current UI.
- **T12 "enforcement claim has no in-product feedback loop"**: Phase 12.3 Q25 had this as a concern; T12 confirmed it's still a concern, specifically that the hooks.json export is the primitive but the Activity feed (the telemetry) is missing. The product team has shipped the *what* and is missing the *did it work*.
