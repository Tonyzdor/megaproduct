# Persona P02 — Jordan (freelance full-stack AI-first, Poland)

**Randomization seed**: 2
**Screens order**: Landing → graph → list
**Alt projectdetail order**: B, C, A
**Alt graphview order**: B, A
**Competitor cards attached**: Obsidian+MCP, Plane, OpenSpec (order as listed)

## Part 1 — 5-second impression

**Q1 (Landing)**: OK, "Lock the scope. Your AI honors it." — that's literally the sentence I say to myself every Friday. The sub-copy mentions Claude Code + Cursor hooks and blocking out-of-scope AI changes before commits. That is exactly my pain — Cursor keeps touching files my client did not pay for. So I want to click. What makes me hesitate: only "Sign in with GitHub", no pricing, no demo, no "how it works". For freelance budget I need to see price before I give OAuth. Also, will my clients accept a GitHub-login product? They are on Google Docs. But yes, strong hook, I would click.

**Q2 (Graph)**: I jumped to Graph tab first because the landing promised scope control, and I want to see scope. Three milestone columns up top — "v0 Foundation Fix 8 of 7 max", "v1 CRUD Completion 5 of 10 max", "v2 Discovery & Depth 5 of 10 max" — the padlock on each milestone, I like that, this is the "lock". Green and purple dots scattered, some edges between them. Honestly, it looks a bit random — labels overlap at the bottom, "Project-level lock" and "Milestone create/edit/delete UI" text is glued together. For a solo freelancer this is pretty, but I am not sure what it is telling me in 5 seconds. The "8 of 7 max" also confuses me — how can it be 8 of 7?

**Q3 (List)**: OK, much better for me. Left sidebar — 21 requirements grouped by milestone (V0 FOUNDATION FIX, V1 CRUD COMPLETION, V2 DISCOVERY & DEPTH), little padlocks on V0 items, coloured dots for status, input at the bottom "Type title, press Enter". That quick-add at the bottom is nice — feels like Linear. The right panel just says "No requirement selected". This view I can actually paste in front of a client instead of a Google Doc. Not overwhelming, not boring. I would like priority and status chips visible in the row — right now I just see a dot, I do not know if it is Must or Should.

## Part 2 — Task walkthrough

**Q4 (Create)**: Easy path: bottom input on the list view, "Type title, press Enter" — I type "User should be able to archive completed projects" and hit Enter. Then I need to set priority MUST and milestone "v2". I click the new row and the right panel opens — requirement_detail — I see DESCRIPTION, PRIORITY dropdown (default "Must"), MILESTONE dropdown (default "v0 Foundation Fix"). I switch milestone to "v2 Discovery & Depth". Priority already Must, good. What confused me: after pressing Enter the new req probably lands in default milestone, so I must remember to move it. Also, "archive projects" is not a requirement about a project, it is a product feature — would be nice if quick-add asked me milestone inline. Status is "Draft" in top-right dropdown, which is fine.

**Q5 (Find blocked)**: For "blocked by a locked item" — honestly neither view does it well. On the graph I see padlock icons on nodes in the first swimlane column and edges going out of them, but I cannot filter "show only things blocked by locked". On the list, the sidebar shows padlocks next to V0 items but there is no "blocked" filter or badge. I would use the list because I can at least scroll and read titles, but I would expect a filter chip like "blocked" or at least a column showing incoming dependencies. The requirement detail page shows "DEPENDS ON" with "Incoming: Individual requirement lock endpoint" — so the data is there, just not queryable from the outside. Missing feature for me.

**Q6 (Share)**: OK this is the killer screen for my workflow. "SHARED PROJECT / megaProduct MVP / Shared by Demo User", green progress bar "7 of 8 accepted — 88%", and a clean list of MUST items all with green "Accepted" chip and "2 links" / "3 links" counter, with the rejected one clearly red "Won't / Rejected". This is exactly what I would send my Upwork client instead of a Google Doc with 40 comments. But — problems: I do not see a share URL, no "expires in 7 days", no password option, no "who can see this". For a client paying me $3k I want to know the link is private. Also no way to show SHOULD/COULD, only MUST is visible, which is fine for stakeholder review actually.

