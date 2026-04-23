# P05 Diego — Task-based walkthrough (Phase 12.7)

> Product being spec'd: FitFlow Mobile (Energia Gym iOS+Android app)
> Persona ground truth: docs/research/phases/12_ux_review/interviews/persona_P05.md

---

## T0 — Landing page decision

**Pre-expectation**: Someone in my WhatsApp group — probably one of the Next.js freelancers — threw me a link. Before clicking I'm thinking this is going to be another AI-coding assistant or maybe a PRD generator. The kind of thing that promises to "10x your workflow" and then you find out it's a GPT wrapper with a markdown editor. I'm coming in cautious but curious because I do spend 60–70% of my coding time inside Cursor, so if it hooks into that stack, dale, worth 30 seconds.

**First 10 seconds — attention grabs**:
- Big white text on slate-950: "Lock the scope. Your AI honors it." — reads in 1 second, crisp.
- Subtitle: "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits." — eye goes to "Claude Code + Cursor" and also "commits."
- The violet "Sign in with GitHub" button, big, rounded, only CTA on the page — nowhere else to click.
- Emptiness — no video, no screenshots, no "how it works" section, no pricing, no footer. Feels like an MVP landing, which I respect because I ship landings like this for my own clients.

**Decision**: More info — but since there's no "more info" link anywhere, I'd either sign up to see, or bounce to Google to find a demo video. Realistically? I'd sign up because the GitHub button is low-friction and I already have 40 OAuth apps linked, one more won't hurt. Rationale: the "Claude Code + Cursor" mention is enough of a shibboleth that I trust the page isn't spam, and I've already accepted tools with less context.

**Sentiment (1-5)**: 3/5 — promise is sharp, but I'm already asking "¿funciona con Swift? ¿con Flutter?" and the page doesn't answer. No mobile mention, no language list. The minimal design reads as either confidence or "we haven't built the marketing site yet" — can't tell.

**Friction events**:
- No "How it works" section — Major — I have no mental model of what happens after I click. Does the tool read my repo? Does it generate hook files into my project? Am I supposed to install a CLI? The headline promises "hooks" but I can't preview what that means.
- No pricing link anywhere — Minor — I like knowing up front if this is $5 or $50 before I OAuth.
- No footer / no privacy link — Minor — but for an agency freelancer signing in with GitHub I'd glance at privacy before giving scope access. Red flag for conservative clients.
- No mention of supported stacks — Major — "Claude Code + Cursor" tells me which IDE agents, not which languages. Swift? Flutter? Dart? Kotlin? I don't know. For a mobile dev this is the whole question.
- Only sign-in method is GitHub — Minor — I have one, but a Buenos Aires client I work with uses GitLab for everything and would have to make a GitHub just for this.

**Delight events**:
- The headline — Minor — "Lock the scope. Your AI honors it." is genuinely a good line for my world. My agency clients redefine scope every Monday; the idea that the agent itself will push back is the one thing I haven't seen elsewhere.
- Dark minimalist aesthetic — Minor — reads as "dev tool, not enterprise SaaS." Reduces my fear it'll be sales-heavy.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: PARTIAL — I know I'm supposed to click "Sign in with GitHub" because it's the only button, but I don't know what I'm signing up FOR beyond the 12-word tagline.
- Q2: YES — the CTA is huge and violet, you'd have to be blind to miss it.
- Q3: PARTIAL — I'd only know the click worked because I'd land somewhere, but the landing doesn't promise what that somewhere is.
- Q4: NO — no "learn more" escape hatch, no docs link, no demo. If I clicked and regretted I'd bounce, not recover.

---

## T1 — Sign in & land on projects

**Pre-expectation**: After OAuth I expect to land on either (a) an onboarding "what's your stack?" wizard, or (b) an empty dashboard with a "Create your first project" prompt, or (c) a pre-seeded demo project so I can play. That's the three options I've seen in every dev tool in the last two years.

**First 10 seconds — attention grabs**:
- Top header: "megaProduct" in violet, "+ New project" button on the right, UserMenu avatar — standard dashboard chrome.
- H1 "Your Projects" — centered, clean.
- Three seed project cards visible — this is option (c), which is actually my preferred.
- No onboarding wizard, no tour, no "welcome Diego" banner. Just dropped in.

**Observed project list** (from stimulus): 3 seed projects. Only "megaProduct MVP" appears meaningfully populated with reqs + milestones counters. The others look like stubs (per stimulus bundle).

**Missing elements** (my mental model):
- No template selector. When I create a new client project in Figma or Notion I expect "Start from: blank / Mobile app / SaaS / PRD / …" — here there's no template picker.
- No import from Notion / Google Doc / Markdown. My current agency spec for FitFlow lives in Notion — I'd want "paste Notion URL" or "upload .md."
- No search bar for projects — if I ever hit 10 projects, scanning cards gets tired.
- No "recent activity" feed. I'd expect to see "Lucía commented on R3 yesterday" like Linear shows.
- No team / invite flow anywhere visible. Am I solo here or can I add Lucía?

**Success verdict**: Pass — I'm on a dashboard with visible projects and a clear "+ New project" button.

**Sentiment (1-5)**: 3/5 — functional, clean, but "¿y ahora qué?" feeling. No orientation.

**Friction events**:
- No onboarding tour — Minor — I'd figure it out but a 3-step "here's how milestones, reqs, and locks work" would save me guessing in T3–T8.
- "megaProduct MVP" is a seed project for the PRODUCT TEAM's own dogfood, not a demo relevant to me — Minor — I click in out of curiosity and see engineering jargon ("Milestone lock with pre-gate," "Canonical status enum"), which is not like my FitFlow world at all. Would prefer a demo project showing a sample mobile app spec.
- No template for "Mobile app" — Minor — I'll start blank.

**Delight events**:
- The "+ New project" button top-right is immediately obvious — Minor.
- Seed projects give me something to click around before committing to my own — Minor.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: YES — "+ New project" is self-explanatory.
- Q2: YES — button is top-right, standard SaaS location.
- Q3: YES — after creation the new project would appear in the list.
- Q4: PARTIAL — if I miscreate a project, I don't see an archive or delete button on the card hover. (Bundle lists this as [MISSING].) If I mistype "FitFLow Mobile" I'd have to figure out rename inside the project page.

My own project (FitFlow Mobile — Energia Gym) is NOT in the list, so I proceed to Task 2 and create it.

---

## T2 — Create new project

**Pre-expectation**: Click "+ New project," get a form, fill name + description, maybe pick a template, click create, land in project. Should take 15 seconds.

**Action trace**:
1. Click "+ New project" top-right — form appears inline above the list (not modal). OK, that's a little unusual — I expected a modal — but inline works too, less context switch.
2. Type name: `FitFlow Mobile — Energia Gym` into the name input.
3. Type description: `iOS + Android app for Energia Gym members. Browse schedule, book classes, QR check-in, workout history. Offline-first because gym wifi is flaky.` — 2 sentences, should fit.
4. Click "Create."
5. Expect to land in the project detail page.

**Report**:
- **Create button location**: Obvious — violet, top-right, says what it does. Also a secondary entry from the empty state "Create your first project" if it were the first time. No hunt.
- **Description field**: Present, optional, textarea (2 rows per bundle). Fine for my pitch, though I notice there's no markdown preview — what if I want `**bold**` on "offline-first"? Can't tell without creating.
- **Template / AI-assist during creation**: Absent. I'd expect one of:
  - "Describe your project, AI drafts milestones + reqs for you" — ChatPRD does this, even our own competitor card admits it's their pitch.
  - Template picker: "Start from: Blank / Mobile app / SaaS MVP / PRD / …"
  - Import from Notion URL or .md file.
  - None of these exist. Pure blank slate.
