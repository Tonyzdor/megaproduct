# Persona P09 — Raj (contract→team lead, India)

**Randomization seed**: 3
**Screens order**: Landing → graph → list
**Alt projectdetail order**: A, C, B
**Alt graphview order**: B, A
**Competitor cards attached**: Linear, Pathmode, Plane

## Part 1 — 5-second impression

**Q1 (Landing)**: "Lock the scope. Your AI honors it." — okay, this is speaking my language actually. I run a small shop, two contractors plus me, and half my headache is the offshore guy committing something nobody asked for because Claude told him so. The sub-line about Claude Code plus Cursor hooks — that tells me this is for developers who actually ship with AI, not another Jira clone. Only one purple "Sign in with GitHub" button, no pricing, no screenshots. I'd click further, but I'm already worried — no price means it's either cheap free tier or enterprise-expensive. For my budget that matters.

**Q2 (ProjectDetail list)**: Switching to graph first, actually you showed me graph. But okay, the list — this is clean, like Linear-lite. Left sidebar grouped by v0 Foundation Fix, v1 CRUD Completion, v2 Discovery & Depth — that's milestones, I get it. Small green and purple dots for status, little padlock icons next to each item in v0. The "21" count top-left is nice. Looks useful, not overwhelming. For my 3-person team this density feels right — I don't need a 40-column enterprise grid. But I see no assignee column, no "who is doing what" — that is a gap for me since I need to know which contractor picked up which req.

**Q3 (Graph)**: First reaction — interesting but I am not sure it pays for itself in my workflow. I see coloured dots scattered, lines between "Milestone lock with pre-gate and cascade" going to "Edit guard on locked requirements", another cluster near "Prisma migration". The layout is floaty, no clear top-to-bottom reading order. For me, sitting with my contractor on a Zoom call, I would say "open this graph" maybe once a week to show the big picture. Day-to-day I need list. Not gimmicky, but right now feels secondary. Also — padlocks appear in header chips "8 of 7 max", which confuses me.

## Part 2 — Task walkthrough

**Q4 (Create)**: Okay, to add "User should be able to archive completed projects", MUST, milestone v2 — on the list view I see the bottom input "Type title, press Enter". I would type the title there, press Enter, and then hope something opens. Looking at the requirement detail screen you showed — yes, that's where I set Priority dropdown "Must" and Milestone "v0 Foundation Fix", I would change it to v2. Tags field, description field, Draft dropdown top-right. Simple enough. But confusing part — default milestone is v0, I might forget to change it and my contractor works on wrong scope. I'd expect the bottom input to ask me milestone upfront, otherwise I will make mistakes under deadline pressure.

**Q5 (Find blocked)**: To find what depends on a locked item — honestly in the graph I see padlock icons on the chips (v0 "8 of 7 max" has lock), and red dot for "Project-level lock (rejected context)". But to trace blocked items downstream, I would need to click each locked node and read "Incoming DEPENDS ON". That's click-click-click. In list view, no "blocked" filter is visible at all. I would use graph for this, just because edges are at least drawn there. But I'd really want a filter chip saying "Show blocked by locked" on the list. Right now — missing. For my contractor I would have to say "go see the graph page" and they will guess. Not great.

**Q6 (Share)**: The shared page is nice, clean. "7 of 8 accepted, 88%" progress bar, each requirement with Must label, Accepted green chip, "2 links" meta. Powered by megaProduct footer. For sharing with a non-tech stakeholder — my client, say — this actually solves the main thing. They see status, priority, no edit buttons, no confusing graph. Rejected item sits at bottom clearly marked. Good. But new problem — I don't see any button on the earlier screens to generate this share link, or to control who can see it, or expiry. And the header says "Shared by Demo User" — will my client see "Shared by Raj K."? Branding matters when I present to my own clients.

## Part 3 — Deep open

**Q7**: Price is unclear. No mention anywhere. For my team — 3 seats — this matters a lot, because $20 per user per month means $60, which in INR is 5000 rupees recurring, and I need to justify that to myself. Also unclear — is this self-hosted or cloud? The GitHub sign-in suggests cloud, but for some of my contract clients I cannot put their requirements on a third-party SaaS. Finally, how exactly does the "hook" for Claude Code work — is it a CLI install, a GitHub app, does it run on my contractor's machine? That is THE feature on the landing page but I see zero of it in the screens.