## Part 3 — Deep open

**Q7**: The "lock" concept itself. The landing says "lock the scope, AI honors it" — how? Is there a Claude Code hook file that gets generated? Where do I see the rules? The kebab menu on milestones has only "Unlock milestone" — one button. But what does locked actually do in my repo? Does it block Cursor from writing code outside a requirement? Does it just block edits inside this app? Also "8 of 7 max" on v0 — is that a bug, am I already over budget, does it prevent adding more? And the status enum — "Draft, Active, In Review, Accepted, Rejected" — I see them on the kanban alternative, but the main list just shows coloured dots, no legend.

**Q8**: Three things I expect and do not see. First — export to PDF or Google Doc. My clients live in Google Docs, when the job is done they want a PDF saying "scope signed off", I need that button. Second — comment threads on requirements. Client sees the share link, wants to say "change MUST to SHOULD on item 3" — I need inline comments, otherwise we are back on email. Third — time tracking or "hours estimated" field. I quote per feature, so "Archive projects: 4h" should live on the requirement. Right now requirement detail has description, priority, milestone, tags, dependencies — no effort field, no comments, no attachments.

**Q9**: Two places. One — "Delete requirement" is a big red button at the bottom of the requirement detail panel. No confirmation dialog visible in stimulus, and if I delete something my client already approved that is awkward. I would expect a confirm. Two — the kebab menu on milestones says "Unlock milestone" — if I unlock v0 by accident, do all the individual locks drop? The locked-notice on the requirement says "Locked via milestone. Unlock the milestone first to unlock this requirement." — cascade behaviour, so unlocking one milestone unlocks 8 requirements. That is scary. I want "are you sure, this will unlock 8 items" dialog.

**Q10**: Positive surprise: the shared project page is genuinely clean, I could send it to a non-technical client and they would understand. "7 of 8 accepted 88%" with green bar is the kind of thing I want screenshotted in my invoice. Also the dogfood story in projects list ("megaProduct MVP — Dogfood, this product tracking itself as requirements") is a credibility signal, I like founders who eat their own food. Negative surprise: the graph view labels overlap badly at the bottom — "Project-level lock (rejected context)" and the row below run into each other. For a product whose whole hook is visual scope-lock, the graph needs more polish.

**Q11**: Compared to Google Docs which my clients send me — objectively better: single source of truth per requirement with status, milestones with a cap ("7 max"), dependencies shown as edges, share link with progress bar for stakeholders. Google Docs has no status, no locking, no structured priority. Worse than Google Docs: no realtime cursor presence, no comments-in-context, no easy "paste a screenshot here" attachment. Also clients can edit a Google Doc I sent — here they get read-only shared page, which is actually what I want for scope-lock. Compared to how I personally track — a mix of Notion and README.md in the repo — this is more structured but less flexible (no rich text, no code blocks visible).

**Q12**: "ScopeLock" or "ScopeGuard". The landing hook "Lock the scope, your AI honors it" is the whole identity. I would not call it "requirement graph" — too generic, sounds like Jama. As a freelancer I am buying the lock, not the graph. Also maybe "BriefKeeper" — because the client sends a brief, and this tool keeps the brief honest against the AI drift. "megaProduct" as a name is a placeholder, fine for internal, would not fly on ProductHunt.

**Q13**: I would recommend to my freelancer Slack group — people running solo on Upwork/Fiverr with 3–5 clients, using Cursor, tired of their AI adding auth systems nobody paid for. Also small agencies in Poland/Baltics where the dev quotes fixed-price and the PM keeps adding features mid-sprint. I would NOT recommend to: enterprise folks (they will ask about SSO, SOC2, we do not see any of that); also not to juniors who do not yet know what a requirement even is — they need the structure but the product assumes you already write briefs. Also not to my designer friends, nothing here for Figma crowd.