- **After submit**: Per bundle flow, new project appears in list, I click it → `/projects/:id` → landing list view with "No requirement selected" empty middle, empty milestone bar, empty requirement list.

**Success verdict**: Pass — project created. Time bucket: under 30s.

**Sentiment (1-5)**: 3/5 — the create flow works, but the absence of any AI-assist for a tool whose tagline is "your AI honors scope" is a head-scratcher. "You help me enforce scope but you don't help me draft it?" That's a weird gap.

**Friction events**:
- No template for "Mobile app" — Minor — I'll build from scratch, but I was hoping for at least a starter.
- No AI-assisted drafting — Major — Phase 12.3 Q14 I said I'd want an AI panel inside the product. Here at creation time would be the obvious place. "Paste the agency brief, get first-draft reqs." Nothing.
- No import from Notion — Major — my FitFlow spec exists in Notion already, I have to retype everything, which is why this T2→T5 sequence will take me maybe 20 minutes instead of 5.
- No rich-text preview on description — Minor.
- No "platform" field at project level (iOS/Android/web/mobile) — Major — from the second I create this project I'm thinking "this is an iOS + Android project." No way to tag it as such. Which means when I later filter or share, the context is gone.

**Delight events**:
- Inline form instead of modal — Minor — doesn't steal the whole screen, still see the project list behind it. Nice touch.
- Speed — Minor — 2 fields, submit, done. Nothing ceremonial.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: YES.
- Q2: YES.
- Q3: YES — new project appears in list.
- Q4: PARTIAL — I don't see a delete or archive on the project card. If I misnamed "FitFLow" I'd have to click in and find rename in the project detail (which I'm not sure exists — no "Settings" link in top bar per bundle).

---

## T3 — Add milestones

**Pre-expectation**: My FitFlow plan has three milestones — M1 TestFlight beta, M2 offline+history, M3 push+App Store. I expect to click "+ Add milestone" in the milestone bar, get a form with name + optional date + optional goal, submit. Repeat 3x. Should take 60 seconds total.

**Action trace**:
1. Look at the milestone header bar — per bundle, it has "All" button + chips per existing milestone + kebab on each chip.
2. Look for "+ Add milestone" button — **NOT PRESENT**. The bundle says explicitly: "The MilestoneHeader UI does NOT have an 'Add milestone' button. Milestones can ONLY be created via POST `/api/projects/:id/milestones`. There is no web form for milestone creation. This is a bug / gap."
3. I scan the top bar — no "+ Milestone" there either.
4. I check the kebab (⋯) top-right — it has "Export…" and "Share…" per bundle. No milestone option.
5. I check the requirement list bottom quick-add — only title input, no milestone field.
6. I check the requirement detail milestone dropdown — it's "— none —" + list of existing milestones, no "+ Create new" option (bundle doesn't confirm this, but it only says "list of milestones" which I read as picker-only).
7. I'm stuck. I cannot create a milestone through the UI.

**Report**:
- **Obvious "Add milestone" button**: ABSENT. This is a blocker.
- **Fields in milestone form**: N/A, no form exists.
- **Target date / description / order**: Cannot set because no form. (Bundle milestone object has `name`, `hardCap`, `locked` — no date field in the schema either, so even via API I couldn't set a target date. That's also a gap.)
- **Behavior when no date**: N/A.

**Friction events**:
- **Cannot create milestone via UI** — BLOCKER — my FitFlow has 3 milestones, I need all 3 before I can assign reqs to them in T4/T5. Without milestones my reqs will all live in "Unassigned" which defeats the whole point of the tool.
- No milestone-date field in schema — Major — my milestones have target weeks (week 4, week 6, week 8). Nowhere to capture this. "Target: week 4" from my product brief has no home.
- No milestone-goal / description field — Major — my M1 goal is "members can view schedule, book, check in." That context is gone.
- No ordering control — Minor — I'd want M1, M2, M3 in order, not alphabetical.
- Hard cap (`hardCap` number) is the only milestone attribute beyond name+lock — Minor — I don't care about a cap for my use case, and the "8 of 7 max" overflow I saw in the seed project is confusing (Phase 12.3 Q7).

**Delight events**: None. This task is stalled.

**Workaround**: In real life I'd open the dev tools, find the API endpoint, and `curl` three POSTs. I'm technical enough. But (a) the task says "persona should treat API as not available on first run" per bundle guidance, and (b) the point of a UI is not making me `curl`. For a non-technical PM user, this is a full stop.

For purposes of continuing this walkthrough I'll assume I somehow get the 3 milestones in (maybe via a support chat or by opening DevTools and making the API calls with my session cookie). That's 5–10 minutes of friction. In a real evaluation I'd have churned by now.

**Success verdict**: FAIL via UI. Partial pass via API hack. Time bucket: 10+ min of friction in UI, or API hack + 2 min.

**Sentiment (1-5)**: 1/5 — this is the worst experience in the walkthrough. For a tool organized around milestones, not being able to create a milestone is a basic product bug.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: NO — I know I want to add a milestone but the UI gives me no path.
- Q2: NO — no button, no form, no picker, no kebab option.
- Q3: NO — no feedback because no action.
- Q4: NO — I can't recover, I'm just stuck.

---

## T4 — Add first 4 requirements (quick-add bulk)

**Pre-expectation**: The Phase 12.3 screen already showed me the "Type title, press Enter" bottom input. I expect to type a title, hit Enter, type the next, hit Enter, 4 times. Should take 30 seconds total. I already saw this works for title-only, and I expect priority/milestone to need a second edit pass.

**Action trace**:
1. Focus the bottom input "Type title, press Enter."
2. Type: `User sees today's class schedule on home tab` — Enter. Req appears at top of Unassigned (or at end of list), status=draft, priority=default, milestone=none.
3. Type: `User taps a class to see details (trainer, capacity, duration)` — Enter.
4. Type: `User books a class if capacity allows` — Enter.
5. Type: `User scans QR at gym to check in` — Enter.
6. 4 reqs created. They all land in "Unassigned" section because quick-add doesn't capture milestone. Status is draft (grey dot per color key).

**Report**:
- **Quick-add captures priority/milestone?**: NO — title only. Both default to nothing (priority=default, milestone=none, status=draft).
- **Clicks to add 4 reqs with priority + milestone set**: Per req = 1 type-and-enter + 1 click on req in list + 1 dropdown open + 1 click priority + 1 dropdown open + 1 click milestone + 1 close = 7 interactions per req = 28 clicks for 4 reqs. Versus what I'd want (quick-add with priority + milestone inline) = ~5 keystrokes per req = 20 keystrokes total.
- **Settle lag**: The bundle says input disables while pending — fine, implies optimistic update + server confirm. Not visible to me whether the req is saved or still syncing. No spinner on the row itself is called out.
- **Input feels natural or hidden?**: Natural — bottom of list, 280px column, clear placeholder. Phase 12.3 Q4 I said "good, fast" — still true. It's one of the better patterns in this UI.

**Friction events**:
- Quick-add doesn't accept milestone/priority inline — Major — forces me into a second pass. In a real agency brief I'd type 15 reqs in 3 minutes; having to open each one and set 2 dropdowns doubles my time.
- **No platform tag at all** — Major — my #1 field for mobile reqs is iOS/Android/Flutter/both. The bundle confirms no platform field exists (Phase 12.3 Q8). I'd have to abuse the free-text tags field ("ios,android") which won't scale.
- No keyboard shortcut like `:must` or `#v1` to inline-set priority/milestone — Minor — Linear has this, it's become the expectation for dev-facing tools.
- After Enter, focus stays in input (I assume) — Delight not friction, actually good.
- No duplicate detection — Minor — if I typed the same title twice by accident, no warning.