**Q8**: Assignee field. Comments field. Activity log — who changed status, who edited description. Right now it is very single-player. My workflow is: I write the req in Google Sheets, I paste it in Slack to my offshore guy, he reads, then AI-commits. Here I would expect an @mention, a "assigned to Amit" badge, a thread below each req. None of that is here. Also — I'd expect Slack notifications or at least a digest email. For a distributed 3-person team, "who is blocking whom" today is messaging chaos.

**Q9**: The padlock and "Unlock milestone" kebab menu. If I unlock a milestone by accident during a late-night call with my client, my contractor starts editing accepted requirements, commits drift, and I cannot reverse. I would be afraid of that. Also the "Delete requirement" red button at the bottom of the detail page — no confirmation dialog shown. One wrong click on a mobile browser and a reviewed spec is gone. I want "Are you sure?" and undo. Also — changing Priority from Must to Won't: does that cascade to my contractor's AI hook? Unclear and scary.

**Q10**: Positive surprise — the "v0 Foundation Fix 8 of 7 max" header. I like the "of 7 max" constraint — it forces scope discipline. That's a feature I did not know I needed; right now in Sheets I just keep adding rows forever. Negative surprise — how empty the detail description field is. "Describe the requirement..." placeholder is begging for AI-generate-from-title. Also surprised there is no AI button anywhere visible — product is pitched as AI-native but the UI itself seems manual. Where is "generate acceptance criteria from title"?

**Q11**: Objectively better than Google Sheets — clearly. Structure, status enum, dependencies, graph, shareable link with progress bar. I would look much more professional to my clients showing them the shared view instead of pasting Sheets link. Worse — my Sheet has assignee column, formulas, I can sort by contractor, and it is free. Also my Sheet has comments per cell, tagged by name. Here no comments. And Sheets does not need GitHub sign-in — my non-dev client can just open link. Actually this product's shared page is better than Sheets for read-only sharing, I'll admit.

**Q12**: "ScopeLock". Or "LockSpec". The landing headline "Lock the scope" is the memorable thing, and nobody else I know of does that. "RequireLock", maybe. Actually — if I saw "ScopeLock" on ProductHunt I would click immediately. "megaProduct" is a placeholder name, nobody would call their product that seriously.

**Q13**: Recommend to — small agency owners like me running 2–5 person contract teams with heavy AI code use. Also Indian and Eastern European freelancer collectives on Upwork who are getting burned by AI scope creep. NOT recommend to — my brother who runs a 50-person Jira shop, he needs roadmaps, epics, OKR rollup, portfolio dashboards, none of which I see here. Also not to traditional enterprise PMs — they'd laugh at the minimal UI.

**Q14**: In 6 months I want: (1) assignee and comments, so my team actually uses it daily; (2) Slack integration that pings the contractor when a req changes; (3) a published price for small teams, ideally under $15/user; (4) self-host option for client-sensitive work; (5) bulk import from Google Sheets — I have 200+ rows I won't retype; (6) a proper mobile view because I review on phone between calls. Without at least assignee and price clarity, I cannot switch my team off Sheets.

**Q15**: Out of pocket — for just me, maybe $8 per month, in the Linear range. For my 3-person team, I'd stretch to maybe $20–25 total per month, not per user. Per-user pricing above $10 kills it for India-based small shops because our client billing rates are lower and every SaaS recurring cost compounds. If this were $30 flat for up to 5 seats, I'd sign up tomorrow. If it's $20 per seat, I stay on Sheets plus markdown in GitHub.

## Part 4 — Structured

**Q16 (Sean Ellis)**: [b] Somewhat disappointed — I'd miss the scope lock idea and the shared progress bar for clients, but without assignee field and with unknown price, I am not locked in; I could fall back to Google Sheets in a week.

**Q17 (NPS 0–10)**: 6 — I see promise in "Lock the scope" tagline and the shared page, but no assignees, no visible price, no team features mean I cannot confidently recommend to fellow agency friends yet.

**Q18 (view preference)**: [a] List only — day-to-day I scan by milestone and status; graph is a Monday-morning overview at best.

**Q19 (friction)**: [f] Other — no assignee column or team awareness anywhere, which kills it for a 3-person shop.

**Q20 (alts preference)**: ProjectDetail: A (dense table) — because it clearly shows Status, Priority, Milestone, Tags columns at a glance like my Sheet and I can eyeball who-owns-what if assignee column is added. GraphView: A (hierarchical) — the swimlane is nice for milestones but hierarchical with Project → Milestones → Reqs → Dependent is closer to how I explain scope to my contractor on a whiteboard.

## Part 5 — Competitors

