# Persona P01 — Alex (solo indie SaaS builder, California)

**Randomization seed**: 1
**Screens order**: Landing → list → graph
**Alt projectdetail order**: A, B, C
**Alt graphview order**: A, B
**Competitor cards attached**: ChatPRD, OpenSpec, Obsidian+MCP (order as listed)

## Part 1 — 5-second impression

**Q1 (Landing)**: Okay, "Lock the scope. Your AI honors it." — not gonna lie, that headline hits. That's literally my daily pain with Cursor. I ask for a button, it rewrites the whole auth flow. The subhead says auto-generate hooks for Claude Code + Cursor to block out-of-scope changes, and that's exactly the tool-shaped hole in my workflow. Big purple "Sign in with GitHub" button, clean dark UI, no enterprise vibe — feels like it's built for people like me. I'd click.

**Q2 (ProjectDetail list)**: Inside "megaProduct MVP" I see three milestone chips across the top — v0 Foundation Fix with a lock icon and "8 of 7 max" which is confusing (how is it 8 of 7?), then v1 CRUD Completion 5/10, v2 Discovery & Depth 5/10. Left rail has 21 requirements grouped by milestone with little colored status dots and lock icons next to the locked ones. Feels kinda Linear-meets-Notion. Not overwhelming, but also kinda plain — I'd want more info-density for 21 reqs. Detail pane is empty until you click something.

**Q3 (Graph)**: Switched to Graph and honestly it's a mixed bag. The connected cluster up top is cool — I can see Milestone lock → Prisma migration → Individual requirement lock dependency chain in a glance, that's legit useful. But then there's this whole row of orphan nodes glued to the bottom like a footer, which looks like a debug view. Tbh my Obsidian graph does this too and I ignore it there. Not gimmicky, but it needs work before it's my daily driver.

## Part 2 — Task walkthrough

**Q4 (Create)**: Okay so to add "User should be able to archive completed projects" with priority MUST and milestone v2 — I see an input at the bottom left that says "Type title, press Enter". So I'd type the title there, hit Enter. But then how do I set priority=MUST and milestone=v2? I assume the req gets created as Draft with no milestone and I have to click it, which opens the detail pane where I see a Priority dropdown (Must/Should/Could) and a Milestone dropdown. Three steps instead of one. A quick-add modal with those two fields would save me time. Also it's unclear if pressing Enter auto-routes it to v2 or dumps it in Unassigned.

**Q5 (Find blocked)**: To find everything blocked by a locked item — honestly neither view nails this. In the list view I see lock icons on rows in v0 Foundation Fix but there's no filter for "blocked by locked". In the graph I can kinda trace lines from locked (green) nodes, but the orphan row at the bottom is noise and there's no visual distinction between "this edge points into a locked thing" vs a regular dep. For this task I'd actually use graph, but I'd need an "isolate blocked" filter or a red pulse on blocked items. Right now I'd be eyeballing it, which is exactly what I'm trying to avoid.

**Q6 (Share)**: The shared link view is clean — "7 of 8 accepted, 88%" with that big green progress bar, then a list of MUSTs with green Accepted chips and one red Rejected "Project-level lock". For a non-technical stakeholder that's actually solid, no jargon, no lock icons cluttering things. But it's only showing v0 Foundation Fix — where's v1 and v2? My stakeholder cares about the full roadmap. Also no "last updated" timestamp, no comments, no way for them to click "approve". So yeah, solves the "show them a digest" problem, creates the "now they email me back" problem.

## Part 3 — Deep open

**Q7**: What's unclear — the whole lock model. The v0 chip says "8 of 7 max" with a lock icon which I still don't get; is 7 the limit and we broke it? Is lock = frozen or lock = WIP cap? Then in the requirement detail I see "Locked via milestone. Unlock the milestone first" which sort of explains it, but the interaction between milestone lock, individual req lock, and the statuses (Accepted, In Review, Draft) isn't laid out anywhere. For a solo builder I can figure it out, but first 10 minutes I'd be poking every chip.

**Q8**: What's missing — a real AI-assist surface inside the product. The landing page sold me on "auto-generate hooks" but inside the app I see zero AI. Where's the "paste my Cursor prompt, tell me if it's in-scope" thing? Also no search bar that I can find (there's a req titled "Search requirements by title/description" in v2 backlog, so it's planned but not there). No .cursorrules export visible. No keyboard shortcuts hints. And for 4 side-projects in parallel, I need quick project switching — right now I'd have to go back to /projects every time.