**Delight events**:
- Fast round-trip — Minor — type, Enter, type, Enter, the flow works.
- Clean empty-to-populated transition — I get visual feedback that my 4 reqs appeared — Minor.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: YES — "Type title, press Enter" tells me exactly what to do.
- Q2: YES — input is at the bottom of the list, clear placeholder.
- Q3: PARTIAL — reqs appear in list, but I can't see at a glance that they're status=draft, priority=none, milestone=none. Only after clicking each do I see the fields empty. A tooltip or a more informative row would help.
- Q4: YES — if I typo, I click the req and edit the title in the detail panel.

**Success verdict**: Pass. Time bucket: 45 seconds for title-only creation. Then 2–3 minutes for the second-pass priority/milestone assignment in T5.

**Sentiment (1-5)**: 3/5 — quick-add is one of the better patterns, but the lack of platform tag and milestone-at-quick-add drags it down.

---

## T5 — Flesh out remaining requirements + set priority + milestone

**Pre-expectation**: This is where I'd normally spend most of my time writing the spec. For FitFlow I have 7 more reqs (R5–R11) with full descriptions, priorities, milestones. I expect a detail pane where I can type description, set priority, milestone, tags, and ideally attach a Figma frame URL and a screenshot. Phase 12.3 Q8 — I already know Figma embed won't be there. Let's see how painful it is.

**Action trace**:
1. In the bottom quick-add, type the 7 remaining titles: R5 `Schedule syncs from backend API on app launch`, R6 `Cache latest-known schedule locally for offline use`, R7 `Queue check-in if offline, sync on reconnect`, R8 `Workout history tab with per-class timestamps`, R9 `Push notification 2 hours before booked class`, R10 `Deep link from push into class detail screen`, R11 `App Store and Play Store submission with screenshots`. All 7 land in Unassigned.
2. Now go back to R1–R4 and also do a second pass.
3. For **R1** (`User sees today's class schedule on home tab`): click → detail pane opens on right.
   - Editable title at top — fine, already correct.
   - Status dropdown: Draft / Active / In Progress / In Review / Rejected / Archived (bundle note: "Accepted" hidden, reachable only via Lock flow). Leave as Draft for now.
   - Description textarea (8 rows). I type: `Home tab renders today's classes as a vertical list. Source: cached schedule. Empty state if gym is closed.`
   - Priority dropdown: Must / Should / Could / Won't → pick Must.
   - Milestone dropdown: → pick M1.
   - Tags input: I type `ios, flutter, home-tab` — comma-separated, free text. No platform field.
   - Dependencies section hidden (no edges yet).
   - Lock panel — not applicable, status is draft.
   - No save button. Close pane. Per bundle, autosave on blur. I see the list row's colored dot update color? Unclear whether status dot updates live.
4. Repeat for R2, R3, R4 — priorities Must, Must, Must; all M1.
5. For R5–R8: similar pattern with descriptions from my product brief.
6. For R9, R10: set priority Should, Could respectively, milestone M3.
7. For R11: Must, M3.
8. **Key pain points I hit during this task**:
   - Where do I paste my Figma frame URL for R1 "home tab"? My designer Lucía has a Figma frame `https://figma.com/file/abc/FitFlow?node-id=12:34`. I want to paste it and see a thumbnail inline. NO FIELD. I could abuse the description textarea and paste a raw URL but it won't render as a thumbnail.
   - Where do I attach the QR-scan mockup screenshot for R4? NO ATTACHMENT FIELD. Per bundle "[MISSING]: No attachments / file uploads."
   - Where is the "platform" field? My R1 is iOS+Android, R5 is iOS+Android, R11 is both but split-per-store. NO PLATFORM FIELD. I abuse tags: `ios, android`. This does not scale.
   - Where is acceptance criteria? My R7 has "offline queue" which needs AC like "scenario 1: scan with no net, re-connect in 30s, POST succeeds." I'd normally use a structured checklist. NO AC FIELD. The bundle flags this. In Phase 12.3 Q8 I noted "Acceptance criteria as first-class entity" is even in the dogfood backlog — they know it's missing.
   - Where is the user-story template (As a [user] / I want [action] / So that [outcome])? NOT PRESENT. My R3 "User books a class if capacity allows" should be "As a gym member, I want to book a class, so that my spot is reserved and I can plan my week." Plain title + description textarea means I write it however I want but there's no scaffold.

**Report**:
- **Detail pane layout — what fields, what's missing?**: Title, status, description textarea, priority, milestone, tags, dependencies (read-only), lock panel, delete button. Missing: platform, Figma embed, screenshot attachment, acceptance criteria, user-story template, assignee, owner/reviewer, comment thread, business impact, linked PR/issue, effort estimate, due date, rich text, AI draft.
- **Acceptance criteria field?**: NO.
- **User-story template?**: NO.
- **Rich text?**: NO — plain textarea per bundle. Can't bold "Scenario 1" or make a checklist.
- **Autosave**: Per bundle "Autosaves on blur (no explicit Save button)." No visible confirmation in the static stimulus — there might be a toast but it's not called out. I'm not 100% sure my changes persisted without reloading.
- **Absent field blocks workflow?**: YES — the Figma embed absence forces me to keep my Figma tab open next to this tool. The platform tag absence means any future filter by "iOS only" is impossible. The AC absence means I'd still write AC in Notion.

**Friction events**:
- No Figma embed — BLOCKER for my workflow — Phase 12.3 Q14, #1 ask. Without it I'm juggling 2 tools and my eyes bounce.
- No screenshot attachment — Major — Phase 12.3 Q8 explicitly called out.
- No platform tag — Major — Phase 12.3 Q8, Q19 dealbreaker.
- No acceptance criteria field — Major — AC is half of what makes a requirement, not nice-to-have.
- No user-story template — Major — writing "As a X I want Y so that Z" is the default for mobile agency work. Plain description invites sloppy specs.
- No rich text — Minor — but lists + code blocks would be nice for API calls ("GET /api/schedule?week=current").
- No owner field — Major — I always assign a req to me (dev) or Lucía (design) or the agency PM. Covered more in T11.
- Autosave unconfirmed — Minor — I'd want a "Saved ✓" indicator so I don't Cmd+W before autosave fires.
- Tags field is free text — Major — without normalization I'll type `ios` sometimes and `iOS` other times, no filter will work.

