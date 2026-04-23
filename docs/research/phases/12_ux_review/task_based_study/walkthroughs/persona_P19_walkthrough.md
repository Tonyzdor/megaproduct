# P19 Rafael — Task-based walkthrough (Phase 12.7)

> Product: SupportSift (AI customer support ticket triage, CuentaYa fintech)
> Persona ground truth: docs/research/phases/12_ux_review/interviews/persona_P19.md
> Product brief: docs/research/phases/12_ux_review/task_based_study/products/persona_P19_product.md
> Stimulus: docs/research/phases/12_ux_review/task_based_study/stimulus_bundle.md
> Session run: 2026-04-18 (simulated walkthrough, Rafael voice)

Persona recap: Rafael, 31, solo PM at CuentaYa (15-engineer Mexico City fintech). Stack: ChatPRD ($15/mo Pro) + Notion + Linear + Figma + Loom. Phase 12.3: Sean Ellis [b] Somewhat disappointed, NPS 7, rank 3rd of 4 (behind Notion, ChatPRD, ahead of Pathmode). Top gaps: no AI-drafting surface, no user-story template, no acceptance-criteria field, no Linear push, no assignees, milestone names read engineer-facing.

---

## T0 — Landing page decision

**Pre-expectation**: Someone told me "check out this tool for locking PRDs against AI drift" — I was expecting a marketing page with a short demo, maybe a pricing link, a screenshot of the PM-side workflow. ChatPRD's landing shows a chat box front and center; I can mentally simulate the product in 5 seconds. I assumed at minimum I'd see a "how it works" strip and a "sign in with Google" option since not every PM lives in GitHub.

**First 10 seconds — what pulled attention**:
- The H1 "Lock the scope. Your AI honors it." — sharp. Memorable. The verbs are active. "Honors" is almost literary, I respect that.
- Sub-headline "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits." — and here my attention drops off a cliff. "Hooks," "commits" — ok so, this is a dev tool.
- Violet "Sign in with GitHub" CTA — the only interactive element visible. No "learn more," no pricing, no demo video, no screenshots. It's a single-shot page.

**Decision + rationale**: In my normal browsing I would probably bounce. The page tells me (a) this is engineering-side tooling and (b) the only way to evaluate it is to hand over my GitHub. As a PM that's a red flag — if the marketing page doesn't show me the PM flow before auth, the product probably doesn't have a PM flow. However, for this task I'm here to evaluate the tool for SupportSift, so I push through and click sign-in. In real life, I might forward the link to our tech lead Carlos first and let him tell me "yes it's for us" before I engage.

**Sentiment (1-5)**: **2/5**. Headline alone lifts it above a 1; everything else pushes down.

**Friction events**:
- [Major] Sub-headline framing targets engineers, not PMs. No PM-facing value prop visible. Phase 12.3 Q1 verbatim: "this is a tool for engineers, not for me."
- [Major] No pricing link. In 2026 not showing pricing on landing = flag for any indie PM paying out-of-pocket.
- [Major] Only auth option is GitHub. Half the PMs I know don't use GitHub day-to-day. Google/email would cover more.
- [Minor] No screenshots, no demo, no "how it works." I cannot simulate the product in my head.
- [Minor] No footer with privacy / terms / docs — CTO will ask, SOC2 question will come up.
- [Minor] "megaProduct" — I don't know what to call this thing. In Phase 12.3 I said it should be renamed "ScopeLock" or "IntentFence" — the name carries zero information.

**Delight events**:
- The headline verb "Lock" — honest and active. If the inside of the app delivered on that single promise as hard as the headline does, this would be a punchy product.
- Typography is clean, violet-on-slate is a confident palette (but palette is not a product).

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES — click sign-in, only option |
| Q2 — find the right control? | YES — the CTA is the only affordance |
| Q3 — know action was correct? | PARTIAL — no preview of post-login state |
| Q4 — recover if wrong? | NO — no back-to-marketing after auth, no "learn more" path |

**Success**: continue (reluctantly).
**Time bucket**: 15s to decide, most of that re-reading the sub-headline.

---

## T1 — Sign in & land on projects

**Pre-expectation**: After OAuth I expect either (a) an onboarding wizard — "what's your first project, who's on your team, import from Linear/Notion" — or (b) a clean "Your Projects" index with a prominent Create CTA and at least one empty-state illustration pointing me at the right next step. ChatPRD opens with a draft-prompt box. Linear opens with an onboarding tour.

**Observed**: Clean header, "megaProduct" wordmark top-left, "+ New project" button top-right, user avatar for menu. Main content shows H1 "Your Projects" and a grid of three seed project cards. I recognize the project cards show a name, optional description, and a right-side counter with "{N} reqs" + "{N} milestones." Hover turns the border violet. That's pleasant.

**Observed project list**: Three seed projects (from `projects.png`). One of them is populated ("megaProduct MVP" — 21 reqs, 3 milestones); the other two look sparse. These are somebody else's dogfood data, not mine. I ignore them and plan to create `SupportSift` as my own project.

**Missing elements (from my mental model)**:
- [Major] No onboarding tour. Zero hand-holding for "I just landed, what do I do first?"
- [Major] No import from Notion / Linear / Markdown / CSV. Every real PM migration starts with "I already have a PRD, pull it in." Without import I'm retyping.
- [Major] No template selector. ChatPRD has "Start from a product brief / feature spec / roadmap." Notion has gallery templates. A blank-canvas "type a project name" is a 2018 pattern.
- [Major] No AI-drafting entry point at project level. I was half-expecting "Describe your project in one sentence, we generate the milestones and first 10 reqs." That's the ChatPRD bar and this page is far below it.
- [Minor] No search/filter over projects. At 3 projects it doesn't matter; at 30 it would.
- [Minor] No sort (recent / alphabetical).
- [Minor] No archive action on cards. If I stop working on a project, it sits here forever.
- [Minor] No team invitation flow. For a solo PM that's fine for today; but I'd expect a "Team" link in the header for future.

**Decision branch**: SupportSift is not in the seed list, so I must create it (→ Task 2).

**Sentiment (1-5)**: **3/5**. Clean page, works, but thin. The "+ New project" is obvious enough that T1 is a pass.

**Friction events**:
- [Minor] Dogfood seed projects cluttering the list of a brand-new user. This is confusing — "are these mine? Did I forget I made these?" Would be fine if it said "Example projects (read-only)" but it doesn't.

**Delight events**: None meaningful. The page works; the page doesn't wow.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES — "+ New project" is obvious |
| Q2 — find the right control? | YES |
| Q3 — know action was correct? | N/A (not yet clicked) |
| Q4 — recover if wrong? | YES — no commitment yet |

**Success**: pass.
**Time bucket**: ~8s to scan and orient.

---

## T2 — Create new project (SupportSift)

**Pre-expectation**: I expect a modal or an inline form with: name, description, optional template, optional "pull in from Notion / Linear," and maybe an AI prompt "describe it once and we'll seed the backlog." ChatPRD's create-doc flow is literally "type one sentence" and the backlog appears. I won't get that here; I'm bracing for the 2018 pattern.

**Observed**: Clicking "+ New project" reveals an inline form above the existing list (not a modal — small UX note, I prefer inline for low-commitment creates, so that's fine). Fields: name (required), description (textarea, 2 rows, optional). Buttons: "Create" (primary) + "Cancel" (ghost).

**My actions**:
- Name: `SupportSift`
- Description: `AI-powered support ticket triage for CuentaYa customer support. Auto-categorize, extract metadata, suggest first response, route to correct queue. Target: 30% triage-time reduction.`
- Click Create.

**What happens**: project created, I'm routed into `/projects/:id` (list view default). Top bar shows "megaProduct" wordmark (still don't love that name) and the project title. Main content is an empty state — left sidebar says "No requirements yet," the detail pane shows "No requirement selected / Select a requirement from the list or create a new one." Milestone bar has only an "All" button and nothing else.

