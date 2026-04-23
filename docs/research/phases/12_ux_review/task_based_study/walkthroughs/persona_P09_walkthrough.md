# P09 Raj — Task-based walkthrough (Phase 12.7)

> Product being spec'd: TenantHub (property management portal for Indian landlords, 10–50 units, UPI rent collection, Hindi/Tamil/English UI, ₹8L fixed-price 10-week contract)
> Persona ground truth: docs/research/phases/12_ux_review/interviews/persona_P09.md
> Team: Raj (Bangalore, lead) + Amit (offshore contractor #1) + Priya (offshore contractor #2). Distributed, Slack-first, AI-heavy workflow.

---

## T0 — Landing page decision

**Pre-expectation**: Before landing I assumed, ji, this is another Jira-lite that someone on Twitter was talking about. My contractor Amit sent me the link in Slack after he read a thread about "AI scope creep" — we had that exact problem last month, Claude Code committed a whole Tailwind migration nobody asked for on the Mahindra Finance engagement. So I'm hoping this is the fix for that specific pain. But nine out of ten times these landing pages tell me nothing useful and I have to go hunt for pricing in their footer.

**First 10 seconds — attention pulls**:
- Headline "Lock the scope. Your AI honors it." — my eyes went straight here. Two lines, white on dark. "Lock the scope" is speaking my language, haan, this is exactly what I wrote in my Slack rant to Amit last week.
- Sub-headline "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits." — yes, okay, so this confirms it. Claude Code and Cursor, both. My team uses Cursor mostly, Amit uses Claude Code directly. Good, covered.
- Violet "Sign in with GitHub" button — single CTA. Good, I don't have decision fatigue. But GitHub-only tells me this is developer-only; my non-dev clients are not going to sign up.
- Then my eye goes looking for pricing. Nothing. No pricing link top-right, no "Plans" in header, nothing in footer — wait, there is no footer. Arre.

**Decision**: I'm going to sign up with GitHub because the headline caught me, but I'm making a mental note that I need to probe pricing before I put my team's data in. If this turns out to be enterprise-only after I create a project, I will leave. Probability I'll actually stick: maybe 40%.

**Sentiment**: 3/5. Headline is compelling, no-price anxiety is real.

**Friction events**:
- F0.1 [Major] No pricing visible anywhere. For my 3-person India shop this is the #1 thing I check. I have to assume the worst ($20/user/mo enterprise range).
- F0.2 [Minor] GitHub-only sign-in. My client who ends up getting shared link won't have a GitHub account — but okay, landing page is for the developer, I suppose.
- F0.3 [Minor] No "How it works" section. I'm being asked to hand over my codebase scope to a tool I cannot see running. Would like a 20-second explainer gif showing the hook in action.
- F0.4 [Minor] No footer — no privacy policy, no terms. For my client NDAs I always skim these. Missing footer makes me trust the product less, not more.

**Delight events**:
- D0.1 Headline. "Lock the scope. Your AI honors it." is genuinely the clearest positioning I've seen for this category. Better than "Intent Engineering Platform" (Pathmode).
- D0.2 Explicit mention of Claude Code AND Cursor. Not vague "AI integrations" — specific tools. I trust this more than generic marketing copy.

**Q1 know what to do?** YES — single CTA, obvious.
**Q2 find the right control?** YES — button is large and unambiguous.
**Q3 know action was correct?** PARTIAL — clicking redirects to GitHub, so I know something happened, but I don't know what I'll see after OAuth.
**Q4 recover if wrong?** PARTIAL — OAuth is reversible but no way to evaluate the product without signing in; no pricing or demo-without-login.

---

## T1 — Sign in & land on projects

**Pre-expectation**: After OAuth I expect to see an empty dashboard or an onboarding screen — "Create your first project", maybe a sample project to poke around, hopefully a banner asking if I want to import from Google Sheets or Notion. If I'm lucky there will be a "watch a 60-second tour" button.

**First 10 seconds**:
- Top header: "megaProduct" wordmark on the left (purple) and a "+ New project" button on the right, plus my avatar. Clean.
- "Your Projects" H1.
- Three seed project cards. Wait — three seed projects? These are not mine. These are demo data the product seeded for me? Or are they from the previous GitHub user's session?

Let me look closer. One card says "megaProduct MVP" with "~21 reqs, 3 milestones". Okay, so this is dogfood — the product team uses their own tool and they let me see it. Interesting. Two other cards look sparser. So the seeded data is a sample for me to explore, not my data.

**Observed project list**: 3 seed projects. "megaProduct MVP" looks meaningfully populated. Other two are skeletons.

**Missing elements (Raj's mental model)**:
- No team / workspace selector. For my 3-person shop I was expecting to see "TenantShop Bangalore" workspace with my team members listed.
- No "Recent activity" feed. For team awareness I want to see "Amit updated 3 reqs yesterday".
- No "Invite teammate" button. How do I add Amit and Priya?
- No import button. I have 200+ rows in Google Sheets on the Mahindra Finance project I want to pull into this thing.
- No search for projects. Fine for 3 cards, but if I grow to 12 engagements a year, this becomes a problem.
- No archive / close-out affordance. My finished contracts don't go away, they should archive.

**Decision**: TenantHub is not in this list. I need to create it. Let me click "+ New project".

**Sentiment**: 3.5/5. Clean and not overwhelming — a relief compared to Jira's sidebar nightmare. But the seeded sample projects feel like someone else's data and I'm not sure how to hide them, and the missing team primitives are a flashing red light for me.

**Friction events**:
- F1.1 [Major] No team / workspace concept visible. I cannot tell if my contractors will see my projects or if everything is per-user. For a team lead, this is disorienting.
- F1.2 [Minor] Seeded demo projects clutter my list. Would prefer "Would you like to explore a sample?" dialog so I can dismiss if I don't want them.
- F1.3 [Minor] No import-from-Sheets CTA. I have legacy data.

**Delight events**:
- D1.1 Layout is clean. No clutter. Feels like Linear-lite, which is a compliment.
- D1.2 "+ New project" is prominent and obvious.

**Q1 know what to do?** YES — I want to create a project, the button is obvious.
**Q2 find the right control?** YES.
**Q3 know action was correct?** N/A — haven't clicked yet.
**Q4 recover if wrong?** PARTIAL — no undo, but creating a project seems low-stakes.

---

## T2 — Create new project

**Pre-expectation**: I click "+ New project", a form appears or a modal opens. I enter "TenantHub", a short description, submit. I end up inside the project with empty milestone bar and empty req list. Maybe an onboarding nudge "Add your first milestone" or "Describe your product and we'll draft requirements" — this second thing would genuinely delight me if it existed given the AI-first pitch.

**First 10 seconds**:
- Click "+ New project" top-right.
- Inline form appears (not a modal — good, modals steal focus). H2 "New Project". Name input. Description textarea (2 rows). Two buttons: "Create" primary, "Cancel" ghost.
- That's it. No template selector ("Start blank / MVP / PRD"), no AI-draft entry, no language setting (unfortunate for my bilingual product).

I type:
- Name: `TenantHub`
- Description: `Property management portal for Indian landlords with 10-50 units. Rent collection via UPI, maintenance ticket tracking, tenant messaging. Hindi/Tamil/English UI.`

I click Create. Form submits, I see a new card appear in the list, and clicking it takes me into the project detail.

**Where is the "Create" button?** Obvious — top-right of /projects, same place as every other SaaS.

**Is there a description field?** Yes, but only 2 rows. For a 10-week engagement I'd like to paste a full pitch (30+ lines) with client name, budget, delivery date. The 2-row textarea signals "keep it short". I keep it short because I don't want to fight the UI.

**Preview / template / AI-assist?** None. I'm mildly disappointed. Expected at minimum a "Start from a template (SaaS MVP / Spec / Roadmap)" selector. The AI-first pitch on the landing page raised my expectation that I could paste my Upwork brief and get drafted requirements; I got a 2-row textarea and a Create button. Feels inconsistent.

**Time bucket**: <30 seconds to complete. Very fast.

**Decision**: Submitted. Project created. I'm inside TenantHub's empty detail page.

**Sentiment**: 3.5/5. Fast, no friction, but underwhelming for an AI-first tool.

**Friction events**:
- F2.1 [Minor] No template selector. Agency workflow means I build similar projects repeatedly — "Web app + bilingual + payments" is my most common shape. Templates would save 5 minutes per project.
- F2.2 [Minor] No AI-draft from description. The landing page promised AI-native; here I'd expect "Describe your product, we generate initial milestones + requirements". This is the one place where AI-draft is obvious and it's absent.
- F2.3 [Minor] Description field only 2 rows. I've truncated my real description because the UI signals "brief only".

**Delight events**:
- D2.1 Inline form, not a modal. Keeps me in the flow.
- D2.2 Creation is fast — no page reload friction.

**Q1 know what to do?** YES.
**Q2 find the right control?** YES.
**Q3 know action was correct?** YES — card appeared in list, clicking navigated into it.
**Q4 recover if wrong?** PARTIAL — I see no "delete project" or "edit name" affordance yet. Hope it's in the project kebab.

---

## T3 — Add milestones

**Pre-expectation**: I'm inside the empty TenantHub project. I see the MilestoneHeader bar second-row. I expect a "+ Add milestone" button at the end of the row, or a "+" chip. I click it, get a form for name + target date + goal description, submit, and it appears as a chip. I'll do this three times for M1 Rent collection MVP, M2 Maintenance + bilingual, M3 Launch.

**First 10 seconds**:
- I see the top bar with "megaProduct" wordmark, "TenantHub" project name, View toggle (List/Graph), kebab menu, avatar. Okay.
- Second row — the MilestoneHeader. I see an "All" button. But... that's it? No chips yet because no milestones exist. And no "+" button at the end of the bar. No "Add milestone" anywhere I can see.
- Let me check the kebab menu. Opens. "Export…" and "Share…". No "Add milestone".
- Let me try right-clicking on the empty milestone bar. Nothing happens — browser context menu.
- Let me scroll. Let me look in the requirement detail area. Nothing about creating milestones.

Arre yaar. Where is it?

**Is there an obvious "Add milestone" button / inline-add?** NO. I'm stuck.

I spend another 40 seconds scanning the screen for any hidden affordance. I try clicking the "All" chip — nothing useful. I try pressing "+" on the keyboard — nothing. I try clicking the "megaProduct" wordmark to see if there's a global settings page with a "Create milestone" — no, it goes back to /projects.

I go back to /projects, click TenantHub again. Same state. Still no way.

**Decision**: I am blocked. This is a UI-level blocker. I suspect there's an API endpoint (`POST /projects/:id/milestones`) because the app clearly has milestones — the seeded megaProduct MVP project has "v0 Foundation Fix" etc. — but there is no UI button for me to trigger it.

As Phase 12.3 noted I am patient enough to probe the API via curl... in theory. In practice, in the middle of a 10-week fixed-price engagement on a Tuesday afternoon, I am not going to open a terminal and reverse-engineer an undocumented API surface to create a milestone. I'd tell Amit in Slack "this tool has a half-built milestone feature, abandoning for now" and go back to Google Sheets with my milestone column.

This is a severe issue. If I were doing a formal evaluation I would mark this test failed here and record "cannot complete primary setup flow."

**Time bucket**: 2+ minutes spent hunting. Task FAIL.

**Sentiment**: 1/5. Deflating. The screen says "milestones" and the product is built around milestone-scoped locking, but I cannot create one in the UI.

**Friction events**:
- F3.1 [Blocker] No "Add milestone" button in MilestoneHeader. Cannot create milestones in UI. This kills onboarding.
- F3.2 [Major] Stimulus_bundle.md confirms API-only creation. No onboarding hint, no empty-state call-to-action ("Create your first milestone" in the bar). Simply absent.
- F3.3 [Minor] Kebab menu items are just Export and Share — I would put "Add milestone" here at minimum as a fallback.

**Delight events**:
- (none)

**Q1 know what to do?** YES — I want to add a milestone, conceptually.
**Q2 find the right control?** NO — there is no control.
**Q3 know action was correct?** N/A — could not act.
**Q4 recover if wrong?** NO — no recovery because there was no action to undo.

**Proceed strategy**: For the rest of the walkthrough I will pretend (as the protocol allows) that milestones "magically exist" because the seeded dogfood project has them — I treat this as "assume M1, M2, M3 appeared" — but I flag this as a blocker that in real life would have ended the evaluation for me.

---

## T4 — Add first 4 requirements (quick-add bulk)

**Pre-expectation**: I navigate to the list view (which is default). I see a bottom input "Type title, press Enter". I type each of the 4 requirements, press Enter between. They appear in the list with default status (draft). I hope quick-add also lets me set milestone inline, because my four reqs belong to M1 specifically.

**First 10 seconds**:
- Bottom of the RequirementList (280px left sidebar) I see input: "Type title, press Enter". Found it, good.
- I start typing: `Landlord signs up with phone OTP` → Enter.
- Row appears at the bottom of the list with a grey status dot (draft). Small animation. Title truncates a bit but fine.
- Next: `Landlord adds a property with address and unit count` → Enter. Appears.
- Next: `Landlord adds tenants per unit with phone + rent amount` → Enter. Appears.
- Next: `System sends monthly UPI rent invoice via Razorpay link` → Enter. Appears.

All four added. Quick. But — and this is the critical thing — they are in the "Unassigned" section because I never chose a milestone. Default milestone in quick-add is "— none —".

**Does quick-add allow priority/milestone assignment?** NO. Title only.

**Clicks to add 4 reqs with priority + milestone set?** If I want priority + milestone set on each, I have to:
1. Quick-add title (1 Enter)
2. Click the row to open detail (1 click)
3. Click Priority dropdown, pick Must (2 clicks)
4. Click Milestone dropdown, pick M1 (2 clicks)
5. Close detail pane (1 click)
= ~6 interactions per req. 4 reqs = 24 interactions.

For a 3-person team doing 12 agency engagements a year, each with ~20 requirements to spec, this is 240 clicks per engagement. That's genuinely annoying. A bulk-edit mode would save hours.

**When do newly-added reqs "settle"?** Feels snappy. I don't notice an optimistic-update lag in the stimulus. Good.

**Input feels natural?** Yes — Linear-like. Enter to create, input clears, next one. The flow is good for the title-only case.

**Decision**: Accepted the default "— none —" milestone for now. Added all 4 titles. I'll set priority and milestone in T5 when I'm flushing out detail. This is fine — but I'd prefer if the quick-add inherited the currently-focused milestone filter. i.e. if I had M1 chip selected in the header, quick-add should default-assign to M1.

**Sentiment**: 3.5/5. Fast for titles, but the inherit-milestone miss is a real workflow inefficiency.

**Friction events**:
- F4.1 [Major] Quick-add does not inherit selected milestone. I currently have "All" selected, so they go to Unassigned; I'd like to filter to M1 first and have my adds flow into M1 automatically.
- F4.2 [Major] Quick-add has no priority. For my agency flow, every new req has an implicit MoSCoW — usually MUST when I'm drafting. One-keypress priority toggle would be nice.
- F4.3 [Minor] No bulk-add mode. I cannot paste 4 lines and get 4 reqs. Mega-paste from my email brief would save me 10 minutes.

**Delight events**:
- D4.1 Enter-to-create is responsive.
- D4.2 Input clears ready for next entry — standard but done right.

**Q1 know what to do?** YES — input clearly labeled.
**Q2 find the right control?** YES — at the bottom, visible.
**Q3 know action was correct?** YES — rows appear immediately.
**Q4 recover if wrong?** PARTIAL — I can click a req and delete, but bulk-delete is not visible for "oops I added 4 in wrong section".

---

## T5 — Flesh out remaining requirements + set priority + milestone

**Pre-expectation**: I open each remaining req, set priority, set milestone, add a description, maybe add an assignee (Amit for the Razorpay webhook, Priya for the UI work, me for architecture). The detail pane should have priority + milestone + tags + description + assignee + acceptance criteria — this is my full mental model. Then ideally an @mention below so I can say "@Amit can you confirm Razorpay sandbox credentials".

**First 10 seconds**:
- I click on req R5 "Tenant pays via UPI link; system records payment status" in the list.
- Right panel opens, showing the ReqHeader with editable title, a Status dropdown (showing Draft), and a Close button.
- ReqBody: a Description textarea, 8 rows, placeholder "Describe the requirement…".
- ReqMeta: Priority dropdown (Must/Should/Could/Won't), Milestone dropdown, Tags input.
- ReqDependencies section: hidden because no edges yet.
- ReqLockPanel: "Requires review/accepted/rejected status before locking" messaging.
- Bottom: "Delete requirement" red button.

I scroll up and down looking for the assignee field. Not there. I scroll looking for comments. Not there. I scroll for activity log. Not there. I scroll for acceptance criteria. Not there. I scroll for user-story template. Not there.

**Detail pane layout — what's there, what's missing**:

Present: Title, Status, Priority, Milestone, Tags, Description (plain textarea), Lock panel, Delete button.

Missing (my mental model):
- **Assignee / Owner field** — my biggest Phase 12.3 gripe, confirmed here. For a 3-person team I literally cannot tell which contractor owns which req. This single absence collapses the value of the tool for me by 60%.
- **Acceptance criteria / rubric** — every req on my Upwork contract has AC like "tenant receives SMS within 30 seconds, invoice PDF downloadable, payment.captured webhook idempotent". Without AC I cannot hand a req to Amit and trust he'll build it right.
- **User story template** — "As a landlord / I want / So that". Not critical but helpful for my junior contractor Priya.
- **Comments thread** — my Phase 12.3 #1 missing feature. @Amit, @Priya, threaded discussion. Not here.
- **Activity log** — who changed what when. Not here.
- **Attachments** — I want to attach the Razorpay docs PDF, a client-sent screenshot of their old WhatsApp rent reminder, a mock from my designer.
- **Business-impact / metric** — ₹ revenue impact, customer count affected. Non-critical but useful for my PRD presentations.
- **Effort estimate / story points** — for my Upwork time-tracking I want rough hours. Not here.
- **Due date** — target week. Milestone has implicit target-week in my head, but individual req target would help.
- **Linked PR / issue** — my dream is this would link to Amit's GitHub PR automatically via the hook mentioned on landing. Not evident here.
- **Rich text** — plain textarea only. No bullet lists, no code blocks. For a spec document that is weak. Razorpay webhook payload JSON needs a code block; without monospace it's a wall of text.
- **AI drafting entry** — most painful miss given the landing page. I want "/draft AC from title" to generate acceptance criteria from my title.

**What I actually do**:
For R5 through R12, I painfully click each, set Priority (dropdown → Must/Should/Could), set Milestone (dropdown → M1/M2/M3), and paste a description from my Sheets. No AC, no assignee, no comments. Each req takes about 45 seconds.

Rich text is absent, so when I paste the Razorpay webhook payload structure, it becomes wall-of-text. I give up and just write "see Razorpay docs" instead. My contractor Amit will now have to ask me in Slack what the payload looks like. That's exactly the coordination overhead I was hoping this tool would remove.

**Autosave behavior**: I change Priority, click outside, and when I reopen the field it's persisted. Good, no explicit Save button. But no visible "Saved ✓" confirmation either. For the first couple changes I'm anxious whether it actually saved. After 3 reqs I stop worrying.

**Success verdict**: Partial. I got priority + milestone on 8 reqs. I did NOT get assignee, AC, comments — because they don't exist. For a team-mode user like me, this means the tool holds a partial view of my work. I'll still need Google Sheets for the "who owns it" column and Slack for the "here's the AC". So the tool fragmented my workflow instead of consolidating it.

**Time bucket**: ~6 minutes to flesh out 8 reqs at priority + milestone + description. Would have been ~12 minutes if I also had to set assignee + AC + comments fields that aren't here.

**Sentiment**: 2/5. This task exposes the tool's biggest weakness for team-mode users. Every req I touched reminded me of a missing primitive.

**Friction events**:
- F5.1 [Major — near-Blocker] No assignee field. Entire team-workflow value proposition is undermined. I cannot say "Amit owns R5" in the tool. This alone is why I rated [b] Somewhat in Phase 12.3 and it hasn't changed.
- F5.2 [Major] No acceptance criteria field. For a fixed-price contract, AC is the definition of "done" — without them I cannot contractually sign off.
- F5.3 [Major] No rich text / code blocks. Razorpay webhook specs need code formatting. Plain textarea feels like a 2010 wiki.
- F5.4 [Major] No AI-draft button. Landing page promised AI-native; detail pane is 100% manual. Cognitive dissonance.
- F5.5 [Minor] No "Saved ✓" confirmation on autosave. Mild anxiety.
- F5.6 [Minor] No effort estimate, no due date. Nice-to-haves missing.
- F5.7 [Minor] Default milestone issue carries over from T4: when I quick-added earlier, they went to Unassigned; now I'm manually re-parenting. Extra clicks.

**Delight events**:
- D5.1 Autosave on blur works well once I stopped checking.
- D5.2 Priority and Milestone dropdowns are crisp, keyboard-friendly.
- D5.3 Status dropdown nicely hides "Accepted" — it's only reachable via Lock. I didn't know this was how it worked, but I like the idea that accepting requires an explicit lock ritual. Force of scope discipline.

**Q1 know what to do?** YES — dropdowns clearly labeled.
**Q2 find the right control?** PARTIAL — found priority and milestone, did NOT find assignee (doesn't exist).
**Q3 know action was correct?** PARTIAL — autosave works but no visible confirmation.
**Q4 recover if wrong?** PARTIAL — I can change values, but no undo history, no audit log.

---

## T6 — Change status on 2 requirements

**Pre-expectation**: I open R1 ("Landlord signs up with phone OTP") and want to mark it Accepted. I'll click the Status dropdown, expect to see 7 options, pick Accepted, done. Repeat for R12 and R5 (R5 goes to In Review since I'm validating the webhook in Razorpay sandbox first).

**First 10 seconds**:
- Click R1 in list. Detail pane opens.
- Status dropdown at top right of the ReqHeader. Click it.
- Options appear: Draft / Active / In Progress / In Review / Rejected / Archived.
- Wait — I count six, not seven. Where is "Accepted"?
- Oh — stimulus notes say Accepted is hidden from the dropdown, reachable only via the Lock flow (ReqLockPanel) once the req is at review/accepted/rejected status.

Hmm. So to mark R1 Accepted, I first need to change it to In Review, then use the ReqLockPanel's "Lock" button. Okay.

Let me try. I change R1 status to In Review. The pill updates (indigo dot). The status dropdown now shows "In Review". Good.

Now I look at ReqLockPanel. Message: "Requires review/accepted/rejected status before locking" — but I just went to review, so should be eligible. Is there a "Lock" button? Stimulus says "button only when req is in status=review/accepted/rejected." Okay, should be there now.

I click Lock. Status flips to Accepted. Green dot. Padlock icon appears next to title in the list. Good.

Now R12. Same dance: change to In Review, then Lock. Accepted. Done.

Now R5 — I just want In Review, not Accepted. So I click Status dropdown and pick In Review. Done. Don't click Lock.

**What are the 7 statuses? Are they self-explanatory?**

- Draft (grey) — okay, clear, initial state.
- Active (violet) — "being worked on" per stimulus. Wait, but we have In Progress too. What's the difference between Active and In Progress? I'm guessing Active = "picked up, thinking about it" and In Progress = "coding right now". But honestly as a team lead I would merge these. Confusing.
- In Progress (amber) — clearer.
- In Review (indigo) — clear, awaiting review.
- Accepted (green) — reached only via Lock. I find this non-obvious; stimulus bundle confirms it was a convention the designer chose.
- Rejected (red) — "decided not to do" per stimulus. Okay, but in Phase 12.3 I worried about status-from-Must-to-Won't cascade. Same concern here: if I reject, does it cascade to my contractor's Claude Code hook? Unclear.
- Archived (dark grey) — hidden from active work.

So my pain is (1) Active vs In Progress feels redundant; (2) the Lock-to-Accept ritual is hidden and takes me a minute to discover; (3) no cascade warning.

**Confirmation dialog on destructive status change?** No. If I pick Rejected for R5 by mistake, there's no "Are you sure? This will mark the req as won't-do." Phase 12.3 Q9 flagged this. Still flagged.

**List view update in real time?** Yes — status dot and padlock icon update instantly. Good.

**Decision**: R1 and R12 Accepted (via Lock), R5 In Review (direct). Done but with friction on the Accepted path.

**Time bucket**: 3 minutes including the discovery of the Lock-flow. Would have been under 1 minute if Accepted were a straightforward dropdown option, but I understand the design intent (force scope discipline) — it's a feature, not a bug, and I like it on reflection.

**Sentiment**: 3.5/5. Discoverability of the Lock flow is rough, but once understood, the ritual feels right.

**Friction events**:
- F6.1 [Major] Accepted status not in dropdown — discoverability problem. First-time users will hunt.
- F6.2 [Minor] Active vs In Progress overlap. Redundant semantics.
- F6.3 [Major] No confirmation on Rejected. Same as Phase 12.3 Q9.
- F6.4 [Minor] No activity log — I can't see that I just changed R1, no audit trail, no "changed by Raj 2 min ago".

**Delight events**:
- D6.1 Lock flow is a clear scope-discipline mechanism once discovered. Addresses my "my contractor commits accepted-reverted reqs" pain. If discoverability improves, this is a real differentiator.
- D6.2 Status colors are visually distinct enough in the list view. I can scan dot colors to see state.

**Q1 know what to do?** YES.
**Q2 find the right control?** PARTIAL — status dropdown obvious, but Accepted path hidden in ReqLockPanel.
**Q3 know action was correct?** YES — list dot updates immediately.
**Q4 recover if wrong?** PARTIAL — can change status back but no undo trail; Rejected has no confirm.

---

## T7 — Switch to graph view; interpret connectivity

**Pre-expectation**: I click the View toggle from "List" to "Graph". I expect to see my 12 TenantHub reqs as nodes, the 5 dependencies I planned as edges, and… hmm, since I haven't actually created dependencies yet (that's T8), I'll see 12 orphan nodes floating. Probably in a row at the bottom, per stimulus. I expect to use this view sparingly — Phase 12.3 Q3 I said "once a week, not daily".

**First 10 seconds**:
- Click View toggle top-right. Switches to Graph. URL becomes `/projects/:id?view=graph`.
- Cytoscape graph loads. Force-directed layout.
- Since I have no edges, all 12 nodes are orphans — they land in a line at the bottom of the viewport, just like stimulus notes warned. Looks like a debug overlay, exactly as Phase 12.3 noted.
- No legend for colors. No legend for edge types (but I have no edges anyway).
- No filter bar. No search to "jump to node".
- Node size is 16px base + edgeCount × 6 — so all my orphans are min 20px, same size.

**Is the toggle obvious?** YES — pill toggle top-right, sensible placement.

**First visual impression**: For the current state of my empty graph — frankly underwhelming. A row of dots at the bottom. I know why (no edges yet) but a first-time user would think "this is broken".

If I imagine this when I've added my 5 dependencies (per T8 plan) — R3→R2, R4→R3, R5→R4, R7→R6, R9→R5 — I'd have a chain R2→R3→R4→R5→R9 and a side-chain R6→R7, plus 5 orphans (R1 OTP, R8 bilingual, R10 thread, R11 PDF export, R12 multi-tenant). That's a mildly informative picture of "what depends on what for the rent flow". Useful for Monday-morning overview or for explaining to my client "here's why we can't ship rent invoices before tenant list".

**What's understandable without a legend?**

- Dot colors — stimulus bundle has 7 colors (draft grey, active violet, in_progress amber, review indigo, accepted green, rejected red, archived dark). Without a legend, I'm guessing. I correctly infer green = good, red = bad, grey = not-started. I'm lost on violet vs indigo vs amber without hovering.
- Edge colors (hypothetical, once I have edges) — parent_of violet thick, depends_on indigo, blocks red, relates_to grey thin, conflicts_with red dashed, refines grey thin. Without a legend I'd need to experiment or read docs. For a 3-person team I'd ping Amit in Slack "what does the violet line mean" — that's the tool creating coordination overhead instead of removing it.

**What's confusing?**
- Orphan row at bottom. Looks like UI debris. Recommend dimming or sequestering.
- No node search. With 12 nodes fine; with 60+ nodes on a bigger project (Mahindra Finance had 80+ reqs), finding a specific one would be painful.
- No layout switcher. Phase 12.3 Q20 I said I'd prefer hierarchical over force-directed. Force-directed works for "big picture" but hierarchical (Project → Milestones → Reqs → Dependents) is how I explain scope on a whiteboard.

**Can I identify my just-added reqs?** Partially. If I hover I imagine I see titles; the labels below each node (per stimulus) help. But with 12 grey orphan dots in a row, they look identical at first glance.

**Time to visually locate R5 "Tenant pays via UPI link"?** About 8 seconds because I have to read labels across the orphan row. Search would make it 2 seconds.

**Would Raj prefer graph as primary (H1 signal)?** NO. Confirming Phase 12.3 Q18 answer [a] List only. Graph is a weekly Monday-morning overview for me, not daily. Day-to-day I scan by milestone and status in the list. For my 3-person shop it's list-first, graph as supplementary.

**Decision**: Switch back to list for the rest of the walkthrough. I'll come to graph again in T9 to see blocked items (if possible).

**Sentiment**: 2.5/5. Graph is implemented but without legends, search, or layout options it feels like a tech demo more than a tool. The orphan-row issue is visually degrading.

**Friction events**:
- F7.1 [Major] Orphan row at bottom looks like debug overlay. Phase 12.3 convergent finding, still here.
- F7.2 [Major] No legend for node colors. First-time users cannot decode status.
- F7.3 [Major] No legend for edge types. Edges are the entire reason for this view.
- F7.4 [Minor] No layout switcher. Hierarchical would serve my whiteboard mental model better than force-directed.
- F7.5 [Minor] No node search / jump-to.

**Delight events**:
- D7.1 Toggle is obvious and switching is fast.
- D7.2 When I imagine my future chain of rent-flow dependencies, the graph does help me see the critical path. Value is real, just hidden behind usability gaps.

**Q1 know what to do?** YES — toggle clear.
**Q2 find the right control?** YES — pill is top-right.
**Q3 know action was correct?** YES — view switches.
**Q4 recover if wrong?** YES — toggle back to list easily.

---

## T8 — Create 3-5 dependencies (edges)

**Pre-expectation**: Here's where I want the graph view to earn its keep. I have 5 dependencies to create from TenantHub plan:
1. R3 depends on R2
2. R4 depends on R3
3. R5 depends on R4
4. R7 depends on R6
5. R9 depends on R5

I expect either:
- Drag-connect in graph view (click on R3, drag line to R2, edge appears).
- An "Add dependency" button in the RequirementDetail pane with a picker for target + edge type.

**First 10 seconds (trying graph view)**:
- I click R3 node in graph. Node selects, right panel opens with R3 detail.
- I don't see a drag handle, no affordance that says "drag to connect".
- I right-click on R3 node — just browser context menu. No edge-creation menu.
- I click R3 and try to drag to R2 — no connector line appears. Nothing happens.

So graph has NO drag-to-connect. This is disappointing because graph-first tools (Obsidian, Miro, Whimsical) all support drag-to-connect — it's the table stakes interaction.

**Second attempt (list view detail pane)**:
- I switch to list, open R3 detail. Scroll.
- I see the ReqDependencies section is hidden because no edges exist yet.
- I look for an "Add dependency" button. None in ReqDependencies area.
- I look in the kebab / more-options. Nothing.
- I look at ReqLockPanel. Nothing about dependencies.
- I scroll to the bottom. Delete button. Nothing else.

**Stimulus bundle confirms**: "no 'Add dependency' button, no drag handles, no edge-type picker in the UI. Creating dependencies is only possible via API (`POST /projects/:id/edges`)."

Arre — same pattern as milestones. The backend exists, the UI does not.

**Decision**: I am blocked on edge creation the same way I was blocked on milestone creation. In real life I would either (a) open Postman and hand-craft 5 POST requests against the API, which takes 20 minutes of spelunking OpenAPI docs if they exist, or (b) give up and document dependencies in my Google Sheet's "blocks" column.

Given I'm on a Tuesday afternoon in the middle of a client call, (b) is what I actually do. I close the tab.

**Time bucket**: 2.5 minutes of hunting, then FAIL.

**Sentiment**: 1/5. This is the second UI blocker in the walkthrough (after T3 milestones) and they're both "feature exists in backend but no UI to invoke". For a product pitched as graph-first, NOT being able to create edges in the graph is an existential contradiction. My Phase 12.3 rating of [b] Somewhat is holding here but barely — this is the kind of miss that pushes me toward [c] Not disappointed on revisit.

**Friction events**:
- F8.1 [Blocker] No UI to create dependencies. For a graph-first tool, this is a category-defining gap. Users can view edges (in seeded data) but cannot author them.
- F8.2 [Major] Graph view has no right-click menu, no drag-to-connect, no keyboard shortcut to create edges.
- F8.3 [Major] RequirementDetail has no "Add dependency" affordance. Even a simple dropdown "This req depends on: [select target]" would solve the most common case.
- F8.4 [Minor] Edge types (6 variants) exist in data model but user has no way to express them.

**Delight events**:
- (none)

**Q1 know what to do?** YES — I want to create a dependency.
**Q2 find the right control?** NO — does not exist.
**Q3 know action was correct?** N/A.
**Q4 recover if wrong?** N/A.

**Proceed strategy**: Same as T3 — I pretend (per protocol) that 5 edges exist magically and continue. In real life this is a second show-stopper.

---

## T9 — Find blocked requirements

**Pre-expectation**: "Which of my reqs are blocked by an unfinished upstream?" For TenantHub: R4 (invoice) is blocked until R3 (add tenant) is done; R5 (record payment) blocked until R4; R9 (dashboard) blocked until R5; R7 (assign contractor) blocked until R6.

In list view I expect a filter chip "Show blocked" or a visual indicator next to blocked reqs (maybe an orange dot, or a "⛓ waiting on R3" label).

In graph view I expect a visual highlight if I click an upstream node — downstream nodes light up, or there's a "Show path from X" mode.

**First 10 seconds (list view)**:
- I look at the RequirementList. Each row has a status dot, title, and a 🔒 icon for locked. No blocked indicator.
- I look at the MilestoneHeader. Filter chip is "All" + milestone names. No "blocked" filter.
- I scan the ReqDependencies section of R4 (hypothetical with edges). I'd see "Depends on: R3" under Incoming. But this requires me to click each req individually and read. No cross-cutting view.

**Second attempt (graph view)**:
- Switch to graph. Click R3 node. Right panel opens to R3 detail.
- Does the graph highlight R3's downstream dependents? Stimulus says "Clicking a node selects it (highlights via cytoscape + calls onSelectNode)". So the node is highlighted but downstream nodes are not visually distinguished — no pathfinding.
- Edges from R3 would be visible as lines, so I can trace R3 → R4 → R5 → R9 by eye. But "blocked" as a status (upstream not Accepted) is not visually coded.

**What would Raj want added?**
- A "Blocked" filter chip in MilestoneHeader or a toggle in the list sidebar.
- A visual indicator on the req row: orange badge "blocked by R3" or similar.
- In graph, a "Show path from X" mode — click R3, downstream highlights, upstream dims. Or a "Show blocked" global toggle that dims all non-blocked nodes.
- At minimum, in ReqDependencies section, show upstream's status — "Depends on: R3 (Active)" instead of just "R3". If upstream is not Accepted, add "⛓ blocked" badge.

**Decision**: I cannot efficiently answer the question. I would do it manually: open each req, check Incoming dependencies, manually cross-reference against the upstream's status. For 12 reqs maybe 6 minutes. For 80 reqs (Mahindra scale), this is 40 minutes and I'd just not do it.

**Time bucket**: 3 minutes hunting + mentally mapping. Call it partial success (I can answer by brute force), but not a quick answer.

**Sentiment**: 2/5. Phase 12.3 Q5 I predicted this exact friction. Confirmed.

**Friction events**:
- F9.1 [Major] No "blocked" filter in list. A core PM question is unanswerable without spelunking.
- F9.2 [Major] No pathfinding in graph. Clicking a node should show downstream/upstream visually — it doesn't.
- F9.3 [Minor] ReqDependencies section doesn't show upstream status inline. I have to navigate away to check each.
- F9.4 [Minor] No "critical path" or "next actionable" view.

**Delight events**:
- D9.1 When ReqDependencies is populated (hypothetically), the navigation-by-clicking-target is clean. Small thing.

**Q1 know what to do?** PARTIAL — conceptually yes, UI-wise not sure where to start.
**Q2 find the right control?** NO — no filter or visual cue exists.
**Q3 know action was correct?** N/A — no clear action.
**Q4 recover if wrong?** N/A.

---

## T10 — Share project via guest link

**Pre-expectation**: I want to share TenantHub with my client, Mr. Sharma in Bangalore, so he can see progress without me having to take screenshots. I expect a "Share" button top-right. Click, get a URL, copy, paste into WhatsApp to client. Client sees a read-only page with status bar and req list. No edit buttons.

**First 10 seconds**:
- Top-right kebab menu (⋯) next to the View toggle. Click.
- Items: "Export…", "Share…". Click "Share…".
- Drawer slides in from right. Tabs "Export" / "Share". Share tab is selected.
- I see "View scope for new link" with dropdown: "Locked only — accepted + rejected from locked milestones" OR "All with status (except archived)".
- Primary button "Create guest link".
- List of existing links (empty: "No guest links yet.").

I pick "All with status (except archived)" because my client wants to see the whole work-in-progress, not just locked items. Click "Create guest link".

A URL appears in the links list. Monospaced, violet, with [Copy] [Revoke] buttons.

I click Copy. Open a new tab, paste. I land on the shared view.

**Shared view observations**:
- Top header: uppercase mini-label "SHARED PROJECT". H1 "TenantHub". Subtitle: "Shared by {ownerName}" — in the stimulus this reads "Shared by Demo User" because I'm in the dogfood account. If I were live, it would say "Shared by Raj K." — that depends on my GitHub display name.
- Progress section: "X of Y accepted" counter, progress bar, percentage. Good — this is exactly what my client wants to see.
- Reqs grouped by milestone. Each row shows status dot, title, priority badge, status badge, link count.
- Footer: "Powered by megaProduct" — small, grey, fixed bottom.

**Phase 12.3 Q6 concern reprise**: "Shared by Raj K." vs "Shared by TenantShop Bangalore" — I want white-label. When I send this to Mr. Sharma, he should see MY brand (or at least my team's name), not "Raj" and certainly not "Powered by megaProduct" in the footer. The footer branding is fine for free tier / budget tier, but for my client deliverable it's like saying "I built this on Wordpress" — it undercuts my premium positioning.

**Can stakeholder comment / reply?** No. Purely read-only. For simple status check, fine. But when Mr. Sharma looks at R7 ("Landlord assigns ticket to contractor") and says "can the landlord also get a copy of the SMS?", currently he has to reply on WhatsApp. I want a "Comment" button on each req in the shared view, even if it creates an anonymous comment or asks for email.

**Read receipts / last viewed?** Stimulus says view count next to URL — so I can see "3 views" on the link but not WHO viewed, when, or which req they lingered on. For my client update routine ("are you looking at the spec?"), the view count is a nice signal but not quite what I want.

**Would this solve Raj's share pain?**

Yes, better than Google Sheets share-link. Yes, the read-only clean page is genuinely more professional than pasting a Sheet URL. Yes, progress bar is a nice touch my client will appreciate.

But — would not solve if I need client feedback (no comments), or if I need to white-label (footer + "Shared by" show megaProduct and my name).

**Decision**: Link created, copied. I'd use this. With the caveat that white-labeling is a deal-breaker for my premium client engagements.

**Time bucket**: 90 seconds. Fast and straightforward.

**Sentiment**: 4/5. Best-executed flow in the product for my use case. Shared view is the single most polished screen.

**Friction events**:
- F10.1 [Major] No white-label option. "Shared by Raj K." and "Powered by megaProduct" footer will feel off-brand to my paying clients. Phase 12.3 Q6.
- F10.2 [Major] Stakeholder cannot comment. My client's feedback loop currently lives in WhatsApp; I want to move it here, but can't without comments.
- F10.3 [Minor] No expiration date on link. NDA-sensitive engagements need time-limited links.
- F10.4 [Minor] No password protection. Same reason.
- F10.5 [Minor] No email invite — link is anonymous. I cannot tell if "3 views" is Mr. Sharma or a random person who got the URL from WhatsApp-forward.

**Delight events**:
- D10.1 Shared view is clean and professional. Progress bar is a great client-facing element.
- D10.2 Drawer UX is crisp. Open, copy, done.
- D10.3 Revoke option is present — good, I can kill a link if leaked.
- D10.4 Status and priority badges translate well to non-technical audience. My client will understand "Must / In Progress" without explanation.

**Q1 know what to do?** YES — kebab → Share is discoverable enough (though kebab is slightly hidden).
**Q2 find the right control?** PARTIAL — kebab is small; first-time users might hunt. Once found, flow is clean.
**Q3 know action was correct?** YES — link appears, I can test it.
**Q4 recover if wrong?** YES — Revoke button is prominent.

---

## T11 — Assign / comment on a requirement

**Pre-expectation**: This is THE test for me. Phase 12.3 Q8 I wrote explicitly: "Assignee field. Comments field. Activity log — who changed status, who edited description. Right now it is very single-player." My entire team workflow lives or dies on this task. I want to open R5 (Razorpay webhook), assign to Amit, write "@Amit, can you confirm sandbox credentials by EOD?", and trust that he gets notified in Slack or email.

**First 10 seconds**:
- Open R5 detail pane.
- Scroll. I look for:
  - Assignee field → NOT PRESENT.
  - Comment thread → NOT PRESENT.
  - @mention input → NOT PRESENT.
  - Activity log → NOT PRESENT.
  - Any hint of team awareness → NOT PRESENT.

Stimulus bundle confirms: "No assignee field / No comment thread / No activity feed / audit log".

**Raj's reaction**: I already knew from Phase 12.3 this was missing, but seeing it again in the detailed pane on my actual product — it's visceral. My contractor Amit is 2000 km away in Ludhiana. Priya is 1500 km away in Kolkata. The ONLY way we coordinate is Slack + this tool. Without assignee here, I still have to message Amit in Slack "hey, can you take R5". Without comments here, our R5-specific discussion lives in Slack, not in the tool. That means when Amit commits a PR for R5 and I check 3 months later "why did we design it this way", I have zero history in the tool.

Without these, the tool is single-player. I can MAYBE use it as my personal spec drawer. But for my 3-person team it is essentially a Google Sheets replacement — and Sheets has comments per cell, free.

**How Raj works around**:
- I'd use the Tags field to hack-in assignees: tag `owner:amit`, `owner:priya`, `owner:raj`. Ugly but workable.
- For comments, I go back to Slack threads per req. I'd name my Slack threads by req ID or title. Coordination overhead, not removed.
- For activity log, I use my memory and Slack search. Fragile.

**Impact on workflow**:

In Phase 12.3 I rated Sean Ellis [b] Somewhat — team primitives gap was the reason. After this task I am solidly [b] and leaning [c]. The product is well-built for what it does, but my 3-person contract shop has 3 people and this tool has 1 person's worth of primitives.

**Does absence change WTP?** Big yes. For a solo lead, I'd pay $8/mo (Phase 12.3 Q15). For my team I stretch to $25/mo flat for 5 seats — BUT ONLY if it does team primitives. Currently it doesn't, so WTP drops to $8/mo solo tier and I don't put my contractors on it.

**Does absence change Sean Ellis?** Phase 12.3 [b] Somewhat is where I sit. For this to become [a] Very, assignees + comments + activity log MUST land. Until they do, I probably slip to [c] Not disappointed if I use the tool for 2 weeks and find my team is still on Slack anyway.

**Success verdict**: FAIL. Core workflow element is absent.

**Time bucket**: 30 seconds to confirm absence. 2 minutes of quiet frustration.

**Sentiment**: 1/5. My hottest friction.

**Friction events**:
- F11.1 [Blocker for team-mode users] No assignee field anywhere. Entire team coordination story collapses.
- F11.2 [Blocker for team-mode users] No comment thread. Cannot attach discussion to req.
- F11.3 [Major] No activity / audit log. Cannot track who changed status, when.
- F11.4 [Major] No @mention / notification. Cannot ping a teammate.
- F11.5 [Major] No integration with Slack / email. Even if comments existed, notification delivery needs to meet the team where they are.

**Delight events**:
- (none)

**Q1 know what to do?** YES — I want to assign and comment.
**Q2 find the right control?** NO — does not exist.
**Q3 know action was correct?** N/A.
**Q4 recover if wrong?** N/A.

---

## T12 — Export / CLI / external integration

**Pre-expectation**: I want to either (a) push requirements into my client's delivery system — for TenantHub, that's a GitHub project board my client set up, or (b) generate a PDF for my client proposal email, or (c) wire up the Claude Code hook mentioned on the landing page so Amit's commits get scope-validated.

For (c) specifically — THAT is the reason I came to this tool. The hook for Claude Code is the promise.

**First 10 seconds**:
- Top-right kebab → "Export…". Drawer opens.
- Tabs Export / Share. Click Export.
- Format radio:
  1. CLAUDE.md — "For Claude Code projects"
  2. .cursorrules — "For Cursor IDE"
  3. AGENTS.md — "Generic agent guidance"
  4. hook config (JSON) — "Claude Code / Cursor hooks" → hooks.json
- Below: text preview.
- Buttons: "Copy", "Download".

**Trying it for Raj's goals**:

**Goal (c) — Claude Code hook**: I pick "hook config (JSON)". Preview shows a hooks.json. I click Download. File lands in my downloads folder. Now I need to... install it where? Stimulus bundle is silent on where the file goes. Claude Code project convention says hooks live in `.claude/settings.json` — does this file replace that or merge with it? I don't know. There's no instructions page, no `/docs` route.

I'd have to ask Amit (who uses Claude Code more than me) to figure this out. That's a few Slack messages and a 30-minute call. Unless there's documentation somewhere that I couldn't find.

For the CLAUDE.md and .cursorrules formats: similar story. Download file. Paste into project root. Presumably. No explicit "add this to your project root" instruction in the UI.

**Goal (a) — push to GitHub project board**: Not supported. No "Push to GitHub Issues" button. No "Push to Linear" or "Push to Jira". For my workflow, I currently mirror reqs from Sheets to GitHub issues manually; this tool doesn't remove that pain. Phase 12.3 Q14 I wrote "bulk import from Google Sheets — I have 200+ rows I won't retype" — same direction, export to issues is the reverse and equally missing.

**Goal (b) — PDF for client proposal**: Not supported. No PDF export. The shared guest link (T10) is the closest thing — I could tell my client "open this link" — but for proposal attachment via email, clients often want a PDF. Absent.

**CLI mentioned anywhere?** No. Landing page doesn't mention CLI. Stimulus bundle confirms "Routes DO NOT exist for: CLI (no telemetry or sync endpoints) / MCP server".

**MCP in landing or docs?** No.

**Decision**: I download hooks.json. Note to self: figure out with Amit where this goes. This is where the tool's #1 promise (scope-lock hook) lands with a thud — the promise is real but the user experience of wiring it up is DIY with no hand-holding. Given I just showed this to my contractor, and he's technical but busy, the friction to actually enable the hook means we might never actually turn it on. Which defeats the entire purpose of the tool for my team.

**Time bucket**: 90 seconds to locate, download, and realize the deployment gap.

**Sentiment**: 2.5/5. Export menu exists and is clean; but the gap between "download file" and "hook is running in my repo blocking bad commits" is wide and undocumented. For the core promise, this is underwhelming.

**Friction events**:
- F12.1 [Major] No "how to install this hook" instructions in the Export drawer. The promise of the product requires a deployment step that the product doesn't guide.
- F12.2 [Major] No PDF export for client proposals.
- F12.3 [Major] No push-to-GitHub / Linear / Jira / Notion. One-way file download only.
- F12.4 [Major] No CLI mentioned. For offline / CI workflows, a CLI would be expected.
- F12.5 [Minor] No test / dry-run mode for the hook before I deploy to Amit's machine.
- F12.6 [Minor] No MCP server. Emerging standard, would be differentiating.

**Delight events**:
- D12.1 Four export formats is more than I expected. The fact that CLAUDE.md and .cursorrules are both offered is smart — covers both major AI IDE camps.
- D12.2 Copy vs Download buttons. Small thing, but good.
- D12.3 The hook config being JSON means it's machine-readable, which means it's configurable if I know what I'm doing.

**Q1 know what to do?** PARTIAL — I know I want to export, but not how to use the artifact.
**Q2 find the right control?** YES — kebab → Export is findable.
**Q3 know action was correct?** PARTIAL — download happens, but I have no signal that the hook is "live" anywhere.
**Q4 recover if wrong?** PARTIAL — I can re-download, but if I install a broken hook on Amit's machine, no rollback path visible.

---

## Post-session

### PS1. Overall task experience

| Dimension | Rating | Rationale |
|---|---|---|
| Ease of use | 3/5 | Core flows (add req, change status, share) are clean. Two hard blockers (milestone creation, edge creation) and one soft blocker (assignee) drag this down. |
| Speed to complete | 2/5 | Would have been fast except T3 and T8 are UI blockers; T5 is 2x slower than expected without assignee field. |
| Confidence in result | 2/5 | Without audit log, rich text, AC fields, I don't trust that the tool captures my full spec. I still need Sheets + Slack on the side. |
| Trust that tool is ready for my workflow | 2/5 | For a solo user, maybe 3. For a 3-person team, 2. The team primitives gap is structural, not cosmetic. |

### PS2. Would you use this tomorrow?

**Maybe.** Leaning no.

Rationale: If I were evaluating just for myself as a single user building TenantHub spec, I would use the shared view + export for client communication — that's better than Sheets. But my team is 3 people. Without assignee and comments, my team stays on Sheets + Slack, so the tool becomes my personal note drawer and not team infrastructure. Not worth the subscription.

### PS3. Top 3 persisting frictions (ranked by slowdown/block)

1. **No assignee field** (F5.1, F11.1) — kills team-mode value. Biggest single fix for Raj. Present in every task that touched requirement detail (T5, T6, T11) and surfaced in T1, T4, T7, T12 as "which contractor owns this". Ranks #1 because it's the reason I can't recommend to my contractor friends.
2. **No UI for milestone and dependency creation** (F3.1, F8.1) — two BLOCKERS that stopped task flow. Cannot build the core structure (milestones, edges) that the tool's other features depend on. Even if backend exists, no-UI = no-feature for 95% of users.
3. **No comment thread / activity log** (F11.2, F11.3, F5.5, F6.4) — the "silent single-player" feel. For distributed team work this is the difference between the tool being used daily and being used never.

Honorable mention that keeps surfacing: **no pricing visibility** (F0.1) — doesn't slow tasks but shapes my overall willingness to commit.

### PS4. Top 3 delights

1. **Shared guest view** (D10.1, D10.2, D10.3, D10.4) — the single most polished screen. Progress bar + milestone grouping + read-only badges = legitimately better than my current Google Sheets share. I would use this tomorrow for client updates if white-label existed.
2. **Headline + positioning** (D0.1, D0.2) — "Lock the scope. Your AI honors it." + explicit Claude Code / Cursor mention. Best category positioning I've seen. If pricing were published I'd have converted on the landing page alone.
3. **Lock ritual for Accepted status** (D6.1) — once I discovered that Accepted is unreachable except via Lock, I liked it. Forces scope discipline, which is exactly the product promise. Addresses my Phase 12.3 pain of "contractor commits scope drift".

### PS5. Revised Sean Ellis

**[b] Somewhat disappointed.** Unchanged from Phase 12.3.

Rationale for no change: The headline promise + shared view + lock ritual are strong enough that I'd miss them. But the team primitives gap (assignee / comments / activity log) plus the milestone-creation blocker keep me from [a] Very. If I had to use this tomorrow on the Mahindra Finance engagement with Amit and Priya, I would fall back to Sheets + Slack within 5 days, because the tool doesn't hold my team's coordination. I'd miss the lock concept and the shared view enough to not be [c].

Specifically — the hands-on walkthrough revealed two UI blockers (milestone creation and edge creation) that I didn't realize during the Phase 12.3 screenshot review. These are latent risks, not deal-breakers individually, but they make me wonder what else is "in the backend but not the UI" — calibration of trust drops. Counter-weighting this: I had positive surprise on the Lock ritual which I didn't appreciate from screenshots, and the shared view held up better in hands-on than in screenshots. Net: I stay at [b] rather than dropping to [c].

### PS6. Revised NPS: 5/10

Down from 6 in Phase 12.3.

Rationale: The shared view and headline keep me above detractor territory, but the UI blockers on milestones and edges, plus still-missing team primitives, plus still-unclear pricing, keep me below promoter. I would not confidently recommend to my agency friends until milestones and edges have UI and at least a pricing page is published.

### PS7. Revised WTP

**Free tier hard requirement**: Yes. I need a free tier to trial with my contractors before paying. Without free, I cannot validate the workflow fit.

**Paid tier acceptable**: $8/mo solo, or $25/mo flat for up to 5 seats. ₹ conversion: $25 ≈ ₹2100/mo. For context, my 3-person agency's Slack bill is about ₹1200/mo (Pro tier for 3 seats at ~₹400/seat). I cannot spend more on a spec tool than I spend on Slack. Per-user pricing above $10/seat makes this product an immediate no.

**Ceiling before churn**: $30/mo flat for team. Above that I go back to Plane (₹500/seat range) or Sheets (free). If the product published $10/seat, I'd check the math: for my 3-person team that's $30/mo which is right at my ceiling — workable if ALL the missing primitives (assignee, comments, activity log, Slack integration) land.

**INR note**: Indian SMB agencies run on dollar-converted SaaS budgets that feel 1.5-2x more expensive than US SMB equivalents because our client billing rates are 1/3 of Bay Area rates. Every recurring SaaS dollar compounds; $60/mo team tier ($20/user × 3) = ₹5000/mo recurring = ₹60,000/year, which is 1% of my annual gross billings — a non-trivial hit. Plane at $18/mo for 3 seats = ₹1500/mo = ₹18,000/year feels much easier to justify.

### PS8. Top 3 fixes to move me to Sean Ellis [a] Very

1. **Ship assignee + comment thread + activity log** (estimated lift: [b] → [a] on its own, this is the hinge). This is the difference between "a solo notebook" and "team infrastructure". Without this, nothing else matters.
2. **Add UI for milestone creation and dependency (edge) creation** (estimated lift: resolves 2 hard blockers, currently partial-fail risk). These are below the waterline — first-time users hit them in the first 10 minutes and bail.
3. **Publish pricing + white-label shared view + Slack notifications** (estimated lift: from "maybe use" to "use tomorrow for all 3 clients"). Pricing removes budget anxiety; white-label makes shared view client-ready; Slack closes the notification loop.

Ranked by estimated Sean Ellis movement:
1. Team primitives trio (assignee + comments + log) = biggest lift.
2. Milestone/edge UI = removes blockers that gate everything else.
3. Pricing + white-label + Slack = commerce and polish layer.

### PS9. Open mic

Listen — your headline is the best in the category. "Lock the scope. Your AI honors it." is a billion-dollar positioning line. Do not change it. Everything else about the product should live up to that positioning, and right now the execution is 40% there.

You are 3 features away from being a must-buy for Indian and Eastern European freelance agencies:
1. Team primitives — give me assignee, comments, @mentions, Slack bot.
2. Complete the UI — milestones and edges cannot be API-only; add the buttons.
3. Price like you know us — $25/mo flat for up to 5 seats, or $6-$8 per seat, and publish it on the landing page. If the landing page had said "$25/mo for teams of 5" I would have signed up for the yearly plan before reading further.

Bonus for my context: ship an MCP server so Claude Code can read requirements directly without me downloading a file; ship a bulk-import from Google Sheets (I have 200+ rows waiting); ship a PDF export for client proposals; and do something about the "Powered by megaProduct" footer on shared links — let me white-label for my premium clients.

Also: rename the product. "megaProduct" is a placeholder name. "ScopeLock" owns the category. Call it ScopeLock and put it on Product Hunt, and I will upvote immediately.

The scope-lock hook is a real differentiator vs Linear, Plane, and Pathmode. Do not lose sight of it. But a differentiator doesn't win on its own — you need the team primitives to compete for daily use. Right now Plane beats you on my decision tree because Plane has the team basics. The day you ship assignees + comments at $25/mo team tier, I switch.

Ji, thank you for the walkthrough. Keep going.

---

## Quant summary table

| Task | Success | Time | Sentiment | Friction count | Severity max |
|---|---|---|---|---|---|
| T0 Landing | Pass (decision to sign in) | 30s | 3/5 | 4 (1 Major, 3 Minor) | Major |
| T1 Post-login | Pass (located projects) | 40s | 3.5/5 | 3 (1 Major, 2 Minor) | Major |
| T2 Create project | Pass | 30s | 3.5/5 | 3 (3 Minor) | Minor |
| T3 Add milestones | **FAIL (Blocker)** | 2m+ hunt | 1/5 | 3 (1 Blocker, 1 Major, 1 Minor) | **Blocker** |
| T4 Quick-add 4 reqs | Pass | 90s | 3.5/5 | 3 (2 Major, 1 Minor) | Major |
| T5 Flesh out reqs | Partial | 6m | 2/5 | 7 (4 Major, 3 Minor) | Major |
| T6 Change statuses | Pass | 3m | 3.5/5 | 4 (2 Major, 2 Minor) | Major |
| T7 Switch to graph | Pass (interpret) | 2m | 2.5/5 | 5 (3 Major, 2 Minor) | Major |
| T8 Create dependencies | **FAIL (Blocker)** | 2.5m hunt | 1/5 | 4 (1 Blocker, 2 Major, 1 Minor) | **Blocker** |
| T9 Find blocked | Partial | 3m | 2/5 | 4 (2 Major, 2 Minor) | Major |
| T10 Share guest link | Pass | 90s | 4/5 | 5 (2 Major, 3 Minor) | Major |
| T11 Assign/comment | **FAIL** (feature absent) | 30s + frustration | 1/5 | 5 (2 Blocker-for-team, 3 Major) | **Blocker-for-team** |
| T12 Export / CLI | Partial | 90s | 2.5/5 | 6 (4 Major, 2 Minor) | Major |

**Completion rate: 7/12 Pass (58%)** — T0, T1, T2, T4, T6, T7, T10.
Partial: 3/12 (T5, T9, T12).
Fail: 3/12 (T3, T8, T11).

Note: T7 counted as Pass since the task was "switch and interpret" which I did; value judgment separate. T5 counted Partial because I got priority+milestone on 8 reqs but could not add assignee/AC that I consider required; others may count this as Pass.

**Friction totals**:
- Blocker severity: 5 events (T3 milestone UI, T8 edge UI, T11 assignee, T11 comments, plus honorable mention on T0 pricing raising trust barrier).
- Major severity: 28 events.
- Minor severity: 23 events.
- Total: 56 friction events across 12 tasks, average ~4.7/task.

**Delight totals**: 19 events across 7 tasks. Concentrated in T0 (2), T10 (4), T12 (3), T2 (2), T6 (2), T7 (2), T4 (2), T1 (2), T5 (3), T9 (1). Zero delights in T3, T8, T11.

**Sean Ellis trajectory**: Phase 12.3 [b] Somewhat → Phase 12.7 [b] Somewhat (unchanged). NPS 6 → 5 (-1). WTP team tier: unchanged at $25/mo flat ceiling, $8-10/seat maximum.

**H1 signal (list vs graph primary)**: Unchanged. Raj prefers list as primary, graph as weekly secondary. Walkthrough confirms Phase 12.3 stance Q18 [a] List only. Graph implementation has major UX gaps (no legend, orphan row, no search, no edge creation) that would need to close before Raj reconsiders. Even with perfect graph UX, his team-mode workflow is milestone-scan-first, not topology-first.

**Key Phase 12.3 → 12.7 deltas**:
- NEW discovery: milestone-creation is API-only (T3 blocker). Not visible in Phase 12.3 screenshot review.
- NEW discovery: edge-creation is API-only (T8 blocker). Not visible in Phase 12.3.
- CONFIRMED: assignee / comments / activity log absence (T5, T11). Phase 12.3 Q8 prediction held.
- CONFIRMED: graph as secondary only (T7). Phase 12.3 Q3 and Q18 held.
- CONFIRMED: pricing anxiety (T0). Phase 12.3 Q7 held.
- CONFIRMED: shared view is strongest screen (T10). Phase 12.3 Q6 held.
- CONFIRMED: Lock ritual is positively surprising once discovered (T6). Phase 12.3 Q10 "positive surprise on '8 of 7 max' cap" extended here to Lock-to-Accept flow.
- NEW observation: "Active" vs "In Progress" status overlap — Phase 12.3 didn't probe individual statuses.
- NEW observation: Quick-add doesn't inherit selected milestone — new friction not in Phase 12.3.
- NEW observation: White-label concern sharpens — Phase 12.3 Q6 flagged "Shared by Demo User"; T10 hands-on confirms footer also needs removal for client-ready deliverable.