**Delight events**:
- Single-page detail pane without navigating — Minor — good pattern, I don't leave the list view.
- Priority dropdown has MoSCoW Must/Should/Could/Won't — Minor — that's a real framework, not a made-up one, and it matches my agency's vocabulary.
- Status dropdown is reasonable though too long (7 statuses, which I'll critique in T6) — neutral.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: PARTIAL — I know what I want to do (write a spec), but the absence of Figma/screenshot means I'm constantly hitting walls.
- Q2: PARTIAL — priority and milestone dropdowns are findable; Figma/platform/AC fields are findable only in their absence.
- Q3: PARTIAL — autosave is invisible. I lean on the list-view dot-color change to confirm status, but for description changes I have no feedback.
- Q4: YES for fields present (can re-edit), NO for fields absent (no recovery).

**Success verdict**: Partial — reqs are fleshed out with the fields the tool supports. The fields I need (Figma, platform, AC) are missing, so I've "completed" the task while feeling like I wrote half a spec. Time bucket: 8 minutes for 7 reqs × ~1 min each + fiddling with tags.

**Sentiment (1-5)**: 2/5 — this is the core of the tool and it's the most disappointing task. This is where Phase 12.3 Q19 "other — no mobile-stack context" pain is felt most sharply.

---

## T6 — Change status on 2 requirements (and 1 to In Review)

**Pre-expectation**: My plan — mark R1 as Accepted (shipped + designer-approved), R5 as Accepted (staging API working), R6 as In Review (waiting for Lucía on offline banner copy). I expect: open req, click status dropdown, pick "Accepted" or "In Review," done. 15 seconds per change.

**Action trace**:
1. Open R1 detail pane. See status dropdown at top of detail header.
2. Click dropdown. Per bundle: options are Draft / Active / In Progress / In Review / Rejected / Archived. **"Accepted" is HIDDEN** — "reachable only via Lock flow" per bundle.
3. I can't pick "Accepted" directly. The tool wants me to change to "In Review" first, then go to the ReqLockPanel and lock → lock transitions status to Accepted.
4. Pick "In Review" for R1. Status dot should turn indigo (#818CF8 per color key).
5. Scroll to ReqLockPanel at bottom. "Requires review/accepted/rejected status before locking" — now that I'm In Review, the lock button is enabled.
6. Click Lock. Req becomes Accepted (green dot, #4ADE80). (Per bundle this is the only path.)
7. Repeat for R5 — In Review → Lock → Accepted.
8. For R6 — I just want In Review (waiting for Lucía), not Accepted. So I pick "In Review" from dropdown and STOP — don't lock yet. Status dot turns indigo. Done.

**Report**:
- **7 statuses self-explanatory?**: Draft — clear. Active — vs "In Progress" confusingly similar. In Progress — vs Active, duplicate-ish. In Review — clear. Accepted — hidden from dropdown, confusing. Rejected — clear but destructive. Archived — clear. **Active vs In Progress is a real confusion.** What's the semantic difference? Is Active "this is on our plate" and In Progress "I'm actively coding right now"? Not documented.
- **Which status did I pick first and why?**: For R1 I tried to pick Accepted, couldn't find it, had to work out the Lock path. That's a 30-second confusion cost the first time.
- **Confirmation dialog on destructive status change (Rejected)?**: Bundle doesn't confirm one. I'm guessing no. "Rejected" is end-state but not destructive in the same way as Delete. Still — marking a req Rejected with one click and no confirm is scary if my thumb slips on the dropdown on the iPad.
- **List view updates in real time?**: Assuming yes (status dot color changes). No explicit confirmation in bundle but per the optimistic-update convention I'd expect so.
- **issue-002 from bundle — "Status selector in requirement_detail shows 'Draft' for accepted requirement"** — per bundle "Race between optimistic update and initial state, OR incorrect mapping at open. Visible in current stimulus." — I might hit this. If after locking R1 the dropdown still says Draft when I reopen, I'd be confused about whether the lock actually worked.

**Friction events**:
- "Accepted" is hidden from the status dropdown — Major — the mental model of "pick a status from a dropdown" is broken. I have to learn that Accepted is a consequence of Lock, not a choice. Unintuitive. Especially confusing because the Phase 12.3 Q2 "Feels clean but a little empty" first impression gave me no hint of this.
- Active vs In Progress — Minor — I'd skip both or pick at random.
- No confirm on Rejected — Minor — low blast radius but still.
- Status dropdown race (issue-002) — Major if I hit it — I'd think my lock failed, re-lock, get an error, lose confidence.
- Lock workflow hidden inside detail pane, below the fold if description is long — Minor.

**Delight events**:
- Colored dots on list rows match status — Minor — genuinely helpful for at-a-glance scanning.
- 7 statuses cover my agency workflow (Draft → Active → In Review → Accepted is the main path, Rejected captures my "client changed mind" cases, Archived for last-sprint stuff) — Minor.
- Green progress-bar-worthy "Accepted" outcome satisfies my "show the client progress" need — Delight — especially when paired with the shared view (T10).

**Cognitive walkthrough (Q1-Q4)**:
- Q1: PARTIAL — "change status" is clear; "go to Lock panel to get Accepted" is not.
- Q2: PARTIAL — status dropdown is findable; Lock panel is findable but its relationship to status is non-obvious.
- Q3: PARTIAL — dot color updates, but I'm not 100% sure autosave persisted given issue-002.
- Q4: YES — I can change status back if I picked wrong (as long as req isn't locked; once locked, unlock is available via kebab).

**Success verdict**: Pass with confusion. Time bucket: 2 minutes total for 3 status changes, including the "where's Accepted?" discovery.

**Sentiment (1-5)**: 3/5 — the status model is actually richer than what I have in Notion (which is all free-text "todo/doing/done"), so that's a win. But the Accepted-via-Lock UX is non-obvious.

---

## T7 — Switch to graph view; interpret connectivity

**Pre-expectation**: Phase 12.3 Q3 first look was "bonito, the green nodes floating around with purple edges is pretty. But then I look and think, ¿para qué?" — I'm going in skeptical. For FitFlow with 11 reqs and 5 dependencies, I don't expect the graph to add much value over the list.

**Action trace**:
1. Find ViewToggle — per bundle it's the pill toggle between "List" / "Graph" in the top-right cluster.
2. Click "Graph."
3. Graph view renders — Cytoscape.js force-directed layout. My 11 reqs appear as circles sized by edge count. Status-colored fills. Edges not yet created (T8 hasn't happened), so right now the graph is 11 disconnected dots.
4. Since I haven't added deps yet, all 11 nodes are orphans. In my specific walkthrough order (T7 before T8) I see a wall of disconnected dots. If I'd done T8 first, I'd see 5 edges.
5. Visually — all the nodes cluster at the bottom as a horizontal row per bundle's "orphan cluster" pattern. This reads as "debug overlay," not as "here's my project."
6. I try to click a node — per bundle clicking selects and opens the right-side detail panel. Works.
7. I try to pan/zoom — wheel scroll zooms, drag pans per cytoscape defaults. No visible controls — no "+/-" buttons, no reset, no fit-to-screen.
8. I try to find R5 "Schedule syncs from backend API on app launch" by title. No search "jump to node" per bundle. I squint at labels — 11px slate-200 text below each circle. Readable but tiring.
9. I can't find a legend for node colors. I remember roughly that green = accepted, grey = draft, but the other 5 colors I'd have to hover to decode. No legend in app per bundle.

**Report**:
- **Toggle obvious?**: Moderately. Pill toggle in top-right is a standard pattern but buried among kebab + avatar. I found it in 5 seconds, not 1 second.
- **First visual impression**: For MY project (before edges): underwhelming — just a row of disconnected dots. For the DOGFOOD demo project I saw in Phase 12.3: "bonito" but "¿para qué?" — same verdict here. Orphan cluster dominates. The bundle's issue-003 "reads as debug overlay" is accurate.
- **Understandable without legend**: Node color → status partially decodable (green/red/grey are universal enough). Edge color → mostly not. I wouldn't know blocks is red vs conflicts is red without the legend.
- **Confusing**: Why do nodes with 0 edges exist on this screen at all? For a "see dependencies" view, showing isolated nodes just adds noise. I'd want them filtered or dimmed.
- **Identify my just-added reqs**: YES, after hunting. 11 dots, I can scan labels and find them. For 50 reqs this would fail.
- **Time to locate a specific node**: ~15 seconds for a project of 11 nodes. With 50+ nodes, 30–60s. With 100+, I'd give up and use list view.

**Friction events**:
- Orphan nodes dominate the view — Major — for my 11 reqs with 5 deps, 6 nodes are orphans. That's 55% orphan. Reads as broken.
- No legend for status colors — Minor — I can infer from list view's dot colors, but a corner legend would cost them nothing.
- No legend for edge types — Minor — most edges will be `depends_on` (indigo) for my use case, but blocks/conflicts/relates should be visible.
- No layout switcher — Major — Phase 12.3 Q20 I preferred Alt A (hierarchical) or Alt B (swimlane). Force-directed is the weakest layout for a task-graph, which is what mobile app reqs are.
- No filter (show only blockers, hide won't, highlight path) — Major — without this, graph is read-only eye-candy.
- No zoom controls — Minor — wheel works but a "fit to screen" button would help.
- No search/jump-to-node — Minor for my size, Major for bigger projects.
- No mini-map — Minor for my size.
- No drag-to-connect — Blocker for T8 (see T8).
- **Does the graph help me do ANY task?** — for finding blocked items (T9): partially. For creating deps (T8): no. For sharing (T10): no (shared view is list-style). For exporting (T12): no. For status changes (T6): no. So it's a view that tells me structure once I've built it elsewhere. **H1 signal: rejected for my use case.**

**Delight events**:
- Aesthetically, green + violet + slate is pretty — Minor.
- Clicking a node opens detail pane without leaving graph — Minor — nice for "explore then edit."
- Edge colors / styles per type — Minor — when edges DO exist, differentiating blocks (red) vs depends_on (indigo) is nice.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: YES for "switch to graph view" — clear toggle.
- Q2: PARTIAL — toggle findable, deeper controls (filter, layout, search) not findable.
- Q3: PARTIAL — I see my nodes, but I'm not sure I'm seeing everything vs a subset.
- Q4: YES — "List" toggle gets me back instantly.

**Success verdict**: Partial — I see the graph, I can identify nodes, but it doesn't help me do any specific task better than list. Time bucket: 60 seconds to orient, and I'd switch back.

**Sentiment (1-5)**: 2/5 — Phase 12.3 Q18 "[a] List only" preference confirmed by task behavior. "Pretty but ¿para qué?"

**H1 signal**: Would I prefer graph as primary? **NO.** For 15–20 reqs per agency project, list + detail pane is the way. Graph might shine for 100+ node enterprise projects, but I don't do those. This matches my Phase 12.3 answer verbatim.

---

## T8 — Create 3-5 dependencies (edges)

**Pre-expectation**: My FitFlow plan has 5 deps. I expect either (a) drag-connect in graph view, node-to-node, or (b) a "+ Add dependency" button in the list-view detail pane's Dependencies section. Either would work. Miro, whimsical, Figma all support (a); Linear, Jira support (b).

**Action trace**:
1. Graph view first. Try to drag from R3 node to R2 node (dep: R3 book depends on R2 detail). Cytoscape default — no drag-to-connect affordance per bundle "[MISSING]: No drag-to-connect affordance for creating new edges." Right-click a node — per bundle "[MISSING]: No right-click context menu on nodes/edges." Nothing happens.
2. Back to list view. Open R3 detail. Scroll to Dependencies section — per bundle "If no edges: section is hidden entirely." R3 has no edges yet, so the section is invisible. I can't see where to add one.
3. Even if section were visible, per bundle "[MISSING]: no 'Add dependency' button, no drag handles, no edge-type picker in the UI. Creating dependencies is only possible via API (`POST /projects/:id/edges`) — there is no web UI to create edges."
4. I'm stuck. I cannot create a dependency through the UI.
5. Same workaround as T3 milestones — open DevTools, make 5 POST calls with my session cookie. That's ~10 minutes if I have to figure out the endpoint schema. Or I'd skip the dependency tracking entirely and note it in the description textarea as plain text ("blocked by R2").

**Report**:
- **Discoverability of dep creation**: ZERO. No button, no drag, no keyboard shortcut, no right-click.
- **Clicks per edge**: N/A — cannot create.
- **Edge types supported**: Per bundle, 6 types (parent_of, depends_on, blocks, relates_to, conflicts_with, refines) exist in schema. None pickable in UI.
- **Delete / re-route an edge**: Presumably same — no UI.
- **Real-time update in graph view**: If I hacked deps in via API and reloaded, yes. But zero UX around it.

**Friction events**:
- **No UI to create dependencies at all** — BLOCKER — this is the second blocker of the walkthrough (first was T3 milestones). For a tool whose graph view is the headline visual feature, not being able to create edges in the UI is absurd. The graph view becomes read-only for edges you didn't create.
- No drag-to-connect in graph — Blocker — this is the ONE job I'd expect a graph view to do.
- No "+ Add dependency" in list detail — Blocker.
- No edge-type picker — Blocker because no entry point exists.
- Dependencies section hidden when empty — Minor — but it means even the affordance to "where edges would go if I had any" is invisible.

**Delight events**: None.

**Workaround reality**: For real agency work with 5 deps I'd just write them in the description text ("R3 depends on R2") and skip the graph feature entirely. That's a Major — the graph view loses 80% of its value if I can't create the data it visualizes.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: NO — I know I want to add a dep but no path presents itself.
- Q2: NO.
- Q3: NO.
- Q4: NO — not recoverable through UI.

**Success verdict**: FAIL. Time bucket: 2 minutes of hunting + give up. Or API hack = 15 min. I'd give up in real life.

**Sentiment (1-5)**: 1/5 — tied with T3 for worst task. Combined T3+T8 means two of the tool's core concepts (milestone, dependency) are not creatable through the UI. That's a MVP gap.

---

## T9 — Find blocked requirements

**Pre-expectation**: "Which reqs are blocked by an upstream locked/unfinished one?" — I expect a filter sidebar with "Blocked" toggle, or a visual cue in list/graph (red outline, "⚠ blocked" badge). Phase 12.3 Q5 already said "no 'blocked by' filter visible, no filter sidebar, nothing." So I'm going in pessimistic.

**Action trace**:
1. List view first. Scan for a filter control — per bundle "[MISSING]: No filter toggle (e.g., 'hide won't', 'show only locked')." Confirmed absent. Only MilestoneHeader chips filter by milestone (the "All" + milestone chips).
2. Click "All" → shows all reqs. Click a milestone chip → shows that milestone's reqs. Neither filters "blocked."
3. Search input — per bundle "[MISSING]: No search-within-list." So I can't even search titles.
4. I'd have to click each req and read the Dependencies → Incoming section to find "this depends on a locked item." For 11 reqs that's 11 clicks. For 50 reqs that's 50. Phase 12.3 Q5 I called this "brutal."
5. Graph view. In theory, I could look at the graph and trace red `blocks` edges or see locked nodes (which have 🔒 badge? No — per bundle lock icon is in the list, not confirmed on graph nodes). Assuming graph shows colored edges, I'd look for red `blocks` edges. But my 5 deps for FitFlow are all `depends_on`, not `blocks`. So `blocks`-red wouldn't help me.
6. Even if I think "OK look at locked nodes, trace their downstream" — no node highlight for locked, no visual "dependents of locked" mode.
7. I'd solve it by: in my head, knowing that R6 (cache) depends on R5 (sync API). If R5 is not yet done (status ≠ Accepted), then R6 is blocked. I'd manually cross-reference the list + my mental model of the deps.

**Report**:
- **Did list view solve it?**: NO. No filter, no badge, no column.
- **Did graph view solve it?**: Partially, if I'd hand-built a mental trace. No automated highlight, no "show blocked" filter.
- **What would I want added?**: (1) A "Blocked" filter toggle in the milestone header or as a quick chip. (2) A visual badge in list rows: "⚠ blocked by R5" under the title. (3) In graph: click a node → highlight all its upstream unfinished deps.

**Friction events**:
- No filter for blocked — Major — this is a core PM/dev question and the tool has no answer.
- No per-req "blocked by" badge in list — Major.
- No "show blocked" toggle in graph — Major.
- Dependencies section hidden when empty — Minor — but even with deps, I have to click each req.
- No search bar — Major — I can't even "find R6, see its deps, check if any are unlocked/un-accepted."

**Delight events**:
- When I DO open a req with deps, the Dependencies section shows both Outgoing and Incoming with target titles and edge-type badges — Minor delight when I'm already there, but getting there is the pain.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: PARTIAL — I know what "blocked" means, but the tool doesn't show me where to ask.
- Q2: NO — no filter/search control exists.
- Q3: N/A — can't complete.
- Q4: N/A.

**Success verdict**: FAIL (as expected per Phase 12.3 Q5). Time bucket: ~3 min of hunting + give up and go back to my Notion.

**Sentiment (1-5)**: 2/5 — predictable from Phase 12.3, still disappointing because "see blocked" is one of the top 3 reasons to centralize reqs.

---

## T10 — Share project via guest link

**Pre-expectation**: Phase 12.3 Q6 — I already said the shared view is "the best screen in the set, honestly." I expect the kebab or a "Share" button, click → drawer → generate link → copy → paste in Slack to my agency PM Matías. The guest sees a clean read-only list with progress. Phase 12.3 Q20 "delighted" — expectations high here.

**Action trace**:
1. Find share — per bundle, the kebab (⋯) top-right has "Export…" and "Share…" options. Click kebab → click Share…
2. Share drawer slides in from right, 512px wide. Tab header has "Export" / "Share" (toggle to Share tab).
3. Label "View scope for new link" + dropdown:
   - "Locked only — accepted + rejected from locked milestones"
   - "All with status (except archived)"
4. I pick "Locked only" because I want Matías to see just the finalized scope, not the drafty in-progress stuff. Or actually I pick "All" because at week 4 we're still in M1 flux and he needs to see everything.
5. Click "Create guest link."
6. URL appears, monospaced violet-300, with [Copy] + [Revoke] buttons.
7. Click Copy. URL in clipboard. Paste into Slack DM to Matías: "Dale, acá va el estado del FitFlow."
8. (Imagining) Matías opens the link: he sees `/shared/:slug` — top header "SHARED PROJECT" label, H1 "FitFlow Mobile — Energia Gym," "Shared by Diego," progress bar "{N} of {N} accepted, X%," then reqs grouped by milestone with status dots + priority + status pills.
9. For FitFlow's current state (at time of this walkthrough, I've Accepted R1 and R5 via Lock, R6 is In Review, rest are Draft/Active): progress bar reads "2 of 11 accepted, 18%."
10. Matías scans, sees the milestones, sees priorities, sees status — knows what's shipped and what's coming.

**Report**:
- **Share feature obviousness**: Not great. Kebab (⋯) is standard but a "Share" button in the top bar would be more discoverable. I'd call it Minor friction because every dev tool uses kebab for this. Non-devs would hunt.
- **Stakeholder view shows/hides**: Shows — project name, owner name, progress bar, reqs grouped by milestone, status dots, priority/status pills, link count per req. Hides — dependencies list (bundle doesn't mention them in guest view), comments (don't exist anyway), owner assignment (doesn't exist), descriptions? (unclear — bundle says "title + priority badge + status badge + link count" for each row, so description might be omitted from guest view).
- **Can stakeholder comment/reply?**: NO — per bundle "[MISSING]: No comment / reaction / approve button for stakeholder."
- **Read receipts / last-viewed**: NO — per bundle "[MISSING]: No 'link last viewed by {name}' signal."
- **Would this solve my share pain?**: 60% yes. Better than my current "paste a Notion link" because the progress bar + clean status pills are more visual. But missing: (a) Figma frame thumbnails next to each req (my #1 ask), (b) a "comment / ask question" CTA for Matías so he can reply without switching tools, (c) descriptions in the shared view so Matías knows what each req means (if they're indeed hidden per bundle).
- **Compared to current workflow** (Notion shared page + Slack link + Figma link alongside): This is cleaner for progress scanning, worse for context (no Figma embed), same for comments (Notion has them, this doesn't).

**Friction events**:
- Kebab discoverability — Minor.
- No "preview shared view" button in drawer before sending — Minor — I want to see what Matías sees before I hit send.
- No scope more fine-grained than the two dropdown options — Minor — what if I want "all M1 + M2 but not M3"?
- No expiration on link — Minor — what if Matías forwards it to his boss's boss? I can revoke but I can't auto-expire.
- No password — Minor.
- No email invite (just a link) — Minor — I'd want to send "diego@ invited matías@" record of who I shared with.
- No descriptions visible in guest view (suspected) — Major if true — Matías needs to know what R6 "Cache latest-known schedule locally for offline use" actually means without reading the title only.
- No Figma embed in guest view either — Major — same gap as detail pane, but worse because this is the client-facing artifact.
- No comments for stakeholder — Major — defeats half the value of sharing. If Matías has a question he pastes in Slack, context switches.

**Delight events**:
- Progress bar "X of Y accepted, Z%" — DELIGHT — Phase 12.3 Q10 "88% green progress bar is satisfying, the Must/Won't/Accepted/Rejected chips are visually loud enough that a non-dev agency client can scan." Still true. This is the one moment I smile.
- Read-only public URL, no login wall — Delight — "Dale, no login" is what Matías wants.
- Clean typography + grouping by milestone — Delight.
- Revoke button present — Minor — security hygiene I appreciate.
- Guest view as separate URL structure `/shared/:slug` — Minor — feels robust.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: PARTIAL — "share project" is clear, kebab location slightly obscure.
- Q2: YES once I click kebab.
- Q3: YES — link appears, copy button works, I can open the link myself to verify.
- Q4: YES — Revoke button present, can create a new link.

**Success verdict**: Pass. Time bucket: 30 seconds. This is the fastest and smoothest task in the whole walkthrough.

**Sentiment (1-5)**: 4/5 — Phase 12.3 Q10 "best screen in the set" preserved. Dropped from potential 5/5 because of the missing Figma context and missing comment ability, both of which matter to my specific workflow.

---

## T11 — Assign / comment on a requirement

**Pre-expectation**: I want to assign R1 to me (dev) and R6 to Lucía (designer, for the offline banner copy review). I want to leave a comment on R7 saying "talk to Matías about whether offline is really MUST or just SHOULD." I expect: owner/assignee dropdown in detail pane + comment thread below dependencies. Phase 12.3 Q14 I said I'd want a way to tag Lucía.

**Action trace**:
1. Open R1 detail. Scan for "Assignee" or "Owner" field — per bundle "[MISSING]: No assignee field (no 'Owner' / 'Reviewer')." Not present.
2. Scroll looking for comments — per bundle "[MISSING]: No comment thread." Not present.
3. Scroll looking for an activity feed / audit log — per bundle "[MISSING]: No activity feed / audit log." Not present.
4. I abuse the tags field for assignee: type `owner:lucia` for R6. Ugly, non-queryable, but at least present.
5. I abuse the description field for comments: append `// DIEGO: talk to Matías about offline MUST vs SHOULD` at bottom of R7 description. Fragile — if I open the description, my cursor lands in the middle of the spec.
6. I can't actually notify Lucía. She doesn't have a user account in this tool. If I added her, she'd see nothing via email — no notification system per bundle's backend API summary.

**Report**:
- **Assignee field present?**: NO. Reaction: mild frustration, but not surprise. Phase 12.3 Q14 I already flagged this. I know this is a Sprint B feature per task protocol notes.
- **Comment thread?**: NO. Workaround: description field abuse, or Slack message with the req URL.
- **Impact on workflow**: Major. When I work with Lucía for 3 weeks on FitFlow, we leave maybe 20 comments on various reqs — "this copy needs to be in Spanish not English," "the button should be green not violet," "scrap this, client hates it." Without in-tool comments that all goes to Slack where it vanishes in a week. Notion does this. We do not.
- **Change to WTP/Sean Ellis?**: Yes. Drops me closer to "Not disappointed" because without assignee + comments, this is a spec-writing tool, not a collaboration tool. My agency work is 2-person (me + Lucía) or 3-person (+ Matías the PM) minimum. A single-player tool is competing with Notion at a disadvantage.

**Friction events**:
- No assignee field — Major — Phase 12.3 Q14 top-5 ask.
- No comment thread — Major — Phase 12.3 Q14 #3 ask was "an AI panel" but comment thread is even more basic. Notion has it, Linear has it, Jira has it — everyone has it.
- No activity feed — Major — I want to see "Lucía changed R6 status 2h ago" when I re-open the tool.
- No notifications — Major — if Lucía reviews R6 I want a Slack ping or an email. Zero.
- No @ mentions — Major.
- No reviewer-required toggle — Minor — I'd want "R6 needs review by Lucía before lock."

**Delight events**: None. This task is a graceful-fail per task protocol expectations.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: NO — I know what I want, tool gives no entry point.
- Q2: NO.
- Q3: N/A.
- Q4: N/A.

**Success verdict**: FAIL (expected — Sprint B feature). Time bucket: 30 seconds of scanning + acknowledge absence.

**Sentiment (1-5)**: 1/5 — comments + assignee are so table-stakes for any multi-player work that their absence is a "ship blocker" from my perspective. For a solo dev it's less critical, but I'm not solo — I work with Lucía and Matías.

---

## T12 — Export / CLI / external integration

**Pre-expectation**: Phase 12.3 Q7 — I want my Cursor hook config generated from these reqs. Phase 12.3 Q14 — I want an AI panel "generate my Cursor hook config" right in the tool. Let's see what Export actually offers and whether it covers my Swift/Flutter stack.

**Action trace**:
1. Kebab (⋯) top-right → Export…
2. Drawer slides in, Export tab active.
3. Per bundle, 4 format options:
   1. **CLAUDE.md** — "For Claude Code projects"
   2. **.cursorrules** — "For Cursor IDE"
   3. **AGENTS.md** — "Generic agent guidance"
   4. **hook config (JSON)** — "Claude Code / Cursor hooks" → hooks.json
4. Which one do I need?
   - **CLAUDE.md** — I use Claude Code occasionally. OK, this works for any project. But: it's a generic markdown file that Claude reads. Nothing Swift-specific, nothing Flutter-specific. The "hooks" it mentions are file-watcher style, not relevant to Xcode compilation or Flutter build.
   - **.cursorrules** — I use Cursor for my Flutter Dart code (60–70% AI). This is relevant. But .cursorrules is a Cursor-specific format; it doesn't help my Xcode Swift workflow at all. For pure-Swift iOS work I'm inside Xcode, no AI hooks available. So .cursorrules covers maybe 30% of my stack.
   - **AGENTS.md** — generic. OpenSpec competitor uses this format per Phase 12.3 Q22. Neutral.
   - **hook config (JSON)** — For Claude Code + Cursor hooks. Again, IDE-centric, not Xcode.
5. I'd download .cursorrules, open my FitFlow Flutter project, drop it in. Maybe it catches scope violations there. Zero coverage on the Swift side.
6. Click .cursorrules → preview renders (read-only mono bg-slate-950). Copy or Download button.
7. For my actual Swift stack, there's NOTHING. No `.swiftlint.yml` generation, no Xcode build phase script, no `*.podspec` annotations. I'm a second-class user.
8. CLI? Per bundle "Routes DO NOT exist for: CLI (no telemetry or sync endpoints)." There's no `megaproduct pull --project=fitflow` command to fetch reqs into my terminal. OpenSpec has this (Phase 12.3 Q22). We don't.
9. MCP? Per bundle backend summary, no MCP server. Phase 12.3 Q21 I noted Obsidian+MCP has community plugins; we have nothing.
10. PDF export for clients? Per bundle "[MISSING]: No PDF export." Phase 12.3 Q14 I said I wanted PDF export for clients who print. Absent.
11. Linear / Jira / Notion push? Per bundle "[MISSING]: No Linear / Jira / Notion direct push — only file download." My agency uses Notion; I'd want to push reqs into a Notion database. Cannot.

**Report**:
- **Export button present?**: YES, via kebab.
- **Integration menu?**: NO — only file-download formats, no service integrations.
- **CLI mentioned?**: NO — not in landing, not in settings (no settings page), not in docs (no docs).
- **MCP mentioned?**: NO.
- **Friction events**: strong.
- **Does absence change WTP / Sean Ellis?**: Yes — drops my WTP. The exports cover Cursor (partially, only my Flutter code) and Claude Code (marginal to me). They miss Xcode entirely. For a tool positioned as "your AI honors scope," not having Xcode-compatible output for iOS native development is a big gap for mobile devs.

**Friction events**:
- **.cursorrules and CLAUDE.md MISS my Swift stack** — Major — as persona brief explicitly notes: "Diego's stack is Swift/Flutter — .cursorrules and CLAUDE.md formats MISS his target." Confirmed in the task.
- No Xcode / SwiftLint / iOS-native export — Major — I'd want "export as .swiftlint.yml custom rules" or "export as a Xcode build phase script" or even just plain YAML that my own script can parse.
- No Flutter-specific format — Minor — Cursor .cursorrules works OK for Flutter/Dart code I write in Cursor, but a Flutter-specific `analysis_options.yaml` augmentation would be 10x better.
- No CLI — Major — Phase 12.3 Q22 OpenSpec comparison — OpenSpec is a CLI, matches where I live (terminal + xcodebuild + flutter run). We're web-only.
- No MCP server — Minor — but Phase 12.3 Q21 noted Obsidian+MCP has this, and Claude Code works with MCP — so we're missing an integration vector.
- No PDF export — Major — clients who want to print or forward. Also my preferred "client deliverable" format.
- No Linear / Jira / Notion push — Major — my agency uses Notion, Matías lives there. I'd want a "push to Notion" button.
- No Markdown (generic) export — Minor — CLAUDE.md is markdown but branded to Claude. A plain `.md` for "paste into any doc" would be neutral.
- No scheduled export / email report — Minor.
- No API key / webhook — Minor.

**Delight events**:
- 4 formats covering Claude Code + Cursor — Minor — better than nothing.
- Preview-before-copy pattern — Minor — I can see what I'm getting.
- Copy + Download options — Minor — both are useful.

**Cognitive walkthrough (Q1-Q4)**:
- Q1: PARTIAL — I know I want to export but I don't know which format matches my stack.
- Q2: YES for web/Cursor users; NO for Swift users.
- Q3: YES — preview renders, I can see what the export contains.
- Q4: YES — can switch format radio freely.

**Success verdict**: Partial pass for Flutter/Cursor (30% of my work). Fail for Swift/Xcode (70% of my work). Time bucket: 1 min to try all 4 formats + acknowledge mismatch.

**Sentiment (1-5)**: 2/5 — the export exists and works for its intended audience (web/Cursor/Claude Code devs). For a mobile dev it's a 30% solution. My Phase 12.3 Q25 "forced pick = OpenSpec" reasoning — "free, terminal-native, AGENTS.md auto-setup" — gets reinforced here because OpenSpec's CLI would be a better fit.

---

## Post-session

### PS1 ratings (ease/speed/confidence/trust)

- **Ease of use**: 2/5 — T3 (milestones) and T8 (deps) are blockers via UI. T5 (flesh-out) is hamstrung by missing fields. T10 (share) and T4 (quick-add) are the two bright spots.
- **Speed to complete**: 2/5 — tasks that work are fast, tasks that don't waste 5–10 minutes each.
- **Confidence in the result**: 2/5 — autosave is invisible, status dropdown race (issue-002) makes me second-guess, missing fields mean my spec is incomplete.
- **Trust tool is ready for my workflow**: 1/5 — not ready for mobile dev agency work. Missing: platform tag, Figma embed, AC, comments, assignees, CLI, PDF export, iOS-native formats. These aren't polish, they're table-stakes for my niche.

### PS2. Would you use this tomorrow?

**Maybe.** For ONE specific sub-workflow: generating a client-shareable progress URL for my active agency projects. I'd keep FitFlow's reqs in Notion (where I already have AC + Figma embeds + comments) and manually sync the status bar here just to get the nice shared `/shared/:slug` page for Matías. That's a narrow "companion" use, not "primary tool." Not what the product is positioned as.

### PS3. Top 3 persisting frictions (ranked by slowdown)

1. **No UI to create milestones or dependencies** — T3 + T8 — two blockers in one session. For a tool centered on "milestones" and "graph of dependencies," not being able to create either of them in the UI is a product bug. This is #1 by a wide margin.
2. **No mobile-stack context anywhere** — no platform tag (iOS/Android/Flutter), no Figma embed, no screenshot attachment, no Xcode export. Persistent across T2, T4, T5, T12. This is Phase 12.3 Q19 dealbreaker confirmed.
3. **No collaboration primitives** — no assignee, no comments, no notifications, no activity feed. T11 fails, but the absence also degrades T5 (I can't @mention Lucía on R6) and T10 (stakeholder can't reply on shared view).

### PS4. Top 3 delights

1. **Shared guest view + progress bar** — T10 — clean, visual, no login wall. Best screen in the set, still agreed with Phase 12.3 Q10.
2. **Quick-add at bottom of list** — T4 — fast, keyboard-native, low ceremony.
3. **Status enum + colored dots** — T5, T6 — the 7-status taxonomy (minus the Active/In Progress duplicate) is richer than Notion's free-text. Colored dots on list rows help scanning.

### PS5. Revised Sean Ellis

**[b] Somewhat disappointed** — same as Phase 12.3. No shift.

Tasks reinforced my Phase 12.3 opinion:
- T10 (share) confirmed the delight I called out.
- T3, T8, T11 confirmed the blockers I anticipated (milestones, deps, assignee/comments).
- T5 confirmed the Figma/platform/AC gaps.
- T12 confirmed the Swift/Xcode mismatch.

Net: no movement because every task landed where I expected. If anything, T3 + T8 pushed me closer to [c] Not disappointed (because the two blockers are basic product bugs), but T10 and the shared view pulled me back to [b]. Equilibrium holds.

### PS6. Revised NPS

**5** — down from 6. One-point drop.

Rationale: Phase 12.3 I gave 6 based on screenshots. After actually trying to do 12 tasks, I hit two blockers (T3, T8) that aren't visible from screenshots alone. The blockers tell me the product is less MVP-complete than the screens suggest. Still recommendable to Next.js freelancer friends who don't need milestone creation in UI (maybe?) — so not below 5. But not 6 anymore.

### PS7. Revised WTP

- **Free tier hard requirement?**: YES — I'd need to try it on 1 project free before paying for a second. $0 for solo/single-project use.
- **Paid tier acceptable for this**: $5/mo — same as Phase 12.3 lower bound. Below ChatPRD, on par with Obsidian Sync.
- **Ceiling before I churn**: $10/mo — Phase 12.3 said $12 max if it nailed Figma + Flutter + iOS. After tasks, without those, $10 is already generous. $15+ and I'm gone.

### PS8. Top 3 fixes (by expected Sean Ellis lift)

1. **Add UI for milestone + dependency creation** (+ lift from [b] → [a] Very disappointed on 0.4 probability, because this unblocks 2 of the 12 tasks and makes the tool usable) — the single highest-leverage fix. Bundle already flags both as missing. Make milestone creation a button in MilestoneHeader; add "+ Add dependency" in Dependencies section of detail pane, with edge-type picker.
2. **Add Figma embed field + screenshot attachment on req** (+ [b] → [a] on 0.3 probability, for mobile-design workflow specifically) — Phase 12.3 Q14 #1 ask. Without this, I can't replace Notion; with it, I'd switch.
3. **Add assignee + comment thread** (+ [b] → [a] on 0.2 probability) — T11 fail. Without this I can't collaborate with Lucía in-tool. Even a lightweight "mention by email + one-field comments" would move the needle.

Honorable mention: **add platform tag as first-class field (iOS/Android/Flutter/web)** — would also move me toward [a] but it's a subset of #2 in terms of mobile-niche fit.

### PS9. Open mic

*"Dale, muchachos. Look — the landing page promise is sharp: 'Lock the scope, your AI honors it.' That's a real pain for agency devs. I believe in the pitch. But when I sit down with my FitFlow project — 11 reqs, 3 milestones, 5 deps, iOS + Android + Flutter stack — I hit a wall at task 3 (can't add milestones in UI) and task 8 (can't add deps in UI). Those are the two features your whole model is built on. Fix those first before any polish. Second: if you want mobile devs, you need three things — a platform tag, a Figma frame URL field, and a PDF export for clients. Right now your exports are .cursorrules and CLAUDE.md which skip my Xcode world entirely. Third: the shared guest view is genuinely the best screen — the 88% green progress bar sells the whole product better than your landing page does. Put a screenshot of it ON the landing page. Finally — $5/mo is my ceiling right now. Get me to $12 by shipping Figma embed + milestone-UI + assignee. Pero che, you're 6 months of work away from me switching off Notion. Good luck."*

---

## Quant summary table

| Task | Success | Time | Sentiment | Friction count | Severity max |
|------|---------|------|-----------|----------------|--------------|
| T0 Landing | Partial (sign up, no info) | <10s | 3/5 | 5 | Major |
| T1 Post-login | Pass | <10s | 3/5 | 3 | Minor |
| T2 Create project | Pass | 30s | 3/5 | 5 | Major |
| T3 Add milestones | FAIL (UI blocker) | 10+ min hunting | 1/5 | 5 | Blocker |
| T4 Quick-add 4 reqs | Pass | 45s | 3/5 | 5 | Major |
| T5 Flesh-out 7 reqs | Partial | 8 min | 2/5 | 9 | Blocker (Figma) |
| T6 Status changes | Pass with confusion | 2 min | 3/5 | 5 | Major |
| T7 Graph view | Partial | 60s + switch back | 2/5 | 9 | Major |
| T8 Create deps | FAIL (UI blocker) | 2 min + give up | 1/5 | 5 | Blocker |
| T9 Find blocked | FAIL | 3 min + give up | 2/5 | 5 | Major |
| T10 Share project | Pass | 30s | 4/5 | 7 | Major |
| T11 Assign / comment | FAIL (not built) | 30s + acknowledge | 1/5 | 6 | Major |
| T12 Export | Partial (Flutter only) | 1 min | 2/5 | 9 | Major |

**Completion rate**: 5 of 12 full pass (T1, T2, T4, T6-partial, T10). 3 partial (T5, T7, T12). 4 fail (T3, T8, T9, T11). = **5/12 clean success**, 8/12 if counting partials as success.

**Friction totals**:
- Blockers: 3 (T3 milestone-create, T5 Figma-embed, T8 dep-create)
- Majors: ~40 across tasks
- Minors: ~25 across tasks

**Sentiment average**: 2.2/5 (sum 28 / 13 tasks)

**Key H1 signal**: Task T7 confirms Diego's Phase 12.3 Q18 "[a] List only" preference. Graph view is pretty but doesn't help any specific task. H1 rejected for this persona.

**Net shift vs Phase 12.3**:
- Sean Ellis: [b] → [b] (unchanged)
- NPS: 6 → 5 (−1, task-surfaced blockers T3 + T8)
- WTP ceiling: $12 → $10 (−$2, lower confidence after task experience)
- View preference: confirmed list-only
- Friction dealbreaker: confirmed no-mobile-context (Phase 12.3 Q19 [f] Other)