**Q21 (Linear)**: (a) Different: the card says Linear is $8 Standard, $14 Plus, $16 Business with Agent, list-and-cycle centric, dependency graph implicit per item — your product is dependency-graph-forward and scope-lock-forward, Linear is issue-tracker-first. Linear's CEO saying "issue tracking is dead" and 25% of new issues created by agents is bold; your product's hook-based scope enforcement is a more defensive bet. (b) Instead vs alongside: for my 3-person team I would pick Linear over this today because $8/user is known and they have assignees, Slack, mobile. Alongside — only if your scope-lock hook plugs into Linear issues. (c) They do better: published pricing, keyboard-driven UI polish, team features, mobile app, Agent tier with Claude Code integration. (d) You do better: the locked-milestone concept and shared read-only view for stakeholders; Linear shares links but not a clean MUST-list for my non-dev client.

**Q22 (Pathmode)**: (a) Different: card says Pathmode is an "Intent Engineering Platform" with IntentSpec YAML/Markdown open standard and GitHub Action validator, plus a team-wide "Constitution" that constrains every spec. They push specs to Linear, Jira, AI agents — so Pathmode sits upstream. Your product looks like it owns the requirement itself plus enforces via Claude Code / Cursor hooks, similar philosophy but different abstraction level. (b) Instead vs alongside: alongside makes more sense — Pathmode for the spec authoring and validation, your tool for the scope-lock hook at commit time. But honestly for my 3-person shop, running two overlapping systems is too much. I'd pick one. (c) They do better: the Constitution concept for enforcing standards across specs (quality control across my contractors is literally my biggest pain), SOC2, open YAML standard means my work is portable. (d) You do better: graph view of dependencies, shared stakeholder link with progress bar, concrete Claude Code hook integration shown on landing.

**Q23 (Plane)**: (a) Different: card says Plane is AGPL-3.0 open-source, self-hostable including air-gapped, $6/user/mo paid starting, free Cloud tier, 47,600 GitHub stars, Plane AI with auto agent assignment, summaries, duplicate detection. Your product — closed, no self-host mentioned, price unknown, scope-lock hook is the unique angle. Plane is broad PM; you are narrow requirements-plus-AI-guard. (b) Instead vs alongside: for my situation — hybrid contract plus own product, India cost mindset — Plane almost wins before I even try your tool. $6/user, self-host for client-sensitive work, free tier for my smallest gigs. I would use Plane instead, not alongside. (c) They do better: self-host for air-gapped client projects, known $6/user price, duplicate detection (I would use this constantly), huge community with 47,600 stars means it won't disappear. (d) You do better: the scope-lock hook for Claude Code and Cursor specifically — Plane AI does summaries and auto-assignment, but I did not see a card-mentioned hook that blocks out-of-scope AI commits. Also your shared stakeholder page looked cleaner than generic PM.

**Q24 (rank 4)**: 1st = Plane, because $6/user, self-host, OSS with 47,600 stars gives me safety and fits India-small-team budget. 2nd = Linear, because $8 Standard is predictable and Agent tier integrates Claude Code for my AI-heavy workflow, though $16 for Business is steep for 3 seats. 3rd = your product, megaProduct — the scope-lock idea is genuinely novel and I love the shared view, but no price, no assignees, no self-host keep it below Plane and Linear for my context. 4th = Pathmode, because card shows it sits upstream of Linear/Jira, which means I'd still need Linear anyway, and price is not published, which for my budget is a deal-breaker.

**Q25 (forced pick)**: Tool = Plane. If my team forced me to pick one for 12 months, it is Plane — $6/user means $18/month for my 3-person team, self-host option protects my client NDAs, AGPL-3.0 means no lock-in, and 47,600 GitHub stars tells me the project is alive. Plane AI with duplicate detection addresses my contractor quality-inconsistency pain partially. Residual concern = Plane AI is broad PM-flavoured, not requirement-scope-guard-flavoured. I still would not have the Claude Code hook that blocks out-of-scope AI commits, which is my real pain. I would probably hack together a git pre-commit script myself to cover the gap, or watch your megaProduct's pricing announcement and switch the moment you publish a sub-$10/seat tier with self-host.

## Observed UX issues encountered during task (if any)
- No assignee / owner field anywhere — blocker for team use.
- No visible pricing on landing — stops small-budget evaluation.
- Delete requirement red button without confirmation shown.
- "Shared by Demo User" — unclear if shared page is white-labelable or shows my real name.
- No visible filter for "blocked by locked" in list view; requires clicking through graph.
- Default milestone on new requirement is v0 Foundation Fix — easy to submit into wrong scope under pressure.
- No AI-generate button for description/acceptance criteria despite AI-first pitch.