**Observations**:
- There are exactly 2 fields. No type, no tag, no owner, no target date, no status ("Active / Archived"), no link to Notion/Linear, no AI prompt. It's the bare minimum.
- No preview of what-the-project-will-look-like after creation.
- No "create from template" (SaaS MVP / Mobile app / Internal tool).
- No "invite teammates" at this step.

**Friction events**:
- [Major] No AI-assist prompt at project creation. This is Rafael's #1 Phase 12.3 complaint ("AI drafting is table stakes in 2026"). At minimum I want "Paste your 1-paragraph pitch, we'll seed 5-10 requirements and 3 milestones." That's a 30-second ChatPRD experience. Here I will have to retype everything.
- [Minor] Description textarea is 2 rows — I pasted a 3-sentence blurb and had to scroll inside the field. Should auto-grow.
- [Minor] No project-level metadata — no owner, no start date, no target ship date. For a 6-week SupportSift build I'd want a target-date field.
- [Minor] No confirmation that the project was created beyond the route change. I'd like a brief toast.

**Delight events**:
- Inline form, not a modal — quick to cancel out of. Small win.
- The route-change-to-empty-state is fast.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | YES — "Create" button is obvious |
| Q3 — know action was correct? | PARTIAL — no toast, only route change |
| Q4 — recover if wrong? | PARTIAL — no project-delete visible from this screen |

**Success**: pass. Project exists.
**Time bucket**: ~20s (most of that retyping description that should have been AI-generated).
**Sentiment (1-5)**: **3/5**. Works. Underwhelming.

---

## T3 — Add milestones (M1, M2, M3)

**Pre-expectation**: A PM tool should have a "+ Add milestone" button on the milestone bar, obvious as day one. The milestone form should have: name, goal / description, target date, optional owner, optional hard-cap. SupportSift has 3 milestones planned: M1 v0.1 Classification (week 3), M2 v0.2 Metadata extraction + routing (week 5), M3 v0.3 Suggested response drafts (week 8). I'll name them in my release theme language.

**Observed**: The second-row milestone bar shows only an "All" filter button. No "+ Add" affordance. I scan the header — kebab menu (⋯) top-right has "Export…" and "Share…" — nothing about milestones. I look at the kebab on the "All" chip — doesn't exist; only existing milestone chips have kebabs with "Lock / Unlock." I check the left sidebar — "Requirements" header, count badge, quick-add input at the bottom — no milestone-create surface anywhere.

I can't find the button. I try right-clicking the milestone bar — no context menu. I try the "+" in the top-right — it's "+ New project" scope, not milestone scope. I scroll around the project detail. Nothing.

At this point I would open a support chat or the docs. There are no docs visible. No help icon. No "?" overlay. This is where I'd go to the console or read the API — but as a PM I don't API-hack on first run, and even if I did, that's itself the finding.

**Observation from stimulus_bundle.md**: confirmed — milestone creation is API-only. `POST /api/projects/:id/milestones` exists but there is no web form. This is a **blocker**. Per the bundle: "When a persona asks 'add milestone X', they CANNOT do it in the UI — they are stuck."

**Friction events**:
- [BLOCKER] No "+ Add milestone" UI. For a PM-facing tool, this is nearly disqualifying. Milestones / releases are the primary scaffolding of a PRD. I literally cannot build SupportSift's release plan in this tool.
- [Major] No docs / help icon to confirm "is this really missing or am I blind?" I waste time hunting.
- [Major] Even if I could add milestones, there's no visible milestone-form with goal + date + hard-cap fields. So even the workaround wouldn't give me the date-aware roadmap I need.

**Delight events**: None. This task failed entirely.

**On the existing milestone names** (for calibration): as I look at the seed data milestone names — "v0 Foundation Fix," "v1 CRUD Completion," "v2 Discovery & Depth" — those are engineer-speak. A PM tool would suggest or default-name milestones like "Beta," "GA," "v2.0," or "Q2 release." The seed language reinforces "this is for engineers." I said this verbatim in Phase 12.3 Q3.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES — I know I want to add a milestone |
| Q2 — find the right control? | NO — no add affordance exists |
| Q3 — know action was correct? | NO — cannot execute action |
| Q4 — recover if wrong? | N/A — couldn't even try |

**Success**: **FAIL**. Blocker.
**Time bucket**: ~3 minutes searching before giving up. In a real session I might close the tab.
**Sentiment (1-5)**: **1/5**. For SupportSift I would need to fabricate my M1/M2/M3 somewhere else (Notion) and copy them in mentally. That's a hard pass. If this were my real purchase decision it would end here.

**Workaround for remaining tasks**: I'll proceed as if milestones "v0 Foundation Fix / v1 CRUD Completion / v2 Discovery & Depth" from the seed are my M1/M2/M3 — renaming them in my head — so I can complete the rest of the protocol. But in a real trial I'd have bounced.

---

## T4 — Add first 4 requirements (quick-add bulk)

**Pre-expectation**: The bottom "Type title, press Enter" input is fine for quick-add. I don't expect full user stories here — that's what T5 is for. But I do expect either (a) a way to set priority + milestone inline via keyboard shortcut, or (b) a smart command-palette ("/req must v0.1 Ticket ingestion webhook"). ChatPRD's chat-to-reqs is the 2026 bar.

**Observed**: Input is at the bottom of the left sidebar, greyed placeholder "Type title, press Enter." I add my first 4 titles:

1. `Ticket ingestion webhook from Zendesk` → Enter
2. `LLM classifies ticket into 14 categories` → Enter
3. `Classification result appears in agent UI as suggestion` → Enter
4. `Agent can accept or override the suggestion` → Enter

