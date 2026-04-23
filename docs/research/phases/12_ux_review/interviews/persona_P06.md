# Persona P06 — Maya (indie SaaS team lead, Germany)

**Randomization seed**: 0
**Screens order**: Landing → list → graph
**Alt projectdetail order**: A, B, C
**Alt graphview order**: A, B
**Competitor cards attached**: Pathmode, Linear, Tana (order: Pathmode, Linear, Tana)

## Part 1 — 5-second impression

**Q1 (Landing)**: "Lock the scope. Your AI honors it" — okay, the promise is clear, and the subtitle about hooks for Claude Code and Cursor tells me this is a guardrail for AI-assisted coding. For my team of four, all vibe-coding, scope drift is literally my daily pain, so the hook concept is interesting. But the landing is very minimal — one button, "Sign in with GitHub", nothing about teams, nothing about pricing, no social proof. For a $50K MRR SaaS lead, I need to know if this is a solo toy or something I can roll out across four people. I click further out of curiosity, not conviction.

**Q2 (ProjectDetail list)**: Immediate reaction — clean, Linear-ish, I recognize the pattern. The left rail with "v0 Foundation Fix 8 of 7 max", "v1 CRUD Completion 5 of 10 max", the colored status dots, padlock icons — all of that reads fast. I like the milestone caps with the lock pre-gate idea, that is a real mechanism against scope drift. But I see no assignee avatars, no "Assigned to" column, no owner anywhere. For a team of four I cannot tell who owns "Edge CRUD from graph and form". That is a blocker for team use.

**Q3 (Graph)**: First reaction — it looks like an Obsidian canvas, floating nodes with labels. Visually it is pleasant, and the colored nodes tell me status at a glance. But I am squinting. The text overlaps at the bottom row ("Requirement delete", "Tag editor on requirement detail"), the orphan nodes at the top are disconnected from anything, and I cannot see milestone grouping at all. For a solo dev thinking through dependencies, maybe useful. For my team standup? Gimmicky unless I can filter by person and see "what is Sven blocked on". Right now — confusing more than useful.

## Part 2 — Task walkthrough

**Q4 (Create)**: I see the input at the bottom, "Type title, press Enter" — okay, I type "User should be able to archive completed projects" and press Enter. That creates a Draft, fine. Then I assume I click the new row to open the detail pane. I see Priority dropdown set to "Must" — I change to MUST, good. Milestone dropdown — I pick "v2 Discovery & Depth". Tags field, Dependencies section with DEPENDS ON relations — all reasonable. What confuses me: I do not see an Assignee field anywhere. Who on my team owns this? I cannot say. Also no acceptance criteria field visible, only free-text description. For four devs this is half the form.

**Q5 (Find blocked)**: Honest answer — neither view solves this cleanly. In the list, I see padlock icons next to each locked requirement under v0, and the info banner says "Locked via milestone. Unlock the milestone first". But there is no filter like "show only items blocked by a locked item". In the graph, I would need to trace edges from a locked node outward, which the current layout does not make easy — the edges are there but no highlight-on-click, no "show dependents of this locked node" toggle visible. I would use the list, open each DEPENDS ON chain manually. For a team, this is too much manual work. Missing: a blocked filter.

**Q6 (Share)**: The shared view is clean — "7 of 8 accepted, 88%" progress bar is honestly satisfying for a stakeholder. MUST tags in red, Accepted in green, Rejected on the "Project-level lock" item with "Won't" — that tells a non-technical reviewer the story fast. "Powered by megaProduct" footer is fine. What it does NOT solve: my stakeholder cannot comment, cannot ask "why is this Won't?", cannot approve or request changes. It is a read-only report, not a review loop. For a Monday MUST review, we would still end up in Slack discussing. So it solves "send a snapshot" but creates a new problem — no async feedback channel.

## Part 3 — Deep open

**Q7**: Unclear — is this single-player or multi-player? I see "DU" avatar top-right, that is my initials. But is there a team workspace? Can I invite the other three devs? The landing says "Sign in with GitHub" singular, not "invite your team". The project page shows projects I own. Nothing about shared workspace, roles, permissions. Also unclear: the relationship between the "lock" feature on the landing (hooks for Claude Code) and the padlock icons in-app. Are these the same lock? The landing promises AI honoring scope via hooks, but in the UI I see milestone locks — how these two connect is not shown anywhere.

**Q8**: Missing, from my workflow: assignee field, activity feed, comments on requirements, @mentions, notifications, a team dashboard showing "who is working on what this week". Also missing — integration with Linear (we currently use Linear for tickets), or at least a way to push accepted requirements into Linear issues. And a real-time presence indicator, like "Sven is editing this requirement now". Without these, megaProduct sits next to Linear instead of replacing it, which means we pay for two tools and maintain two sources of truth. Exactly the problem I am trying to solve.