**Q14**: In 6 months I want: one — Claude Code / Cursor hook actually working, so when the AI tries to touch a file outside the current requirement, it gets blocked with a message "this is out of scope, open a new requirement first". Two — export to PDF with client signature field, basically a scope sign-off doc. Three — comments on shared link so my client can say "approve" without emailing me. Four — free tier for solo with 1 project, pricing tier for 3–5 projects at around $8/mo. Five — MCP server so Claude Code can read my requirements directly without copy-paste.

**Q15**: Honestly, $7 per month. Maybe $10 if the Claude Code hook really blocks out-of-scope edits and saves me one "sorry, that is out of scope" client conversation per month. I earn $40–70/hour on Upwork so saving one hour of scope-creep argument per month is the break-even. Above $15 I start comparing to Notion ($10) plus Linear free plus Google Docs, which together cost me nothing extra. Below $5 I would worry about sustainability — these things die and take my data with them.

## Part 4 — Structured

**Q16 (Sean Ellis)**: [b] Somewhat disappointed — I would miss the scope-lock shared link, but I could fake it with a signed Google Doc and a README.md, so not fully dependent yet.

**Q17 (NPS 0–10)**: 7 — strong hook for my exact pain, but I need to see hooks actually work and a freelancer-priced tier before I evangelise it to my Upwork peers.

**Q18 (view preference)**: [c] Both equally — list for daily work and client-share, graph when I am explaining dependencies to a confused client on a call.

**Q19 (friction)**: [b] Graph is visually noisy / unclear — bottom row labels overlap, "8 of 7 max" confuses, no legend for colours visible by default.

**Q20 (alts preference)**: ProjectDetail: **B (kanban)** — status columns Draft/Active/In Review/Accepted/Rejected map to how I walk a client through a project, way more intuitive than dots on a list. GraphView: **A (hierarchical)** — clean milestone rows with colour-coded edge legend, much less noise than current force-directed.

## Part 5 — Competitors

**Q21 (Obsidian+MCP)**:
- **different**: Card says Obsidian "has no built-in concept of a 'requirement', 'status', or 'acceptance criterion'; all structure is added by the user through conventions and plugins". Our tool ships that structure — milestones with caps, status enum, locks, shared-link page — out of the box. Obsidian is a blank canvas; this is a scoped form.
- **use-instead-or-alongside**: Alongside. I already use Obsidian for my own notes and client meeting minutes. I would not replace that. I would use this tool specifically for the client-facing scope artifact, and link back to Obsidian notes in the description field.
- **they-do-better**: Local-first Markdown files on disk — my data is never hostage. Bidirectional wiki-links are better than our tag system. And the Claude MCP plugins let Claude Code read the vault directly — I do not see MCP support in our stimulus at all, that is a gap.
- **we-do-better**: Sharable read-only link for non-technical clients ("SHARED PROJECT / 7 of 8 accepted 88%"). Obsidian Publish costs extra and is not scope-aware. Also our locking concept and the "v0 Foundation Fix 8 of 7 max" budget cap — Obsidian will never give me that structure without me plugging together five plugins.

**Q22 (Plane)**:
- **different**: Plane is a full Jira/Linear-style PM tool — issues, cycles, modules, roadmaps, and they run AI agents that auto-assign and summarise threads. Our tool is narrower: requirements + milestones + scope-lock, nothing about sprints, cycles, or issue triage. Plane targets teams; we are solo-freelancer-shaped.
- **use-instead-or-alongside**: Neither — Plane is overkill for me. I am one person with 3–5 clients, I do not need cycles and modules. If a client forced Plane on me I would still want our tool on top for the client-facing scope artifact.
- **they-do-better**: Self-hosting and AGPL-3.0 open source. Card says it can run air-gapped — a big deal for some of my EU finance clients who do not want data in US clouds. Also the 47,600 GitHub stars and hosted Cloud parity signals it is not going to die next year. Community edition means free forever if I host myself. And Plane AI agent assignment actually touches workflow.
- **we-do-better**: Scope-lock focus. Plane does not block your Cursor from touching out-of-scope files, nobody does. Also Plane at $6/user/mo scales with team size, painful for my 1-person use. Our shared read-only link for a non-technical client is cleaner than a Plane issue tracker they would find overwhelming.