**What happens**: Each req appears in the sidebar. The status dot is grey (draft — I infer from absence of any other state, there's no legend). The reqs land in the "Unassigned" section because I have no milestones (blocker from T3 bleeds here). The input disables briefly during the post, then re-enables — small optimistic-lag blip, acceptable.

**Observations**:
- Quick-add is title-only. No priority picker inline. No milestone picker. No tag.
- All 4 reqs enter the "Unassigned" bucket since there are no milestones yet. This makes the "Unassigned" section bloat. If T3 had worked, I'd at least want the quick-add to inherit the currently-active milestone filter.
- No batch paste. In Phase 12.3 Q10 I said I'd like "/draft a requirement for [problem]" — here I have to type each title one by one. For 13 requirements this is tedious. Notion lets me paste a bullet list and each line becomes a row. Here it's one-at-a-time.
- No visible confirmation that the req was created other than it appearing in the list. Good.

**Actions to get to "priority + milestone set" per req** (hypothetically): open each req (1 click on the row), change priority dropdown (2 clicks), change milestone dropdown (2 clicks), close (1 click). That's ~6 clicks per req. For 4 reqs that's 24 clicks of follow-up work. That's the Phase 12.3 Q4 "bare" pattern — title is one step, all metadata is another multi-click pass.

**Friction events**:
- [Major] Quick-add is title-only. Phase 12.3 Q4 verbatim: "For a PM writing a PRD-style requirement this is bare." I need at minimum priority + milestone inline. A command-palette parser would be ideal.
- [Major] No paste-multiline. For bulk-import from a scratch doc, this is slow.
- [Major] No AI-drafting entry. "Paste a product description, generate 5 reqs" is the ChatPRD bar.
- [Minor] All new reqs default to Unassigned milestone. If a milestone filter is active, I'd expect inheritance.
- [Minor] No undo for quick-add mistakes (like if I fat-finger a duplicate title).

**Delight events**:
- Enter-to-submit keyboard flow works. Small but essential.
- Input disables briefly — at least the tool is acknowledging my input.
- List scrolls naturally when I add below the viewport.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | YES — the input is labelled |
| Q3 — know action was correct? | YES — req appears in list |
| Q4 — recover if wrong? | PARTIAL — can delete via detail pane, but no inline undo |

**Success**: pass (for pure title quick-add).
**Time bucket**: ~25s for 4 titles (6s each including wait).
**Sentiment (1-5)**: **2/5**. Title-only drop is the narrowest possible definition of quick-add. No AI surface is visible.

---

## T5 — Flesh out remaining 9 requirements (R5–R13): description, priority, milestone

**Pre-expectation** — and this is the task I'm most invested in because for a PM, requirement detail IS the product. I expect:

1. **User-story template**: "As a [customer], I want [action], so that [outcome]" — three fields or a structured block.
2. **Acceptance criteria**: Given/When/Then format, a checklist of pass/fail rubrics.
3. **Problem statement**: "The problem we're solving is X."
4. **Success metric / business impact**: "This moves metric M by N%."
5. **Priority, milestone, tags**: present.
6. **AI-drafting entry point**: "/draft this as a PRD" — given a title, the AI fills the user story + AC + metric in 30 seconds. This is the ChatPRD bar.
7. **Assignee / reviewer**: at least one "Owner."
8. **Rich text**: bullets, bold, code blocks, links, inline images.
9. **Comments thread**: for async design review.
10. **Linked artifacts**: PR / Figma / Notion doc / Loom video.
11. **Effort estimate**: story points or t-shirt size.
12. **Target date / ETA**.

That's a lot, but PM-tool detail panes generally ship 6–8 of these. I'm already mentally budgeting for only getting 3–4 here.

**Observed (R5 "Achieve >85% classification accuracy on holdout set of 500 tickets")** — I click the row from the sidebar. The detail pane opens on the right. Top of pane: an editable title input (large, semibold), to the right a status dropdown showing "Draft" and a "Close" button. Below: a "Description" label (xs uppercase) and a plain textarea (8 rows, placeholder "Describe the requirement…"). Below that: ReqMeta section with Priority dropdown, Milestone dropdown, Tags input. Below that: ReqDependencies section — hidden because no edges exist for this req yet. Below that: ReqLockPanel with lock state messaging. Bottom: danger zone with "Delete requirement" red button.

I process the gap one layer at a time, because the gap is stacked.

**Layer 1 — user-story template: ABSENT.**

There is one textarea. Not three fields. The placeholder says "Describe the requirement…" — so it's freeform description. No "As a [user]" structure, no "I want" field, no "so that" field. In ChatPRD every generated req comes out with a user story by default — you have to opt out of the template, not into it. Here there's no template at all. I type my description manually:

> "Holdout set of 500 tickets curated with CS lead. Weekly accuracy measurement. If accuracy falls below 85%, block pilot rollout. This is a go/no-go gate for M1. As a PM, I want to see weekly accuracy trend so that I can decide whether to greenlight the M2 expansion."

I had to stuff the user-story remnant into a single free-text blob. That's what Phase 12.3 Q8 means by "no user-story layer."

**Layer 2 — acceptance criteria: ABSENT.**

There's no "Acceptance criteria" section. No Given/When/Then block. No rubric. No checkboxes. The tool's lock workflow implies a "Review → Lock" gate, but there's no surface for "what needs to be true for this to pass review." In my PRDs every requirement has 3–6 AC bullets. Here I would have to either (a) append them inside the description textarea as a bulleted list — but there's no rich text so no real bullets, just hyphens — or (b) write them in Notion and copy. This is Rafael's Phase 12.3 gap #2.

I cram the AC into the description:

> "Acceptance criteria:
>   - Holdout set contains exactly 500 tickets representative of last 90 days
>   - CS lead signs off on holdout curation
>   - Accuracy metric computed on holdout, not training set
>   - Weekly report delivered to Rafael by Friday 5pm MX time
>   - Below 85% triggers block on M2 kickoff"

This is unstructured text masquerading as structure. The tool cannot parse these as pass/fail gates. The engineer reading this has to eyeball and interpret. This is objectively worse than my Notion template.

**Layer 3 — AI-drafting: ABSENT.**

There is no "/draft this requirement" prompt. No AI sparkle icon. No "Generate user story from title." No "Suggest acceptance criteria for this description." Nothing. This is a static form. In ChatPRD I type one sentence and get a full PRD in 30 seconds; here I'm in a 2018 form-filler. This is Rafael's Phase 12.3 gap #1 — the whole "why does a modern tool not have AI drafting" complaint. This gap compounds with layer 1 and layer 2: if the user-story template and AC were here I could at least fill them manually; without AI drafting I'm filling them manually anyway; but at least I'd have structured fields. Right now I have neither structure nor assist. It's the worst of both worlds.

**The triple-friction converges here**. This is where Rafael's Phase 12.3 Q8/Q10/Q14 anchors land simultaneously. Each layer alone is a major friction; together they are the case for "this tool is not PM-facing." For any persona whose daily driver is ChatPRD, T5 is where the tool fails its own MoSCoW: the MUST for a PM-oriented product is user story + AC + AI drafting, and zero of three are present.

**My actual work for R5–R13** — after acknowledging the pain, I grind through:

- Click row → description textarea → cram in user story + AC + metric in free text (~60s per req).
- Set priority dropdown → Must / Should / Could / Won't. (Must for R5–R11, R13; Should for R12.)
- Set milestone dropdown → map to M1/M2/M3 (in the seed data that's v0/v1/v2 Foundation Fix / CRUD / Discovery — wrong names but I use them).
- Tag field: I type `llm, nlp, classification` for R5; `llm, routing` for R7 — arbitrary tags since no tag autocomplete. No tag palette / hierarchy.
- Status chip top-right: still shows "Draft" on every req. I don't change it in this task.
- Close (click "Close" button or Esc — I use Esc, which works, small delight).

**Autosave observation**: The description autosaves on blur per the bundle (no explicit Save button). This I cautiously accept but I'd want a "saved 2s ago" indicator. Notion shows "Saved" fading in/out. Here I get nothing. I blur, I see nothing change, I refresh the detail pane mentally — "did that go through?" First 2 reqs I close and reopen to confirm. That's 4 extra clicks per req until I trust the autosave. By req 5 I trust it. But confidence took ~5 minutes to build.

**Time for R5–R13** (9 reqs): ~12 minutes. That's about 80 seconds per req, mostly spent cramming user story + AC into a description field that doesn't want them. In Notion with my template it's ~45 seconds per req. In ChatPRD with chat drafting it's ~20 seconds. This tool is 2x slower than Notion and 4x slower than ChatPRD for the same work.

**Fields I needed that aren't present**:
- User story structured fields (as-a / I-want / so-that)
- Acceptance criteria list (with pass/fail toggles)
- Business impact / success metric field
- OKR linkage
- Owner / assignee
- Reviewer
- Effort estimate (story points / t-shirt)
- Target / due date on the req
- Rich text (bold / italic / lists / code)
- Inline images / attachments
- Linked PR / Linear ticket / Figma frame / Loom video
- Comment thread
- Activity feed / audit log
- AI-draft button ("/draft from title")
- AI-suggest AC from description
- Versioning UI (though per bundle, `RequirementVersion` exists in DB — so the data is there, the surface isn't)

**Friction events**:
- [BLOCKER-equivalent (Major actually — I can complete tasks, but quality of spec is badly degraded)] No user-story template. Phase 12.3 Q8 #1.
- [Major] No acceptance-criteria list. Phase 12.3 Q8 #2.
- [Major] No AI-draft entry point. Phase 12.3 Q10: "ChatPRD sets the bar at 'type one sentence, get a full PRD.' This tool's create flow is a plain text input and a form. That feels five years old."
- [Major] No assignee / owner field. "At standup my first question is who's on this, and this tool has no answer." Phase 12.3 Q8.
- [Major] No business-impact / metric field. For CEO-facing review this is required.
- [Major] No rich text. Plain textarea cannot carry a proper PRD narrative. Notion, Linear, ChatPRD all have rich text.
- [Major] No linked-artifact field (no PR, no Figma, no Loom). My PRD narrative always references Figma frames and Loom demos. Here they'd go in the textarea as raw URLs.
- [Minor] Autosave with no visible confirmation. "Saved 2s ago" would close the trust gap instantly.
- [Minor] Status chip top-right says "Draft" on every newly-created req. The stimulus bundle calls out issue-002: "race between optimistic update and initial state OR incorrect mapping at open." I see it, don't know which is happening, file it as a mild bug.
- [Minor] Tags input is freeform (no autocomplete). For a 13-req project this doesn't hurt; for a 130-req project tag drift would be severe.
- [Minor] "Close" button + Esc both work. Good. But no keyboard shortcut to go to next req — I have to click the sidebar. J/K navigation would be a delight.

**Delight events**:
- Escape key closes the pane. Small win.
- Priority dropdown is 4 values (Must / Should / Could / Won't) — clean MoSCoW, no overload with 10 priorities.
- Milestone dropdown has "— none —" option, so I can reassign off-milestone without data loss.
- Autosave on blur (once I trusted it) meant no "did I save?" anxiety after the first few reqs.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | PARTIAL — I know what I want to write, but the form doesn't accept it |
| Q2 — find the right control? | PARTIAL — priority + milestone yes, user story + AC no |
| Q3 — know action was correct? | PARTIAL — autosave works but silent; AC stuffed in description is not first-class |
| Q4 — recover if wrong? | YES — can edit the description freely, can delete the req |

**Success**: pass (with heavy caveat — the spec quality is poor because structure is missing).
**Time bucket**: ~12 minutes for 9 reqs. Expected ~6 minutes if user story + AC were first-class fields.
**Sentiment (1-5)**: **2/5**. This is the task where Rafael's "where does the PM fit in this tool?" verdict crystallizes. Without AI drafting or user-story template or AC field, the detail pane is a ticket form, not a PRD authoring surface.

---

## T6 — Change status on 3 requirements

**Pre-expectation**: Simple task. Status dropdown on each req, change the value, done. Per the seed plan: R1 → Accepted (webhook shipped, 100 synthetic tickets tested), R11 → Accepted (redaction legal-signed), R2 → In Review (88% on holdout, CS lead needs to confirm).

**Observed**: Open R1 "Ticket ingestion webhook from Zendesk." Status chip top-right. Click — dropdown opens with: Draft / Active / In Progress / In Review / Rejected / Archived. Six options visible — but where's "Accepted"?

**The gotcha**: Per the bundle, "Accepted" is hidden from the dropdown — reachable ONLY via the Lock action (ReqLockPanel) after the req is at status=review/accepted/rejected. The Lock flow is a separate surface below the dependencies section. I had to read this in the bundle because the UI itself doesn't tell me "to Accept, use the Lock panel."

This is a lifecycle-state mental-model mismatch. In Linear and Jira, status is a free-choice pill. In this tool, status is constrained by a lock state machine — `draft → active → in_progress → review → (lock) → accepted`. There's no inline explanation of this. I only figure it out by: (a) seeing "Accepted" missing from the dropdown, (b) noticing the ReqLockPanel saying "Requires review/accepted/rejected status before locking," (c) inferring that the way to reach Accepted is the lock flow.

**What I actually did**:
- R1 → change status dropdown to "In Review" first (required for lock). Then scroll to ReqLockPanel, click Lock → status transitions to Accepted. 2 steps for what should be 1.
- R11 → same sequence. In Review → Lock → Accepted. Second time faster because I now know the pattern.
- R2 → change status dropdown to "In Review." No Lock. That matches the plan (Rafael wants CS lead to confirm before Accept).

**What worked**:
- The 6 statuses are self-explanatory once Accepted is excluded: Draft (initial), Active (queued), In Progress (being built), In Review (ready for check), Rejected (no-go), Archived (hidden). Semantic layering of Active vs In Progress is ambiguous — both could apply — but I can live with it.
- List view updated in real time — the colored status dot next to each title changed from grey (draft) to indigo (in review) to green (accepted). That visual feedback is nice.
- No confirmation dialog on Rejected — if I'd meant Accepted and hit Rejected I could correct it, but a confirmation would be safer given it's a destructive label.

**Friction events**:
- [Major] Accepted status hidden from the dropdown without inline explanation. Phase 12.3 Q7 already asked "is this a PM tool or eng tool" — the Lock workflow is an eng-side concept bleeding into what should be a PM-side status change. At minimum, the dropdown should include Accepted with a tooltip "Use Lock to promote to Accepted" and disable the option with reason.
- [Minor] Status labels Active vs In Progress are ambiguous. Combined would be simpler. Or rename Active → Queued and In Progress → Building.
- [Minor] No Accepted timestamp visible anywhere — I can't tell "when was this accepted?" This is also a Phase 12.3 gap from Q6 (shared view: "no timestamp of when each got accepted").
- [Minor] No destructive-change confirmation for Rejected — fat-finger risk.

**Delight events**:
- Real-time list update on status change (colored dot + presumably re-sort if I had a sort).
- Lock flow does enforce "review status before Accept" — which is good PM discipline if you know the rule. Bad if you don't.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | PARTIAL — dropdown found; Accepted not in dropdown, Lock flow separate |
| Q3 — know action was correct? | YES — colored dot updates immediately |
| Q4 — recover if wrong? | YES — change status back, or unlock |

**Success**: pass with learning curve.
**Time bucket**: ~3 min for 3 reqs (most of it figuring out the Accepted-via-Lock pattern on the first one).
**Sentiment (1-5)**: **3/5**. Works once you know the trick. A one-liner tooltip on the status dropdown would lift this to 4.

---

## T7 — Switch to graph view; interpret connectivity

**Pre-expectation**: This is the screen I'm most optimistic about. In Phase 12.3 Q2 I said "as a PM I actually like this shape more than a list — dependency visualization is exactly what I can't get in Linear's list of tickets." For SupportSift, showing the CEO "if we cut compliance-redaction R11, we also cut R2 (LLM classification) because R11 blocks R2" is gold. Force-directed layouts with typed edges, if done right, beat any ticket list.

**Observed (on the dogfood seed — I'm assuming my SupportSift graph would render similarly once dependencies are added in T8)**:
- Top bar + milestone bar identical to list view. ViewToggle pill shows "Graph" highlighted.
- Center: Cytoscape.js force-directed canvas. Nodes are colored circles with title labels below. Size = 16px + edgeCount × 6 (min 20). Edges with typed colors — violet thick for parent_of, indigo for depends_on, red for blocks, dashed red for conflicts_with, grey for relates_to and refines.
- Right side: 400px RequirementDetail panel (same as list view) on node-select.
- Orphan cluster along the bottom — 10+ disconnected nodes forming a horizontal row. Reads like a debug overlay. Known issue per stimulus bundle issue-003.

**Toggle is obvious**: pill at top bar, List / Graph. Click, swap views. Under 1 second.

**First visual impression**: Colored nodes, visible edges, I can trace chains. For SupportSift the dependency story would be: R11 Compliance blocks R2 Classification → R3 Agent UI depends on R2 → R7 Auto-route depends on R2 → R12 Feedback depends on R9 Reject capture. That's a 4–5-edge graph with R1 as an entry, R2 as a hub. Genuinely useful for explaining to the CS lead or CEO.

**What's understandable without a legend**:
- Nodes are requirements (inferred from labels being titles).
- Bigger nodes = more connections (I assume, though not documented).
- Colors mean status (I know from the list view dot colors — but a first-time user would not).
- Edges connect related items (direction by arrow).

**What's confusing**:
- No color legend. Which color is which status? I have to cross-reference mentally with the list view.
- No edge-type legend. Violet is parent, indigo is depends, red is blocks — only because I read the bundle. A first-run user sees "coloured lines" with no key.
- Orphan row along the bottom — reads as broken layout, not intentional. I wasted 5 seconds thinking my graph crashed.
- No swimlane by milestone. Phase 12.3 Q20 I specifically said the swimlane alt (GraphView B) would beat the current force-directed for roadmap storytelling.
- No filter bar. I can't say "hide wont," "highlight path from R11," or "only MUST priority." For the 80-req projects that'd kill readability.
- No mini-map. On any graph > 20 nodes, mini-map is essential.
- No search "jump to node." If my req title is somewhere in a dense cluster, I must eyeball.
- No right-click context menu — no "add edge from here," no "delete edge," no "focus subgraph."
- No layout switcher (hierarchical / radial / tree).

**Can I identify my just-added reqs?** Yes — they'd be orphan nodes along the bottom row initially (no edges yet). After T8 some would connect. I'd visually scan the bottom row to confirm SupportSift's 4 quick-add titles are there. That's a 10-second scan — acceptable.

**Finding a specific req by node**: I'd ctrl-F (no search box). Without search, on a ~20-node graph with overlapping labels, I estimate 8–15 seconds of visual hunting. On a 100-node graph, I'd struggle — maybe 30–60 seconds or I'd give up and go back to list view.

**Key H1 signal** (graph-first vs list-first as primary):

For Rafael's PM workflow, **I'd keep list as primary**. That's what I said in Phase 12.3 Q18 ("[c] Both equally — list for backlog grooming, graph for roadmap storytelling"). The graph is invaluable for 2 specific moments: (1) explaining cuts to CEO, (2) finding blocked-by chains. But for daily editing — scanning, filtering, bulk action, quick-creating — list wins. A PM tool that forced graph-primary for everything would be unusable for backlog grooming.

However, I'll say: **if the graph had swimlanes by milestone + filter bar + legend + search**, I'd spend meaningful time there, maybe 20–30% of my working hours. That'd be a differentiator vs Linear. In current form it's 5–10% of hours — useful but infrequent.

Rate for graph view today: **4/5**. The concept is right. The execution needs legend, swimlane, filter, search to reach 5.

**Friction events**:
- [Major] No legend for node colors. Phase 12.3 Q2.
- [Major] No legend for edge types.
- [Major] Orphan cluster at bottom reads as debug overlay. issue-003. Would hide or dim orphans, or add a filter "hide orphans."
- [Major] No swimlane-by-milestone layout. Phase 12.3 Q20: swimlane variant preferred for release planning.
- [Major] No filter bar — cannot say "only blockers," "only MUST," "highlight path from X."
- [Minor] No search. Cmd+F noops.
- [Minor] No mini-map.
- [Minor] No zoom indicator.
- [Minor] No layout switcher.

**Delight events**:
- Typed edges with distinct colors (violet = parent, indigo = depends, red = blocks) — when you know the code, it's genuinely useful.
- Node size scales with degree — implicit "these are the hub reqs."
- Graph is a working graph. Linear has nothing like this. Notion has nothing like this. The Phase 12.3 Q10 verbatim: "For a PM trying to explain 'if we cut X, we also cut Y and Z' to a CEO, this view is gold."
- Detail pane on right remains fully functional — so I can edit a req without leaving graph. That's more than Notion offers.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES — graph is for visual tracing |
| Q2 — find the right control? | PARTIAL — toggle yes, filter/search no |
| Q3 — know action was correct? | YES — nodes and edges visible |
| Q4 — recover if wrong? | YES — toggle back to list |

**Success**: pass for concept, reservations on execution.
**Time bucket**: ~1 min orientation + ~2 min exploring edges + decision.
**Sentiment (1-5)**: **4/5**. The only task where sentiment is >3. The graph is the reason I'd keep this tool in my stack even at its current rawness.

---

## T8 — Create 3–5 dependencies (edges)

**Pre-expectation**: Per SupportSift plan, I need 5 edges: R2 depends on R1, R3 depends on R2, R7 depends on R2, R11 blocks R2, R12 depends on R9. I expect either (a) drag-connect in graph view (draw a line from node A to node B, pick edge type) or (b) an "+ Add dependency" button in the detail pane with a searchable picker. Linear has "+ add blocker" right on the ticket. This is PM table stakes.

**Observed**: In graph view, I try dragging from R1 to R2 — nothing happens except the node moves. No drag-connect affordance. Right-click on a node — no context menu. Drag from edge of node (port-like behavior) — nothing. I try shift-click two nodes and press some edge key — nothing happens.

In list view, I open R2's detail pane. Scroll down. ReqDependencies section is hidden because there are no edges yet (per bundle: "If no edges: section is hidden entirely"). Below ReqMeta → ReqDependencies doesn't appear. I scroll further — ReqLockPanel, danger zone. No "+ Add dependency" button anywhere in the pane.

Per the bundle: "Creating dependencies is only possible via API (POST /projects/:id/edges) — there is **no web UI to create edges**."

This is a **blocker** for the SupportSift plan. I have 5 edges to create and cannot create any of them via UI.

**What I'd do in reality**:
- Option 1: Open browser devtools, hand-craft POST requests. But I'm a PM, not an engineer. Even if I could, my team doesn't know I did this, and the action isn't auditable.
- Option 2: Ask our eng lead Carlos to seed edges via cURL. That's friction. And for a tool evaluating this tool as a PM-daily-driver — requiring engineering help to create a dependency — it's a hard red flag.
- Option 3: Give up on dependencies. Keep them mental. Lose the entire graph-view value for my own data.

I'd pick option 3 in a real trial. Which means the graph is useless on projects I create. The dogfood seed data was hand-seeded by the product team via direct DB or API. New users cannot replicate that.

**On edge types (if they existed in UI)**: 6 types — parent_of, depends_on, blocks, relates_to, conflicts_with, refines. This is richer than Linear (which has blocks / related / parent/sub-issue) and way richer than Notion (no native edge types). Good modeling. Terrible authoring surface.

**Friction events**:
- [BLOCKER] No web UI to create edges. This gaps the graph view's entire value. Rafael's Phase 12.3 Q10 praised the graph; Phase 12.7 confirms the graph can't be populated without API access.
- [Major] ReqDependencies section is hidden until at least one edge exists — so even the "view" surface disappears for fresh reqs, and users never discover that dependencies are a concept.
- [Major] No drag-connect in graph view. Standard Cytoscape interaction pattern, trivial to enable, absent.
- [Major] No "+ Add dependency" button in detail pane. Linear has it. This is the simplest possible fix.

**Delight events**: None. Task failed.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | NO — no UI exists |
| Q3 — know action was correct? | N/A |
| Q4 — recover if wrong? | N/A |

**Success**: **FAIL**. Blocker.
**Time bucket**: ~4 minutes searching before giving up. In reality: ping Carlos on Slack and move on.
**Sentiment (1-5)**: **1/5**. This, combined with T3 (no milestone-add), is the second hard blocker in the walkthrough. Two blockers from standard PM actions = a tool that's not production-ready for PM use.

---

## T9 — Find blocked requirements

**Pre-expectation**: In Linear I filter by "blocked by" → instant list. In SupportSift, R2 is blocked by R11 (compliance redaction); R3/R7 depend on R2; R12 depends on R9. I want a one-click answer to "show me everything currently blocked by an unfinished upstream." Phase 12.3 Q5 already nailed this: "what I really want is a filter — 'Show me all blocked items grouped by blocker' — like Linear's 'Blocked by' filter."

**Attempt via list view**:
- Scan the sidebar for a filter control. None visible (the header is just "Requirements" + count badge).
- Check the milestone bar — only "All" and individual milestone filters, no status-based filter, no blocked-by filter.
- Check the kebab (⋯) — only "Export…" and "Share…"
- Padlock icons appear next to individually-locked items (amber 🔒) but there's no visual for "this req is blocked by a locked/unfinished upstream." A padlock tells me "this item is locked" — it doesn't tell me "this item is waiting on another item."
- Result: list view cannot solve this. Per Phase 12.3 convergent finding, this was expected.

**Attempt via graph view**:
- I switch to graph. I can visually trace "red blocks edges" — in SupportSift that'd be the R11 → R2 red line.
- By following red edges I can identify items whose upstream is blocking them. But this is manual eyeballing. In a 20-node graph with ~5 blocks-edges it's feasible (~45 seconds to enumerate). In a 100-node graph it'd be impossible.
- No filter "show only blocked," no "highlight blocked subgraph," no "list mode for blocked items."

**What I'd want**:
- Filter toggle in list view: "Show only blocked." Clicking it shows reqs where an upstream "blocks" edge is present and the upstream is at status ≠ accepted.
- Inline badge next to blocked reqs: "blocked by R11" (small, red, clickable to jump to R11).
- In graph view: a "Filter" button with "blocked," "critical path," "MUST only," "sprint N."
- Grouping: "Blocked items grouped by blocker" — so I see "R11 is blocking: R2" and if I click R2 I see its downstream (R3, R7) also held up.

**Friction events**:
- [Major] No "blocked by" filter in list view. Phase 12.3 Q5 verbatim. Linear, Jira, Asana all have this.
- [Major] No visual cue in list view for "blocked by upstream." Padlock ≠ blocked.
- [Minor] Graph view requires manual trace — works for small projects, fails for large ones.
- [Minor] No grouping by blocker.

**Delight events**:
- Graph view red edges = "blocks." Once I know the code, I can trace. That's better than Notion (which has no visualization at all).

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | NO in list, PARTIAL in graph |
| Q3 — know action was correct? | PARTIAL — graph tracing, not confirmed |
| Q4 — recover if wrong? | N/A |

**Success**: partial. Graph works for small projects; list view fails entirely.
**Time bucket**: ~30s graph trace for SupportSift-sized graph. Would be minutes for larger.
**Sentiment (1-5)**: **2/5**. The absence of a filter is a daily-workflow miss. Graph carries the task on small projects only.

---

## T10 — Share project via guest link

**Pre-expectation**: Generate a link, paste into Slack DM to our CEO Daniela, she opens read-only, sees the accepted/rejected stakes for M1. This is the Phase 12.3 Q6 "best screen in the stimulus" — I have high expectations.

**Observed**: Click kebab (⋯) top-right → "Share…" → drawer slides in from right, ~512px wide. Tab header "Export" / "Share," currently on Share. Below: "View scope for new link" select (2 options — "Locked only — accepted + rejected from locked milestones" vs "All with status (except archived)"), primary "Create guest link" button, list of existing links.

I pick "Locked only" — I want Daniela to see what's committed, not my WIP. Click Create guest link. The link appears in the list, with URL (violet-300 monospaced, truncated), view count, scope label, Copy and Revoke buttons. I click Copy — clipboard filled (I assume; no toast, but let it slide).

I open the guest view URL (`/shared/:slug`):
- Header: "SHARED PROJECT" uppercase label + H1 project name + "Shared by {ownerName}" subtitle.
- Progress section: "{N} of {N} accepted" + green progress bar + percentage right-aligned.
- Requirements grouped by milestone, each row = colored status dot + title + priority badge + status pill + link count.
- Footer: "Powered by megaProduct."

This is clean. Phase 12.3 Q6 verbatim: "This is what I'd send my CEO before a roadmap review. It reads like a status snapshot, not a dev tool."

**Imagining Daniela's reaction** (CEO CuentaYa):
- Positive: she sees "3 of 8 accepted, 38%" immediately. That's a status snapshot she can parse in 5 seconds.
- Positive: green Accepted pills, red Rejected, at-a-glance by milestone.
- Negative: no "business impact" column. She'll ask "what's the impact of accepting R11?" and I have no answer embedded in the link — I have to voice-over in Slack.
- Negative: no acceptance timestamp. She won't know if R1 was accepted yesterday or 3 weeks ago.
- Negative: no "last updated" signal. Is this live or stale?
- Negative: no stakeholder identification ("you are viewing as: ceo@cuentaya.mx"). Anonymous link feels less accountable.
- No comment / reply / question CTA — she can't ask "why was R6 deprioritized?" without switching to Slack.

**Friction events**:
- [Major] No business-impact / outcome / metric column. Phase 12.3 Q6 verbatim: "If this shared view had an 'Outcome / Metric' column it would be the single artifact I'd use to demonstrate impact. As-is it's the best screen in the stimulus but still ticket-flavored."
- [Major] No acceptance timestamp. "No timestamp of when each got accepted" — Phase 12.3 Q6.
- [Major] No comment / reaction / approve for stakeholder. CEO can't interact, only read.
- [Minor] No "last updated" signal on reqs.
- [Minor] No stakeholder identification — anonymous link.
- [Minor] No read receipts / last-viewed-by signal.
- [Minor] Link is anonymous — I can't see who opened it. For a 10-person board, that matters.
- [Minor] No email invite flow — I have to copy-paste into Slack myself.
- [Minor] Scope options are 2, but PMs might want custom scopes ("only M1," "only MUST," "last 30 days").

**Delight events**:
- Progress bar at top. Status snapshot at-a-glance.
- Grouped by milestone with clear section headers.
- Clean typography, no clutter.
- 2 scope options are reasonable defaults (conservative + generous).
- Revoke button with confirm dialog — safe.
- View count on existing links — small but useful ("has she opened it?").

**Compared to my current share workflow**:
- Notion page link: richer formatting, but no native progress, requires I hand-maintain status.
- Slack message with PRD: narrative but no structure.
- Linear filter URL: real data but dev-flavored UI for CEO.
- **This guest view beats all three on "stakeholder-appropriate snapshot of commitments."** It's the single most PM-friendly screen in the product.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES — share kebab is expected |
| Q2 — find the right control? | YES |
| Q3 — know action was correct? | YES — link appears immediately |
| Q4 — recover if wrong? | YES — Revoke button with confirm |

**Success**: pass.
**Time bucket**: ~40s from click to copied URL.
**Sentiment (1-5)**: **4/5**. Phase 12.3 verdict stands: best screen. Missing outcome/metric column keeps it from 5.

---

## T11 — Assign / comment on a requirement

**Pre-expectation**: R5 "Achieve >85% classification accuracy" should be assigned to our ML lead (let's call her Sofia). R11 compliance should assign to Carlos (eng lead) + a reviewer (our legal counsel Miguel). I want to leave a comment on R2 saying "@sofia can you confirm the holdout curation with Manuel from CS by Friday?" Standard PM stuff. Comments, mentions, assignees.

**Observed**: Open R5's detail pane. I scan:
- ReqHeader (title, status, close) — no owner visible.
- ReqBody (description) — no assignee field.
- ReqMeta (priority / milestone / tags) — no owner / reviewer field.
- ReqDependencies (hidden until edges exist anyway).
- ReqLockPanel (lock state) — no owner.
- Danger zone (delete).

Nowhere in the detail pane is there an assignee, owner, or reviewer. No comment thread. No @mention field. No activity feed.

Per the bundle, backend routes for assignees / comments / activity **do not exist**. This is not a UI bug; it's an unbuilt feature.

**Reaction**: Phase 12.3 Q8 verbatim: "no one is assigned to anything. I see 'Demo User' on the shared view; no engineer names anywhere. For a PM the first question at standup is 'who's on this' and this product has no answer." The Phase 12.7 walkthrough confirms zero progress. No owner, no reviewer, no comment, no activity.

**Impact on my workflow**:
- I cannot run standup off this tool. Linear is where "assigned to X" lives.
- I cannot do async design review — no comment thread, no mention, no notify-on-change.
- I cannot see history — "who changed R2's priority from Must to Should?" No audit trail.
- I cannot hand off — no "Owner transferred from Rafael to Sofia."

This means the tool lives *alongside* Linear, not *instead of*. For SupportSift I'd mirror reqs into Linear tickets, assign there, comment there, and use this tool only for the lock + share + graph layers. Double-entry. That's a real tax.

**Friction events**:
- [BLOCKER for PM daily driver] No assignee field. Phase 12.3 Q8. Breaks standup.
- [BLOCKER] No comment thread. Breaks async collaboration.
- [Major] No activity / audit feed. Breaks change tracking.
- [Major] No reviewer field. Cannot enforce "legal signs off before Accept on R11."
- [Major] No mentions / notifications. Cannot alert @sofia.

**Delight events**: None. Task failed entirely.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | NO — fields do not exist |
| Q3 — know action was correct? | N/A |
| Q4 — recover if wrong? | N/A |

**Success**: **FAIL**. Feature absent entirely.
**Time bucket**: ~30s scanning the pane to confirm absence.
**Sentiment (1-5)**: **1/5**. Third hard gap after T3 and T8. In aggregate: no milestone-add UI, no edge-create UI, no assignee-or-comment — the three things I do most days as a PM are each blocked or absent. 

**Impact on Sean Ellis / WTP**: this confirms my Phase 12.3 Q8 complaint; it does not make it worse but it does not get better either. See PS5 / PS7 — this is the single biggest drag on Sean Ellis remaining at [b] rather than lifting to [a].

---

## T12 — Export / CLI / external integration

**Pre-expectation**: I want to push SupportSift's MUSTs into Linear as tickets, assigned to the ML + eng team. That's my core export. As fallback: a PDF for the CEO, or a Markdown dump for Notion sync. As an engineer-side nice-to-have: our engineers using Cursor + Claude Code would benefit from .cursorrules / CLAUDE.md generation — but that's not MY export; that's the eng team's import.

**Observed**: Click kebab (⋯) → "Export…" → drawer (same pattern as Share, different tab). Tab header: Export / Share, currently Export. Below:
- Label "Format"
- Radio group, 4 options:
  1. **CLAUDE.md** — "For Claude Code projects"
  2. **.cursorrules** — "For Cursor IDE"
  3. **AGENTS.md** — "Generic agent guidance"
  4. **hook config (JSON)** — "Claude Code / Cursor hooks" → `hooks.json`
- Rendered text preview below (read-only, mono font).
- Bottom buttons: Copy + Download.

All 4 options are engineer-side. Zero are PM-side.

**My needs**:
- Linear push — ABSENT. No Linear integration. No Jira. No Asana.
- Notion push — ABSENT. No MCP server mentioned.
- PDF — ABSENT.
- Markdown (generic) — ABSENT. CLAUDE.md is Markdown but it's templated for Claude Code, not a neutral dump.
- CSV / JSON — ABSENT for data pipelines.
- Slack digest — ABSENT.
- Scheduled export / email report — ABSENT.
- API key / webhook — ABSENT.

**Reaction**: Phase 12.3 Q11 verbatim: "objectively worse at integration with where I actually work (I don't see Linear/Slack/Figma connectors mentioned)." Phase 12.7 confirms this is not a soon-coming feature; the entire export drawer is designed for the engineer-side of the round-trip. I see where the product's positioning is aimed: at the moment of "spec → Cursor / Claude Code honors the spec," which is the landing page promise. That round-trip loop is engineer-facing.

The PM-side round-trip ("spec → Linear tickets → engineers pick up → status flows back") is not addressed at all. The AGENTS.md export is the closest thing to "generic," and even that is aimed at agent frameworks, not at human engineering workflows.

**What I'd do**:
- Copy the CLAUDE.md and hand it to Carlos for his Cursor workspace. That's meaningful — our engineers do use Cursor, and spec-drift is a real pain.
- Manually recreate SupportSift reqs as Linear tickets. Double-entry, 20 minutes of copy-paste for 13 reqs.
- For CEO: screenshot the guest view. Manual.
- For Notion: copy/paste the guest view or CLAUDE.md into a Notion page.

**Mismatch**: the .cursorrules / CLAUDE.md outputs are valuable to my engineers but I'm not their gatekeeper. My engineers would set their own Cursor workspace rules; they don't need me to hand them a file. So the export is valuable to a party who doesn't hold the seat.

As a PM, the absence of Linear push is the biggest single workflow break. That's a ~$20/mo gate for me — I would not pay for this tool *without* Linear push at some tier.

**Friction events**:
- [BLOCKER for PM workflow] No Linear / Jira / Notion push. Phase 12.3 Q11 verbatim. Breaks spec-to-ticket round-trip.
- [Major] No PDF / Markdown (generic) / CSV / JSON export. Breaks CEO / data-pipeline / Notion sync use-cases.
- [Major] Exports target the engineer-side even though the UI targets mixed PM + eng.
- [Minor] No scheduled export or email digest — can't auto-send the share link to Daniela every Monday.
- [Minor] No API-key surface — can't build a custom bridge to Linear myself.

**Delight events**:
- CLAUDE.md / .cursorrules / AGENTS.md / hook-config are real outputs that solve a real problem for our engineers. Carlos would value this.
- Copy + Download both supported.
- Rendered preview in the drawer lets me eyeball the output before copying. That's nice.

**Cognitive walkthrough**:
| Q | Answer |
|---|---|
| Q1 — know what to do? | YES |
| Q2 — find the right control? | YES — kebab / Export found |
| Q3 — know action was correct? | YES — preview is visible |
| Q4 — recover if wrong? | YES — close drawer, no side effects |

**Success**: partial — works for its designed use case (engineer-side export), fails for PM use case (Linear / Notion push).
**Time bucket**: ~40s to open the drawer, see the options, realize none fit my use case.
**Sentiment (1-5)**: **2/5**. The engineer-side exports are real; the PM-side integrations are entirely absent.

---

## Post-session questionnaire (PS1–PS9)

### PS1 — Overall task experience

| Dimension | Rating | Note |
|---|---|---|
| Ease of use | 2/5 | Two hard blockers (T3 add-milestone, T8 add-edge) plus one absent feature (T11 assign/comment). Completing tasks requires workarounds I can't ship. |
| Speed to complete | 2/5 | Detail pane is 2x slower than Notion, 4x slower than ChatPRD. Quick-add is title-only = many follow-up clicks. |
| Confidence in result | 3/5 | Autosave works once trusted. List and graph updates are real-time. But no confirmation toasts, no activity log, no "last saved" indicator. |
| Trust tool is ready for my workflow | 2/5 | As-shown, no. Missing milestones UI, edge UI, assignees, comments, Linear push, AI drafting. Ready as a *layer* on top of ChatPRD + Linear + Notion, not a daily driver. |

### PS2 — Would you use this tomorrow?

**Maybe.**

I'd install it for my team and try it for 2 weeks as a *scope-lock layer* on top of ChatPRD (for drafting) and Linear (for tickets). The graph view and shared link are genuinely useful artifacts for weekly CEO reviews and for explaining cut trade-offs. The exports (CLAUDE.md, .cursorrules) would help our engineers avoid Cursor drift, which is a real pain Carlos complains about monthly.

But I'd not migrate away from ChatPRD / Linear / Notion. Those remain my daily drivers. This tool is a specialty layer.

### PS3 — Top 3 persisting frictions

1. **No AI-drafting surface anywhere in the app.** The landing promises "your AI honors the spec" but the app itself has no AI-assisted authoring. Every req is hand-typed. ChatPRD's 1-sentence-to-PRD flow is the 2026 bar and this tool is below it by several years. Rank: **blocker-severity friction that persists across T2, T4, T5**. Estimated time-cost per day: 20–30 minutes of retyping.

2. **No assignee / comment / activity / audit anywhere.** "Who's on this" is the first PM question at standup; this tool has no answer. No mentions, no notifications, no handoff surface. **Blocker-severity across T5, T11.** I cannot run standup off this tool — Linear remains mandatory, so I'm in double-entry.

3. **No milestone creation UI and no edge creation UI.** Both are API-only. As a PM I can neither build my release plan nor populate the graph from scratch on a new project. The graph view, which I praised, is unusable on projects I create myself because I can't add edges. **Blocker-severity at T3 and T8.** These are the single most disqualifying gaps for new-user onboarding.

### PS4 — Top 3 delights

1. **The graph dependency view** (T7). Concept is right — force-directed with typed edges, colors for different edge types, detail pane on the right for in-place editing. When populated, it's the one view no other tool in my stack (Linear, Notion, ChatPRD) offers. Phase 12.3 Q10 stands: "for explaining cuts to CEO, this view is gold."

2. **The shared guest view** (T10). Clean, stakeholder-appropriate, progress bar at top, grouped by milestone. The single best PM-facing screen in the tool. Rafael-to-CEO Slack workflow would benefit.

3. **The exports (CLAUDE.md, .cursorrules, hook-config)** (T12). Not delight for *me*, but for my engineers. Carlos using Cursor daily would find CLAUDE.md + hook-config useful. In the round-trip picture, this is one working leg.

### PS5 — Revised Sean Ellis

**[b] Somewhat disappointed** (unchanged from Phase 12.3).

Shift rationale: The task-based walkthrough exposed two blockers (T3 no-add-milestone, T8 no-add-edge) that I didn't probe fully in Phase 12.3. That pushes me toward [c] "Not disappointed" in the sense that I cannot build a real project here without API access.

Counter-balance: T10 (guest view) and T7 (graph) remain genuinely useful *once* data is present. If the product team seeded my milestones and edges manually, the graph + shared link would still be a $20/mo tool I'd keep.

Net: I stay at [b]. Not [c] because the graph + share + export-for-engineers are real. Not [a] because the daily-driver PM surface (drafting + user story + AC + assignee + Linear push) is untouched.

**Specific task that most affected rating**: T5 (flesh-out detail pane). The triple-friction of no user-story template + no AC + no AI drafting makes the spec I author 2–4x slower and structurally weaker than Notion or ChatPRD. This is the specific friction that prevents [a].

### PS6 — Revised NPS (0–10)

**6** (down 1 from Phase 12.3's 7).

Rationale: I'd still mention to our eng manager and to PM friends at AI-heavy startups with the same caveat "it's engineer-leaning, use alongside ChatPRD not instead." The drop from 7 to 6 reflects the T3 / T8 blockers — "cannot create milestones or edges in UI" is an escape-hatch-required flag I'd warn PM friends about.

### PS7 — Revised WTP

- **Free tier hard requirement**: yes. I'd want to demo for my team before committing. At least a 14-day trial with full features.
- **Paid tier acceptable for this (as-shown)**: **$20/mo** (unchanged from Phase 12.3's "$20 max today"). Paid solely for graph view + shared link + engineer-side exports. I would not pay more today.
- **Ceiling before churn (as-shown)**: **$25/mo**. Anything above that, I cannot justify against the daily-driver gaps.
- **Ceiling after adding AI drafting + user story + AC + assignees + Linear push**: **$35/mo** (Phase 12.3 upper bound of $35). At that point it becomes a complement to ChatPRD worth 2x ChatPRD's price.
- **My startup will not cover this.** This is my out-of-pocket seat spend, so every dollar matters.

### PS8 — Top 3 fixes

1. **Add milestone-create UI + edge-create UI** (simple forms: "+ Add milestone" with name/goal/target-date, "+ Add dependency" inside req pane with type picker + req search). Estimated Sean Ellis lift: [b] → [b+] — removes the two hard blockers, allowing fresh users to build a project at all. Alone not enough to reach [a].

2. **Add AI-drafting entry points** (at project-create: "describe product, seed milestones + 10 reqs"; at req-create: "/draft from title with user story + AC"; at detail-pane: "suggest AC for this description"). Estimated lift: [b] → [a] Very disappointed, if paired with #3. This is the single biggest persistent friction across every task. The landing page promises AI; the app has none.

3. **Add user-story + acceptance-criteria first-class fields + assignee/reviewer fields + Linear push** (bundle: detail-pane structured fields, one-click export to Linear). Estimated lift: [b] → [a]. This is what makes the detail pane a real PRD authoring surface instead of a ticket form, plus closes the round-trip to engineering.

Net: fixes 2 + 3 together move Rafael to [a] Very disappointed. Fix 1 alone is necessary but not sufficient.

### PS9 — Open mic (60 seconds to the product team)

> Claro, look — the headline "Lock the scope. Your AI honors it." is the best tagline I've seen for the Cursor-drift problem. That problem is real, our engineers burn hours undoing Cursor's out-of-scope edits. I want you to win.
>
> But the app behind the headline is not built for me. I'm a PM. I write PRDs. I assign engineers. I push to Linear. I demo to a CEO. The *first* thing I look for on every tool — AI drafting, user story, acceptance criteria — is missing across the board. The *second* thing — assignees, comments, activity — is missing across the board. The *third* thing — Linear / Notion integration — is missing across the board.
>
> What you have that I can't get elsewhere: graph view, shared guest link, engineer-side exports for Cursor / Claude Code hooks. Keep those. They're a moat.
>
> Three asks:
> 1. Put AI drafting everywhere — "describe, I draft" — from project-create to req-detail.
> 2. Make the req detail pane a real PRD surface — user story + AC + metric + assignee + reviewer + linked Figma/Loom.
> 3. Ship Linear push (and Notion sync). Round-trip completes the value prop.
>
> I'd pay $35/mo for this tool if those three shipped. Today I'd pay $20 only for the graph and share. Without Linear integration I can't make it my daily driver. And please ship a "+ Add milestone" button. I can't believe I had to say that.
>
> Rename it "ScopeLock" or "IntentFence." "megaProduct" is an internal codename that escaped.

---

## Quant summary table

| Task | Success | Sentiment (1-5) | Time bucket | Key verdict |
|---|---|---|---|---|
| T0 Landing | Continue | 2 | 15s | Headline sharp; page targets engineers not PMs |
| T1 Land on projects | Pass | 3 | 8s | Clean, thin, no onboarding / import / AI assist |
| T2 Create project | Pass | 3 | 20s | 2-field form; no AI-seed, no template |
| T3 Add milestones | **FAIL (blocker)** | 1 | 3min search | No "+ Add milestone" UI — API-only |
| T4 Quick-add reqs | Pass | 2 | 25s for 4 | Title-only drop; no priority/milestone inline |
| T5 Flesh out reqs | Pass (degraded) | 2 | 12min for 9 | **Triple friction: no user story, no AC, no AI draft** |
| T6 Change status | Pass with learning curve | 3 | 3min | Accepted hidden from dropdown; reach via Lock |
| T7 Graph view | Pass with reservations | 4 | 3min | Best concept; missing legend, swimlane, filter |
| T8 Create dependencies | **FAIL (blocker)** | 1 | 4min search | No UI; API-only edge creation |
| T9 Find blocked | Partial | 2 | 30s graph trace | Graph works on small N; no list filter |
| T10 Share guest link | Pass | 4 | 40s | **Best screen in product**; missing metric column |
| T11 Assign / comment | **FAIL (absent)** | 1 | 30s | Zero assignee / comment / activity |
| T12 Export | Partial | 2 | 40s | Engineer-side works; no Linear / Notion push |

**Task success rate**: 7 pass (incl. partial) / 3 fail / 3 partial — roughly **54% pass, 23% fail, 23% partial**.

**Aggregate sentiment** (mean): **2.3 / 5**.

**Friction events totals**:
- Blockers: **4** (T0 GitHub-only auth soft; T3 milestone UI; T8 edge UI; T11 assignee/comment)
- Majors: **~24** across tasks (most concentrated at T0, T5, T10, T12)
- Minors: **~18**

**Delight events totals**: 
- 3 genuine delights: graph view concept (T7), shared guest view (T10), engineer-side exports (T12).
- ~6 minor delights: Escape to close, real-time list update, Copy button, Revoke confirm, inline project-create, priority dropdown is clean MoSCoW.

**Sean Ellis**: [b] Somewhat disappointed (unchanged).
**NPS**: 6 (down 1 from Phase 12.3's 7).
**WTP**: $20/mo as-shown; $35/mo with AI drafting + user-story + AC + assignees + Linear push.
**View preference**: list primary for backlog grooming, graph for storytelling (unchanged from Phase 12.3 Q18 [c] Both equally).

**Final verdict**: SupportSift can be partially specified in megaProduct, but only as a scope-lock layer on top of ChatPRD (drafting) and Linear (assignment, tracking). The tool does not replace either; it sits alongside them. For Rafael's daily PM workflow, the gaps at T3, T5, T8, T11, T12 are each independently disqualifying for "daily driver." The two genuinely differentiated surfaces — graph view and shared guest link — justify a $20/mo specialty seat, nothing more. To reach Phase 12.3's $35/mo ceiling and Sean Ellis [a], the product team must ship: AI drafting entry points, user-story + AC fields, assignee/reviewer fields, Linear push, and a milestone/edge creation UI.