**Q9**: Where I'd be afraid to mess up — the red "Delete requirement" button at the bottom of the requirement detail pane, no confirm shown. Also the kebab menu on the locked milestone chip has "Unlock milestone" as a one-click action — if that cascades and unlocks all 8 reqs inside, I'd want a warning modal. And the status dropdown in detail showing "Draft" for a req that the list says is Accepted — that screams "I'm about to overwrite state by accident". Basically any destructive or state-mutating control without a confirm makes me nervous.

**Q10**: Positive surprise — the landing copy. Most tools in this space pitch "collaboration" or "single source of truth" enterprise buzz. "Lock the scope, your AI honors it" is the first headline that talks to indie vibe-coders directly. Also the shared stakeholder view being genuinely clean is a nice touch. Negative surprise — how empty the detail pane is when nothing's selected ("No requirement selected"), that's like 70% of my screen real estate doing nothing. And the orphan node row in graph view is just messy.

**Q11**: vs my current stack — I keep a Notion doc per project with bullet-list reqs and inline `# don't touch` comments in the code. Objectively better here: actual dependencies between reqs (Notion has zero of that), a graph that shows blockers, and the whole "locked scope → AI respects it" promise if the hook generation actually works. Objectively worse: Notion has AI, search, embeds, comments, sharing that non-devs already understand. This tool doesn't have any of that yet. Also my Notion is free and this presumably isn't.

**Q12**: Name if I had to guess from the screens — I'd call it "ScopeLock" or "Guardrail". The whole product is clearly built around that lock metaphor — lock icons on milestone chips, locked-via-milestone banners, "Lock the scope" headline. "megaProduct" is obviously a placeholder. If the actual name leans into scope-locking for AI coding, it'd sell itself to my crowd. "RequirementGraph" would be too generic and wouldn't differentiate from Linear.

**Q13**: Would recommend to — other solo vibe-coders in my Discord, the folks shipping SaaS with Cursor who are tired of scope creep. Would also flag it to a buddy doing Claude Code agents at a seed-stage startup. Would NOT recommend to — my designer friend who doesn't code (nothing here for her), anyone on an enterprise team with Jira (they'd laugh), and honestly any PM whose team size is >5 engineers, because there's no collab/comments/assignees visible, it's clearly a single-player tool right now.

**Q14**: In 6 months — (1) actual Cursor/Claude Code hook generation working end-to-end, where I lock v0 and my AI literally refuses to touch anything outside it. That's the core promise. (2) A search bar, obviously. (3) A "paste PRD from Notion, auto-create reqs" import. (4) Some kind of change-review — when AI completes a req, it proposes status=Accepted and I one-click confirm. (5) Keyboard-first navigation. Without at least #1 and #2, I'd churn in a month.

**Q15**: I'd pay $15/mo, maybe $20 if the hook generation is rock-solid and saves me 2 hours/week of cleanup. My ceiling on productivity tools is $30/mo because I've already got Cursor ($20), Claude Pro, Vercel, Supabase — they all stack. Free tier with 1 project would get me in the door; $15 unlocks unlimited projects plus the hooks. $30+ and I'd bounce — I'm indie, not a funded team.

## Part 4 — Structured

**Q16 (Sean Ellis)**: **b** — Somewhat disappointed. The scope-lock promise is the right pitch, but as shown today the product is basically a req-tracker with a graph; I could limp along with Notion + inline code comments for another quarter without crying.

**Q17 (NPS 0-10)**: **6** — I'd mention it in my indie Discord with a "watch this one" caveat, but not actively push it until the AI-hook stuff actually ships and I see it block a real Cursor misfire.

**Q18 (view preference)**: **a** — List only. Graph is cool for a 30-second overview but I'll live in the list 90% of the time; the orphan row in graph alone makes it feel unfinished.

**Q19 (friction)**: **f (Other)** — The landing promises AI hooks / scope enforcement but inside the app I see zero AI surface; feels like a bait-and-switch until I find where that actually lives.

**Q20 (alts)**:
- ProjectDetail: **C (graph primary)** + why: the C alt with graph front-and-center and a condensed req list on the right is actually how I'd want to navigate dependencies day-to-day; current list-only hides the best part of the product.
- GraphView: **A (hierarchical)** + why: the hierarchical layout with project → milestones → requirements → dependents is readable at a glance; the swimlane B puts too much empty space between lanes for only 21 reqs.

## Part 5 — Competitors