**Q9**: Afraid of — the padlock unlock. The kebab menu on v0 Foundation Fix shows "Unlock milestone" as the only option, no confirmation dialog shown, no "this will unlock 7 downstream items" warning. If I click that accidentally, do I blow up my scope contract? Also afraid of Delete requirement — the big red button at the bottom of the detail pane. No undo is mentioned. For a team tool where four people can touch things, destructive actions without confirmation scare me. Rails conventions would demand a confirm step minimum.

**Q10**: Positively — the "8 of 7 max" indicator on v0 is clever, it shows we already overshot the limit, which is exactly the kind of scope-contract honesty I want. The shared project progress bar with "7 of 8 accepted 88%" is a delightful micro-summary. Negatively surprised — the graph view text overlap at the bottom, unreadable cluster of node labels. Also negatively — the dogfood meta-note "Dogfood — this product tracking itself as requirements" on the projects page is cute but reads as unfinished, not confidence-inspiring for a paying team lead evaluating.

**Q11**: Better than Linear + specs-in-repo: the milestone cap with pre-gate is genuinely novel, Linear does not enforce "you cannot exceed 7 items in this cycle until you unlock". The dependency graph is also better than tracing Linear blocked-by links one at a time. Worse: no assignees, no comments, no time tracking, no Slack integration, no mobile view I can see. Linear at $14/user gives me agent integration, triage, cycles, and a keyboard-driven UI that my team already has muscle memory for. Specs in repo gives me git history and PR review. This tool gives me scope enforcement but loses collaboration and audit trail.

**Q12**: "ScopeLock" or "IntentGate". The landing literally says "Lock the scope, your AI honors it" — the product identity is the scope contract, not the graph or the list. For my team, the name should signal "this is the tool that keeps you from drifting", because that is the job we hire it for. "megaProduct" sounds like a placeholder, not a brand.

**Q13**: Recommend to — other indie SaaS team leads in the German and EU indie Hackers community, people running 3–6 person teams all vibe-coding where scope drift is the actual pain. Also to agency leads who manage multiple small AI-built projects. NOT recommend to — solo hobbyists (overkill, Obsidian canvas is enough), large enterprise teams (no permissions, no SSO, no audit), or PMs who need comments and stakeholder loops (tool does not support that workflow). Essentially: sweet spot is 2–8 person AI-first teams.

**Q14**: In 6 months I want — assignee field, @mentions, comments, activity feed, Linear bidirectional sync, Slack integration for lock/unlock events, a team dashboard with per-person workload, and the AI hooks actually wired end-to-end (generate the hook config from milestone caps, drop it in my repo, done). Also team billing with a seat-based price, SSO for when we grow, and a mobile-readable shared view. Basically, turn it from single-player scope tool into team source-of-truth.

**Q15**: For myself alone, maybe $15/mo — it is a nice utility. But for my team-tier, which is what I would actually buy, I target $50–200/mo total. If megaProduct positions at Linear-parity pricing, $10/user/mo for four people = $40/mo, I would pay that if assignees and comments are there. If they remain missing, I would pay $20/mo for a "scope guard that sits alongside Linear" but no more, because it is then a complement not a replacement. So the number depends entirely on whether it becomes team source-of-truth or stays scope-utility.

## Part 4 — Structured

**Q16 (Sean Ellis)**: [b] Somewhat disappointed — the milestone lock and pre-gate concept is uniquely valuable for AI-drift across four vibe-coders, but without assignees, comments, and Linear sync I would not fully depend on it day-to-day.

**Q17 (NPS 0–10)**: 6 — promising scope-contract idea, clean UI, but for a team of four the missing collaboration primitives (owner, comments, activity) keep me from recommending to other team leads. A solo would get 8, a team lead gets 6.

**Q18 (view preference)**: [a] List only — list gives me status, priority, milestone, lock state in one scan; graph is nice but not load-bearing for team operations right now.

**Q19 (friction)**: [f] Other — no assignees/owners, no comments, no team collaboration primitives; every other friction is secondary to "I cannot tell who does what".

**Q20 (alts preference)**: ProjectDetail: **A (dense table)** — assignee column, status, priority, milestone, all at once, Linear-grade density is exactly what my team reads fast; kanban B is too much vertical space, graph-primary C is too exotic for daily use. GraphView: **A (hierarchical)** — milestone lanes with project-at-top, requirements-in-middle, dependents-at-bottom maps directly to how I explain scope to the team; swimlane B is close second for timeline thinking, but hierarchical wins for dependency clarity.

## Part 5 — Competitors