**Q23 (OpenSpec)**:
- **different**: OpenSpec is a CLI tool, spec files live as Markdown in the repo with ADDED/MODIFIED/REMOVED deltas, and it integrates with coding agents through AGENTS.md / CLAUDE.md auto-detection. Our tool is a web app with a graph and a shared link. OpenSpec has no UI, no client-facing page, runs in the terminal and Git.
- **use-instead-or-alongside**: Alongside, strongly. If our tool can export the requirements into an `openspec/` folder structure or sync with it, that is the dream stack — OpenSpec feeds Claude Code in my repo, our tool gives me the client-facing scope view.
- **they-do-better**: Spec lives in the repo as Markdown, versioned in Git, no vendor lock. Delta tracking (ADDED / MODIFIED / REMOVED) is more honest than our "Draft → Active → Accepted" because it tells the AI agent exactly what changed. Agent integration via AGENTS.md / CLAUDE.md is already a standard — card says v1.2.0 supports Pi and Kiro. YC W26 + 27k stars means it has momentum. And it is MIT-licensed free.
- **we-do-better**: Non-technical client share. My Upwork client will never install a CLI and type `openspec diff`. Our "7 of 8 accepted 88%" green bar is readable in 3 seconds. Also visual dependency graph — OpenSpec card says "command-line output, not an interactive UI". And milestone locking as a single concept.

**Q24 (rank 4)**:
1. **OpenSpec** — free, Git-native, feeds my Claude Code directly, matches how I already work in the repo. Only loses on client-facing view.
2. **Our tool** — unique shared link for clients, scope-lock hook story is exactly my pain. Lose points for pricing unknown and hooks unproven.
3. **Obsidian+MCP** — I already pay zero and already use it, but it has no requirement structure without effort.
4. **Plane** — too big, too team-shaped, priced per user, overkill for solo freelance. Would only use if a client mandated it.

The ranking is basically: what fits my solo-freelance repo-centric life first, client-artifact tool second, note-taking third, team PM last.

**Q25 (forced pick)**: **OpenSpec**, for 12 months. Reasons: free, MIT, lives in my Git repo, feeds Claude Code and Cursor through AGENTS.md without me duct-taping anything, YC-backed so not going to disappear, 27k stars says community momentum. Residual concern: no client-facing artifact. My Upwork client is not going to `git clone` and read Markdown deltas. I would have to build a GitHub Action that renders `openspec/` into a public HTML page for clients, which is work I do not want to do. If our product shipped as an OpenSpec viewer + client share layer, I would pay $10/mo tomorrow.

## Observed UX issues encountered during task

- Graph view bottom row: labels "Project-level lock (rejected context)", "Milestone create/edit/delete UI", "Acceptance criteria as first-class entity" overlap and are unreadable.
- "8 of 7 max" on v0 Foundation Fix milestone is confusing — is the cap a soft limit, a bug, a warning? No visible indicator.
- Status is shown only as a coloured dot in the list — no legend, no chip saying "Must / Draft / Accepted" in-row. I had to open requirement detail to see priority.
- Kebab menu on milestone only has "Unlock milestone" — cascade behaviour (unlocks 8 requirements at once) is not warned about.
- Delete requirement button is red and bottom-placed with no visible confirmation step.
- Shared project page: no visible share-URL controls, no expiry, no "who can see this" — as a freelancer I want to know the link is private before sending to client.
- Landing page: no pricing, no "how hooks work" explainer, OAuth-only entry is a barrier for cost-conscious freelance evaluators.
- Quick-add at bottom of list does not let me pick milestone/priority inline; new item defaults to v0, I have to re-open and move it.
- Requirement detail has no effort/estimate field, no comments, no attachments — core fields for freelance scope+invoice workflow.
- Status enum not surfaced anywhere as a legend; kanban alt is the only place I can infer the full enum.