**Q21 (ChatPRD)**: Different — ChatPRD is a chat-to-PRD generator; you converse with AI, it spits a single Markdown doc, no versioning, no graph, no connected objects per the card. Our tool is the opposite: structured reqs, dependencies, a graph, milestone locks, and explicit hooks for Claude/Cursor. Use-instead — no, honestly alongside at most, for the cold-start "turn my idea into bullets" moment. They-do-better — the generative writing flow; the card says 100K+ PMs use it so they've nailed the "blank page" problem. Also Slack/Linear/Notion push integrations, which our thing totally lacks. We-do-better — we model requirements as objects with dependencies and state; ChatPRD is one dead doc per project. Also scope-locking for AI-coding is our lane, not theirs — their users are PMs, ours are vibe-coders shipping code today. $15 vs our presumed $15 is a wash.

**Q22 (OpenSpec)**: Different — OpenSpec is a TypeScript CLI storing specs as Markdown in the repo, delta-tracking ADDED/MODIFIED/REMOVED, free and open-source, 27K stars per the card. Our thing is a web UI with a visual graph and a hosted DB. Use-instead — tbh this might actually compete hard for me because it's free, it lives in my repo, and my agents already pick it up via AGENTS.md/CLAUDE.md. If I'm indie and cheap, OpenSpec is gravity. They-do-better — zero-vendor-lock-in, grep-able, Git-native, diffable in PRs, free, and the YC W26 launch means it's going to get polished fast. We-do-better — visual graph (their "dependency graph" is CLI output, not interactive per the card), status enum and locks as first-class concepts, shareable stakeholder view for non-devs. OpenSpec has no UI for my designer buddy.

**Q23 (Obsidian+MCP)**: Different — Obsidian is a local Markdown vault with `[[wiki-links]]` and a native force-directed graph, plus community MCP plugins to let Claude Code read/edit notes. Per the card it has no built-in concept of "requirement", "status", or "acceptance criterion" — all structure is convention. Our thing ships those concepts out of the box. Use-instead — I genuinely tried this setup last year; the graph was pretty but the zero structure killed me for real project tracking. I'd use Obsidian for knowledge-notes and ours for project scope. They-do-better — local-first (my data on my disk), unlimited free, insane plugin ecosystem, mature graph that's been iterated for years. We-do-better — opinionated schema (MUST/SHOULD/COULD, locks, milestones), hosted sharing URL for stakeholders, and an AI-hook story Obsidian+MCP doesn't have without duct-taping three plugins together.

**Q24 (rank 4)**: 1st=**OpenSpec** (free, repo-native, my agents already see it, YC-funded so shipping fast). 2nd=**Ours/megaProduct** (if the scope-lock + hook promise ships — right now it's on potential, not delivery). 3rd=**Obsidian+MCP** (I love it for notes but zero structure for actual project scope; I'd keep it for knowledge-base, not specs). 4th=**ChatPRD** (PM tool, not a vibe-coder tool; cool for the blank-page moment but I don't work in PRDs, I work in reqs + code). The ranking is basically "how repo-native + AI-native is this" — which is exactly what my workflow demands in 2026.

**Q25 (forced pick + residual concern)**: Tool=**OpenSpec**. Why — it's free, lives in my repo alongside my code, my Claude Code and Cursor agents pick it up automatically via AGENTS.md per the card, and 27K GitHub stars means the community's real and I won't be abandoned in 6 months. The spec-in-git pattern is also just objectively right for a solo indie running 4 projects. Residual concern — it's a CLI with no interactive UI; when I need to show my designer friend or a non-technical stakeholder "here's the scope we agreed on", I'm stuck screenshotting terminal output or writing my own renderer. That's exactly the gap where your product could win me back, if you shipped a "connects to OpenSpec repo" mode.

## Observed UX issues encountered during task

- **issue-001 (kebab clipping)**: I noticed when I clicked the three-dot kebab on the v0 Foundation Fix chip the "Unlock milestone" menu looked narrow/cropped — felt like it was getting clipped by the milestone bar container. Usable but janky.
- **issue-002 (status mismatch)**: Opened "Milestone lock with pre-gate and cascade" which is Accepted in the list (green dot), but the detail pane status dropdown says "Draft". That's confusing and makes me distrust the state — exactly the kind of thing I'd be scared to "fix" and accidentally overwrite.
- **issue-003 (orphan node row)**: The 10+ disconnected nodes glued in a single row at the bottom of the graph view look like debug output, not product. I'd filter them by default or put them in a collapsed "Unconnected" swimlane.
- **"8 of 7 max" confusion**: The v0 Foundation Fix chip reads "8 of 7 max" which is nonsense math; either the cap was violated or the label is wrong. First thing I'd question.
- **Empty detail pane waste**: 70% of the screen says "No requirement selected / Select a requirement from the list or create a new one" until I click something — that's a lot of dead real-estate on load.
- **No visible search**: For 21 reqs it's survivable, but I'd expect a search / filter up top especially since "Search requirements by title/description" is literally a v2 req in the backlog.
