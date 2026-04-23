# Persona P10 — Sofia (non-tech solo founder, NYC)

**Randomization seed**: 4
**Screens order**: Landing → list → graph
**Alt projectdetail order**: B, A, C
**Alt graphview order**: A, B
**Competitor cards attached**: Notion, Tana, ChatPRD

## Part 1 — 5-second impression

**Q1 (Landing)**: Okay so — "Lock the scope. Your AI honors it." That's a catchy line, I'll give them that. But then right under it: "Auto-generate hooks for Claude Code + Cursor. Block out-of-scope AI changes before they hit your commits." I have no idea what a hook is. I know what a commit is, barely. The only button is "Sign in with GitHub" which — I don't even have a real GitHub account, my contractor does. So this is clearly for developers, not for me. I'd bounce. If this is the product that's supposed to help me see what my dev is doing, nothing on this page tells me that.

**Q2 (ProjectDetail list)**: Okay, this is better — I can actually read it. "Your Projects" wait no, we're inside "megaProduct MVP" now. I see a left column with requirements grouped by "v0 Foundation Fix" and "v1 CRUD Completion" and "v2 Discovery & Depth." Those little "8 of 7 max" badges with the padlock are weird — it says eight out of seven which makes no math sense, and I don't know what max means. I see colored dots next to each item, red and green and grey and purple, nobody told me what the colors mean. But it's readable, it's like a Notion sidebar. Not overwhelming. Just… cryptic.

**Q3 (Graph)**: Oh wow. Okay so I clicked Graph in the top right. Now I see colored dots with little lines between them floating in space, and a bunch of dots along the bottom with no lines. Honestly? This looks like a science diagram. I can see some items are connected to others — like "Milestone lock with pre-gate and cascade" has a line down to "Prisma migration with CHECK constraint" which connects down to "Individual requirement lock endpoint." Is that showing me that this blocks that? If so — useful. But right now it feels gimmicky because nobody is explaining what the lines mean or why I should care.

## Part 2 — Task walkthrough

**Q4 (Create)**: Okay, add a new requirement called "User should be able to archive completed projects." I see a "Type title, press Enter" box at the very bottom of the left column — I'd type it there and hit enter. Then I'd expect a side panel to open where I can set priority and milestone. Looking at the requirement_detail screenshot — there's a PRIORITY dropdown with "Must" pre-filled, and a MILESTONE dropdown with "v0 Foundation Fix." I'd change those to MUST and v2. But wait — the priority dropdown says "Must" capital-M, not "MUST" all caps like the product people keep writing it. And what the hell is "Draft" in the top right corner — is that the status? Is my new requirement a draft until something? I'd probably set it and walk away confused. I don't see a Save button either, is it auto-save?

**Q5 (Find blocked)**: Blocked by a locked item — so I need to find the padlock icons and trace from there. In the list view I see a bunch of padlocks next to items in "v0 Foundation Fix" but the list doesn't visually show me which ones are blocked by the locked ones, they just all look similar. In the graph view, I can kind of squint and see the green dots connected by lines, and there's "Edit guard on locked requirements" at the top — but there's no highlight or color change telling me "these six are blocked by that one." I'd use the graph because at least it shows lines, but honestly neither view just gives me the answer. I'd want a filter button that says "Show only blocked items" and I don't see one. This is where I'd call my contractor and say "which ones can't be worked on yet."

**Q6 (Share)**: Oh. This. This is actually what I want. "Shared Project / megaProduct MVP / Shared by Demo User." A progress bar says "7 of 8 accepted, 88%." Then a clean list with green "Accepted" pills and one red "Rejected" pill at the bottom. Each row shows Must or Won't and the number of links. This is literally what I would send to my co-founder or an investor to say "here is where we are." No padlocks, no cryptic maxes, no kebab menus. If the regular app looked as clean as this shared view I'd stop complaining. My one concern: can the viewer see *when* things were accepted? Timeline? Because I care about velocity not just snapshot.

## Part 3 — Deep open

**Q7**: I don't understand what "locked" actually does. I see padlocks everywhere, I see "8 of 7 max" which I think is a limit but it's been exceeded? And the landing page said "lock the scope so AI honors it" — so locking is about telling my developer's AI not to go outside the lines? If that's the real pitch, say it inside the app, not just on the landing. Also: "v0 Foundation Fix," "v1 CRUD Completion," "v2 Discovery & Depth" — these are milestone names? They look like engineer internal jargon. My milestones in Notion are things like "Beta launch" and "First 10 customers."