**Q21 (Pathmode)**: (a) Different: Pathmode pushes IntentSpec YAML/Markdown as an open standard with a GitHub Action validator and a team "Constitution" for constraints — that is a spec-as-code approach that integrates downstream into Linear, Jira, and AI agents. megaProduct is a hosted UI with milestone locks and a graph, not a spec-file standard with CI validation. (b) Alongside, not instead — if Pathmode generates IntentSpecs that feed my Linear and Claude Code, it lives in my CI pipeline; megaProduct lives in my browser. Different layers. (c) Pathmode should also do: the public GitHub Action validator is smart, megaProduct should ship a validator that checks my repo's specs against my milestone scope. Also the "Constitution" for team-wide constraints is exactly what I want for my four devs. (d) megaProduct does better: the visual milestone-cap enforcement with "8 of 7 max" and the pre-gate lock are more immediate than a YAML file. Pathmode paid tiers are not published, megaProduct needs clear team pricing but at least shows the UX.

**Q22 (Linear)**: (a) Different: Linear is the issue tracker my team already lives in — keyboard-driven, cycles, projects, roadmaps, and now Linear Agent in beta at $16/user Business tier with 25% of new issues created by agents. megaProduct is requirements-and-dependencies centric, no cycles, no triage, no keyboard workflow shown. Linear's graph is implicit per-item; megaProduct makes the graph primary. (b) Alongside — I cannot replace Linear with this today, we would keep Linear for day-to-day tickets and use megaProduct for the scope contract above Linear. (c) Linear does better: team workflow primitives (assignee, cycles, triage, keyboard shortcuts, Slack integration), pricing transparency ($8/$14/$16 per user), and the Agent integration at 75% of enterprise workspaces shows real adoption. megaProduct needs these to be team-viable. (d) megaProduct does better: the explicit milestone cap and lock-until-pre-gate mechanic. Linear cycles are soft boundaries, megaProduct locks are hard. For AI-drift across four vibe-coders, hard locks beat soft cycles.

**Q23 (Tana)**: (a) Different: Tana is a knowledge graph workspace with user-defined supertags — I would have to configure my own "Requirement" and "Acceptance Criterion" supertags, no built-in requirements template. Plus real-time canvas, meeting capture, MCP for Claude/Codex/Linear. megaProduct ships opinionated requirements primitives out of the box — status enum, milestones, dependencies, locks. (b) Alongside for now — Tana waitlist is 160,000 deep and $25M funded per the card, so availability is a question; also my team is not a note-taking team, we are a spec-and-ship team. (c) Tana does better: real-time collaborative canvas and native MCP for Claude Code and Linear — that is exactly the agent-workspace my team needs. megaProduct has the scope primitive but not the agent integration depth yet. Pricing at $10 Plus and $18/user Team is also reasonable reference. (d) megaProduct does better: opinionated requirements schema, I do not configure supertags to start. For a team lead with $50K MRR and no time to build a taxonomy, out-of-the-box beats build-your-own every time.

**Q24 (rank 4)**: 1st **Linear** — already in my team's muscle memory, Agent beta addresses AI workflow, team-ready today. 2nd **megaProduct** — unique scope-lock primitive solves my actual pain, but missing team features hold it back. 3rd **Pathmode** — IntentSpec as a CI layer is compelling if I wanted to go spec-as-code, but team is not there yet. 4th **Tana** — too generic for requirements, I do not want to build my own supertags when Linear and megaProduct give me the schema free. Ranking is mostly driven by team-readiness and time-to-value for a 4-person indie shop.

**Q25 (forced pick)**: **Linear** — at $14/user Plus or $16 Business for Agent, four seats = $56–64/mo, within my $50–200 team WTP, and my team already knows the keyboard flow, cycles, triage. Biggest residual concern: scope drift. Linear does not hard-lock cycles, so my four devs still expand scope inside a sprint, and the AI assistants still drift because there is no milestone gate. That is the exact pain megaProduct solves and Linear does not — if Linear adds hard scope locks or megaProduct adds team collaboration first, my pick flips. Right now Linear wins on team-readiness, megaProduct wins on the novel primitive but loses on team features.

## Observed UX issues encountered during task (if any)

- No assignee/owner field visible anywhere — blocker for team use across four devs.
- No comments, @mentions, or activity feed — cannot do async review with team or stakeholders.
- Graph view label overlap at the bottom row ("Requirement delete", "Tag editor" etc.) — unreadable cluster.
- Graph view has no "highlight dependents of locked node" interaction — cannot trace blocks visually.
- Delete requirement button has no confirmation dialog shown — destructive action risk for multi-user workspace.
- Kebab menu "Unlock milestone" has no warning about cascading unlock of downstream items.
- Shared project is read-only with no comment or request-changes channel — stakeholder review becomes Slack thread.
- No visible link between landing-page "hooks for Claude Code + Cursor" promise and in-app milestone lock feature.
- No team workspace, invite flow, roles, or SSO visible — unclear if product supports teams at all.
- No Linear/Jira/Slack integration visible — forces dual source-of-truth.