**Q8**: A plain-English explanation. Tooltips. A glossary panel. Something on hover that tells me what "Must / Should / Could / Won't" means — I see those in the shared view (Must in red text, Won't in grey) and I can sort of guess it's priority, but my Notion database just uses P0 / P1 / P2 / P3 which I understand because a product manager taught me. Also — where's the person? Who's assigned? Who's responsible? I don't see a single human name anywhere except "Demo User" on the shared page. For me tracking my contractor is half about "who is doing what by when."

**Q9**: The kebab menu at the top with "Unlock milestone." If I clicked that by accident, does that let the contractor change stuff I told him not to change? And the red "Delete requirement" button at the bottom of the detail view — that's one click and it's gone? No confirmation shown? For a former PM who's been burned by people deleting tickets, that button scares me. I'd expect a modal that says "Are you sure? This will remove 2 dependencies."

**Q10**: Positively — the shared project page (the guest link). That's genuinely nice, it looks like a status email in web form. Negatively — the graph view with dots along the bottom not connected to anything. What are those? Orphan requirements? Backlog? Nobody explained and I'm staring at like twelve lonely dots.

**Q11**: Compared to my Notion "Requirements" database — Notion is much more forgiving for non-tech people. I made a table with Name, Status, Priority, Assignee, Due Date, Notes, and I understand every column because I wrote them. Notion also doesn't try to show me graphs I didn't ask for. BUT — Notion never tells me "your developer's AI can't touch this." Notion is passive. This tool is claiming to actively enforce scope. That's objectively better, if it works. I just need to believe it works without learning git.

**Q12**: "ScopeGuard." Or "Leash." Something that names the actual promise — you tell it what the boundaries are and it keeps the AI inside them. "megaProduct" means literally nothing to me as a name.

**Q13**: I'd recommend to two friends who are also non-tech founders struggling with contractors who use AI — but only if there's a version of the app that hides all the engineer words. I would absolutely NOT recommend this to my mom's accountant friend who tried to "build an app with ChatGPT" — this would drown him. And I would not recommend to a real engineer; they'd say it's too lightweight.

**Q14**: In six months I'd want: a tab that shows me "here's what the AI tried to do this week that I blocked, here's what it shipped." Like a feed. Also a Slack integration that pings me when my contractor's AI tries to touch a locked requirement. And people — let me assign a contractor's email to a requirement so I know who owns it. Right now it feels like a lonely app.

**Q15**: Out of pocket? I'd pay thirty to fifty dollars a month. Not more. And honestly I'm not paying for the graph or the list or the kebab menus — I'm paying for the shared-link page and the promise that my developer's AI won't quietly go rewrite the auth flow when I told him only to touch checkout. That promise alone is worth fifty bucks. If the shared link got a timeline view of what changed when, I'd go to sixty.

## Part 4 — Structured

**Q16 (Sean Ellis)**: [b] Somewhat disappointed — the shared-project view solves a real pain (visibility into what my contractor is doing) but I'd survive on Notion plus weekly Zoom calls.

**Q17 (NPS 0–10)**: 6 — I'd recommend to other non-tech founders with contractors, but I'd add "ignore the graph view at first, just use the shared link."

**Q18 (view preference)**: [a] List only — the graph is interesting but I can read a list and I can't really read a dot-cloud, and the shared-link page is just a list with better styling.

**Q19 (friction)**: [c] Unclear what "locked" / "Accepted" / "In Review" really mean — every word on the interface assumes I already know software development.

**Q20 (alts preference)**: ProjectDetail: **B (kanban)** — columns labeled Draft / Active / In Review / Accepted / Rejected actually let me see progress left-to-right, that's how I think about product work; A (dense table) is a wall of text for engineers; C (graph primary) makes the problem worse. GraphView: **A (hierarchical)** — I can see projects sit above milestones sit above requirements, that actually looks like an org chart and I can follow it; B (swimlane) is closer but still feels engineering.

## Part 5 — Competitors

**Q21 (Notion)**: **different** — the card says Notion is document-and-database-centric with no native graph visualization; this tool has the graph and the "lock the scope / AI honors it" promise which Notion doesn't enforce. Notion is passive, this is active. **use-instead** — I'd use this *alongside* Notion, not instead. I write my PRDs and investor docs in Notion, I'd use this tool specifically as the layer my contractor's AI reads from. **they-do-better** — the card says Notion now has MCP and an enterprise Jira connector; Notion is infinitely more flexible for non-tech writing, tables, wikis, and it's what stakeholders already know. Also Business tier is $15 which is cheaper than I'd pay this tool. **we-do-better** — this tool has the actual lockdown of scope against AI commits; the card says Notion has no requirements-specific model, people just fake it with a database. This tool gives me real guardrails. Notion can't block my contractor's AI from touching anything.

**Q22 (Tana)**: **different** — card says Tana is a knowledge graph workspace with supertags and an outliner, and they raised $25M with a 160k waitlist; so it's fancy and well-funded. But Tana doesn't ship a requirements template — I'd have to configure supertags like "Feature" and "Blocker" myself. This tool already gives me milestones, priority, dependencies out of the box. **use-instead** — no. Tana looks like it takes a weekend to set up and I have zero weekends. I'd rather use this tool's pre-made structure than build my own schema. **they-do-better** — the card mentions native MCP integrations for Claude Code, Codex, and Linear, and a real-time collaborative canvas. That collab canvas sounds great for me and my contractor doing a working session. Also Tana is $10 Plus which is dirt cheap compared to this tool's implied $30-50. **we-do-better** — this tool enforces scope against AI — Tana's card doesn't mention any enforcement, just reading and writing objects. And this tool has the shared-link view for non-tech stakeholders; Tana's card says nothing about guest-view pages. I'd be uncomfortable sending my investor a Tana outline.

**Q23 (ChatPRD)**: **different** — card says ChatPRD generates a single Markdown PRD from a chat prompt, one document, no versioning, no connected objects. This tool has connected requirements with dependencies and a persistent graph. Very different. ChatPRD writes the spec once; this tool *lives with* the spec over time. **use-instead** — I'd honestly use ChatPRD *before* this tool, not instead. I'd have ChatPRD draft me a PRD (card says 3 free docs, $15/mo Pro) then paste the MUSTs into this tool so my contractor's AI is bound by them. They're complementary. **they-do-better** — the card says ChatPRD has over 100,000 PMs using it and pushes drafts to Slack, Linear, Notion. So integration with where I already work is much stronger. Also chat-based drafting — I'm a former PM, I can talk faster than I can click, and this tool makes me click through forms. **we-do-better** — the card explicitly says ChatPRD has no versioning, no connected objects, no enforcement — the PRD is just a document, it does nothing once it's written. This tool makes the PRD *binding*. That's the whole difference. A PRD that sits in Notion is wishful thinking; a requirement locked in this tool is a guardrail.

**Q24 (rank 4)**: 1st **Notion** — it's what I already use, my whole team knows it, it's flexible, Business tier at $15 is proven. 2nd **this tool** — solves the actual pain (visibility into my contractor's AI work) if I ignore the engineer jargon. 3rd **ChatPRD** — great for drafting specs but doesn't help me *manage* the project day to day. 4th **Tana** — most innovative on paper but requires too much configuration for a solo founder with zero spare time. Why: I ranked by "can I use this on Monday morning without a tutorial?" and only Notion passes that test cleanly. This tool comes second because the shared-link page alone would get me to adopt it.

**Q25 (forced pick)**: If forced to ONE for twelve months — I'd pick **Notion**. It's the floor I won't fall below. My residual concern: Notion gives me zero protection from my contractor's AI going off-script. That's the exact pain the desk research captured — "no visibility into what was being worked on, no clear timelines." Notion lets me document what should happen; it does nothing when my contractor's Claude Code decides to refactor something I didn't ask for. If I could pick 1.5 tools I'd pick Notion plus this tool. But forced to one — safety and familiarity win.

## Observed UX issues encountered during task (if any)

- "8 of 7 max" badge on v0 Foundation Fix is mathematically confusing for non-technical users — reads as an error.
- Red "Delete requirement" button has no visible confirmation modal; scary for stakeholders.
- Color-coded dots (red, green, grey, purple, yellow) have no visible legend in list or graph view; legend on alt graph views exists but not on current.
- Status values "Draft," "Active," "In Review," "Accepted," "Rejected" and priority values "Must / Should / Could / Won't" are never defined inline; persona had to guess meaning.
- Milestone names ("v0 Foundation Fix," "v1 CRUD Completion") read as developer-internal jargon, not stakeholder-facing phases.
- Orphan requirement dots at bottom of graph view have no explanation — reads as visual noise.
- No assignee / owner field visible anywhere in stimulus; critical gap for solo-founder-with-contractor use case.
- Kebab menu "Unlock milestone" is one click with no confirmation; high-consequence action.
