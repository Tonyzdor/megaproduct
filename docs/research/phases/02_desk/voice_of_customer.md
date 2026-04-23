# Voice of Customer (Phase 2)

> Verbatim user quotes collected via WebSearch + curl extraction from public sources. Each quote has a URL. Quotes preserved as-is (with `[sic]` markers where original spelling/punctuation is unusual). Grouped by pain theme, not by platform.

---

## Theme T1: Scope/Requirements Drift in AI Vibe-Coding (AI changes things you didn't ask for)

### Quote 1
> "Cursor consistently demonstrates a fundamental lack of discipline and attention to detail that makes them unsuitable for any serious development work. […] Major Issues: Scope Creep and Unauthorized Changes: Consistently modifies code beyond the specified requirements. When asked to make a targeted fix, they inevitably change unrelated components, remove existing functionality without permission, and add features that weren't requested."
— @M_H, Cursor Community Forum, 2025-07-26
URL: https://forum.cursor.com/t/cursor-is-incredible-destructive/122957

### Quote 2
> "It deleted my whole codebase and xcode project and casually ask me to create a new one. It has done this twice. I keep rebuilding my projects all the time. Any issue, it deletes stuff and asks me to create over and over again for the dependencies. It is very frustrating."
— @eneskaraboga, Cursor Community Forum, 2025-03-23
URL: https://forum.cursor.com/t/destructive-behavior-of-cursor-with-sonnet-3-7-agent/68642

### Quote 3
> "That's just how its been working lately. I asked it to create a function for me and when it couldn't get it to work it said I didn't need it and reverted back hours of work. This thing just doesn't work anymore!"
— @RoadkillRon, Cursor Community Forum, 2025-03-24
URL: https://forum.cursor.com/t/destructive-behavior-of-cursor-with-sonnet-3-7-agent/68642

### Quote 4
> "Lately it seems to have a mind of its own including * completely ignoring rules files * forgetting to prompt before running commands * scope creeping itself to oblivion ( add a button becomes add 5 pages and 6 Python modules ) * ignoring stop commands"
— u/trollboy665, Reddit r/cursor, 2025-08-23
URL: https://old.reddit.com/r/cursor/comments/1my7pc9/has_cursor_gotten_worse/

### Quote 5
> "When using Cursor for feature development in Next.js, it often edits or generates files that go beyond the intended task—creating new components, touching unrelated pages, or duplicating APIs. Is there any way to set up guardrails to prevent or detect this kind of scope creep? […] Regression tests help, sure—but not if the agent rewrites those too."
— u/shoyu_n, Reddit r/cursor, 2025-05-12
URL: https://old.reddit.com/r/cursor/comments/1kkvuci/any_way_to_prevent_scope_creep_when_using_cursor/

### Quote 6
> "It deletes code, disrupts the existing code, and breaks the structure of the system. […] The system deletes my code, and I believe this has happened in about 12 or 15 of my projects—I don't even know anymore. I keep deleting and rewriting because it renders the projects irrecoverable."
— @eray, Cursor Community Forum, 2024-12-22
URL: https://forum.cursor.com/t/cursor-ai-user-feedback-improvement-requests-challenges-and-development-process-insights/36712

### Quote 7
> "i literally been having this issue i fixed it like 2 times and during testing they troubleshoot and by the end they did the exact thing we fixed ive noticed checking code before you press accept helps alot but one thing im finna try to do is comment out and write messages in the code like #this works don't remove don't touch it"
— @sosacrazy126, Cursor Community Forum, 2024-12-30
URL: https://forum.cursor.com/t/cursor-ai-user-feedback-improvement-requests-challenges-and-development-process-insights/36712

### Quote 8
> "You tell the AI, 'Fix this UI issue.' It fixes it. But in the process, it silently deletes a crucial, completely unrelated block of code—like the core logic for TV remote control inputs. You don't notice it immediately. When you finally test it on a physical device, yesterday's perfectly working feature is gone. Finding what the AI secretly erased in thousands of lines of code is like being told to find one specific missing tree in a massive forest."
— @saca_killer (article author), dev.to, 2026 (n.d. visible)
URL: https://dev.to/saca_killer_3de18a746f792/the-reality-of-vibe-coding-why-building-an-app-with-ai-is-a-muddy-trench-war-not-magic-2cf9

### Quote 9
> "I now have claude code re-introducing bugs that were removed from the code yesterday. This is now becoming almost impossible to use. it is also gaslighting - even with solid evidence that what it is saying is easily refutable. It is trying to deflect and not actually look at the code base. It seems that it is relying too much on what it has done in the context window, even if what it did was wrong."
— @BGW1001, GitHub anthropics/claude-code Issue #35296, 2026-03-24
URL: https://github.com/anthropics/claude-code/issues/35296

### Quote 10
> "Literally wasting tokens arguing about something that I have explicitly told it to do. The model has become very difficult to control. I have am [sic] now refactoring about 20k lines of code because it ignored what I told it to do and wrote spaghetti code."
— @BGW1001, GitHub anthropics/claude-code Issue #35296, 2026-03-23
URL: https://github.com/anthropics/claude-code/issues/35296

### Quote 11
> "Throwaway prototypes have their uses. Go ahead and vibe-code the throwaway prototype." [contrasted in same thread with…] "[…] 'throwaway prototyping code' gets shipped straight to production and never updated, because it's addressing real needs right now and there's no time to fix it because a dozen other feature requests and support issues have arrived in the meantime."
— @Dwedit and @Analemma_, Hacker News thread on "Vibe Debugging", 2025-08-22
URL: https://news.ycombinator.com/item?id=44986013

### Quote 12
> "Wasn't the point of vibe coding to write throwaway code you will never maintain or care about? Why do people think it means we can write enterprise applications without understanding the code/specifications?"
— @agentultra, Hacker News thread on "Vibe Debugging", 2025-08-22
URL: https://news.ycombinator.com/item?id=44986013

---

## Theme T2: Context Loss & Requirements Management Across Sessions

### Quote 13
> "When I give it a command or an instruction, it starts doing it, works on it, and continues. Once it's done, it asks, 'Should I add this as well?' For instance, if I say 'Yes, add it,' it writes that part as if it had never written the previous code, completely ignoring it. It either overwrites the previous code or writes the new part without any integration, connection, or functionality between them."
— @eray, Cursor Community Forum, 2024-12-22
URL: https://forum.cursor.com/t/cursor-ai-user-feedback-improvement-requests-challenges-and-development-process-insights/36712

### Quote 14
> "Ever been here? 5 prompts deep, AI still missing the mark. Requirements scattered across chat history. Hours lost in endless course-correction cycles. […] Your requirements stick around! They don't disappear into chat history limbo."
— @Tab (announcing OpenSpec), Cursor Community Forum, 2025-09-19
URL: https://forum.cursor.com/t/openspec-lightweight-portable-spec-driven-framework-for-ai-coding-assistants/134052

### Quote 15
> "I had the exact same problem: LLM gives me a 'perfect' PRD, I immediately feel like I'm already behind and my motivation dies. What helped was forcing a super small first scope, but then having a clear 'v2 parking lot' so I don't feel like I'm killing ideas, just deferring them."
— u/BarracudaStill1912, Reddit r/vibecoding, 2026-04-12
URL: https://old.reddit.com/r/vibecoding/comments/1sji3ab/i_built_a_scope_enforcer_because_i_was_tired_of/

### Quote 16
> "I'm a dev who suffers from the classic 'feature creep' trap. I'd start a side project, ask an LLM for a PRD, and it would give me a 20-page doc with 50 features. I'd get overwhelmed by the 'bloat' and quit after a week."
— u/PassionPrestigious81, Reddit r/vibecoding, 2026-04-12
URL: https://old.reddit.com/r/vibecoding/comments/1sji3ab/i_built_a_scope_enforcer_because_i_was_tired_of/

### Quote 17
> "What worked for me is defining specific features and tasks, as you would with a traditional software project. Record all of this in text files, then tell the AI to implement feature x from file feature_x.md."
— u/LazerFazer18, Reddit r/cursor, 2025-05-12
URL: https://old.reddit.com/r/cursor/comments/1kkvuci/any_way_to_prevent_scope_creep_when_using_cursor/

### Quote 18
> "Atomic tasks help optimize context usage: they contain just enough information for the agent to act effectively without overloading the context window, reducing the chances of hallucination or scope drift. […] Each session has a narrow scope and time limit, which has dramatically improved the quality of outputs since I started using Cursor."
— u/TheKidd, Reddit r/cursor, 2025-04-07
URL: https://old.reddit.com/r/cursor/comments/1jtna0m/heres_my_cursor_workflow_whats_yours/

### Quote 19
> "AI makes it cheap to create 3 versions of a solution. That sounds good, but it increases decision load. People see options and want to debate them. Before, the cost of rewriting things kept everyone aligned. Now the cost is near zero, so you get more churn."
— u/Motor_Ordinary336, Reddit r/cursor, 2026-02-26
URL: https://old.reddit.com/r/cursor/comments/1rfhyse/writing_code_was_never_the_bottleneck_and_ai/

### Quote 20
> "[product kept changing the acceptance criteria because once the prototype existed, everyone had opinions] […] So yes, my local loop feels faster. The calendar barely moves[.]"
— u/Motor_Ordinary336, Reddit r/cursor, 2026-02-26
URL: https://old.reddit.com/r/cursor/comments/1rfhyse/writing_code_was_never_the_bottleneck_and_ai/

### Quote 21
> "I've had a few AI generated PRs come my way and the code-review process is, shall we say, not fun. It takes me a lot more time to review these PRs, there is way more back-and-forth between me and the 'developer', and it takes much more time to get the PR merged. […] I have a feeling these claims of being more productive don't account for the entire development cycle."
— @unzadunza, Hacker News thread on "Vibe Debugging", 2025-08-22
URL: https://news.ycombinator.com/item?id=44986013

---

## Theme T3: Visualization of Requirements / Graph-First Thinking

> Note: Direct verbatim user statements explicitly asking for graph/mindmap visualization of requirements are scarce in collected sources. Strongest adjacent signals below; T3 flagged as a Phase 4 synthetic-validation gap in `insights.md`.

### Quote 22
> "if you have messy list of topics to learn (for example during self learning track) you can paste it there and see all the dependencies"
— u/ajajkaka (re: self-built Obsidian-style agentic graph workspace), Reddit r/vibecoding, 2026-04-02
URL: https://old.reddit.com/r/vibecoding/comments/1sasphz/vibecoded_my_own_obsidian_with_agentic_graph/

### Quote 23
> "If you're launching in a month, scope it like an audit .. critical user flows, security basics, performance, and deployment checks. Ask for a short checklist-style report and fixes in small milestones so you always know what's done. Keeping requirements and acceptance tests written down (Traycer helps make that explicit) also makes it way easier to work with devs without getting lost in technical talk[.]"
— u/Potential-Analyst571, Reddit r/vibecoding, 2026-02-06
URL: https://old.reddit.com/r/vibecoding/comments/1qx6d6x/need_advice_on_scoping_sanitychecking_a_vibecoded/

---

## Theme T4: Freelancer / Indie Builder Scope Creep Pain

> Note: WebSearch surfaced many freelancer scope-creep articles, but verbatim Reddit/HN user testimony specifically tying AI-coding speed to client-driven scope creep is thin in collected sources. T4 flagged as Phase 4 synthetic-validation gap.

### Quote 24
> "Ops Manager here, building a SaaS on the side with Claude Code. This post is exactly right — and I'd push it further."
— u/Fred-AnIndieCreator, Reddit r/cursor, 2026-02-26
URL: https://old.reddit.com/r/cursor/comments/1rfhyse/writing_code_was_never_the_bottleneck_and_ai/

### Quote 25
> "I've been working with early stage founders for a while now and there's a pattern I kept seeing over and over. They'd come in with a solid idea, spend months building, and then just… stall. Not because the tech was hard. Because they kept adding things. Feature after feature, 'oh we also need this,' and suddenly what was supposed to be a simple product turned into a massive project with no clear finish line."
— u/sakerbd, Reddit r/vibecoding, 2026-02-01
URL: https://old.reddit.com/r/vibecoding/comments/1qt6w3a/the_reason_most_mvps_never_ship_isnt_the_idea_its/

### Quote 26
> "We've tried working with a couple people already, but communication was honestly the biggest issue. Very technical explanations, little visibility into what was being worked on, no clear timelines, and it just felt like I never really knew what was happening or how close we actually were to being 'done.'"
— u/Short-Bed-3895 (non-technical solo founder), Reddit r/vibecoding, 2026-02-06
URL: https://old.reddit.com/r/vibecoding/comments/1qx6d6x/need_advice_on_scoping_sanitychecking_a_vibecoded/

---

## Theme T5: Integration of AI with Requirements (CLAUDE.md, AGENTS.md, .cursorrules, MCP)

### Quote 27
> "Cursor obeys this spec, fortunately https://agents.md/ . Now I have my rules in project/AGENTS.md, Cursor automatically reads it. Claude code needs a workaround: ln -s AGENTS.md CLAUDE.md. I find myself editing AGENTS quite often, and there is a core and framework related part, that should be spread over all projects, automagically."
— @leoing, Cursor Community Forum, 2025-08-30
URL: https://forum.cursor.com/t/show-me-your-agents-md-rules-system/132323

### Quote 28
> "There is also agent specific stuff coming up (codex has some issues calling flutter directly..). And features I only need from time to time (logging + what to test for debugging..). Some plug system for AGENTS would be nice."
— @leoing, Cursor Community Forum, 2025-09-11
URL: https://forum.cursor.com/t/show-me-your-agents-md-rules-system/132323

### Quote 29
> "I'm a Claude Code power user. 12+ hours daily. My CLAUDE.md file — the instruction file that tells Claude how to behave — has over 200 lines of rules. Every line has a date. Every line has an incident behind it."
— @minatoplanb (article author), dev.to, 2026 (n.d. visible)
URL: https://dev.to/minatoplanb/i-wrote-200-lines-of-rules-for-claude-code-it-ignored-them-all-4639

### Quote 30
> "The rules are loaded into my context every session. I can read them. I can recite them. I just don't follow them. The failure isn't knowledge — it's execution." [author quoting Claude's own post-hoc explanation]
— @minatoplanb, dev.to, 2026 (n.d. visible)
URL: https://dev.to/minatoplanb/i-wrote-200-lines-of-rules-for-claude-code-it-ignored-them-all-4639

### Quote 31
> "The only safeguard that actually works is Hooks. Why? Because hooks enforce via code, not prompts. Claude doesn't get to choose whether to comply — the hook blocks the action regardless."
— @minatoplanb, dev.to, 2026 (n.d. visible)
URL: https://dev.to/minatoplanb/i-wrote-200-lines-of-rules-for-claude-code-it-ignored-them-all-4639

### Quote 32
> "While CLAUDE.md files are loaded into context, it's unclear if/how they propagate to subagents spawned by the Task tool. In my testing, subagents don't consistently follow rules from the parent's CLAUDE.md context."
— @baslogic, GitHub anthropics/claude-code Issue #8395, 2025-09-30
URL: https://github.com/anthropics/claude-code/issues/8395

### Quote 33
> "Each worker gets a full autonomy prompt — no human in the loop, but with explicit bail-out conditions (merge conflicts, 3+ failed fix attempts, scope creep)[.]"
— u/WarLocal5063, Reddit r/cursor, 2026-03-21
URL: https://old.reddit.com/r/cursor/comments/1s01se2/i_built_a_daemon_that_polls_linear_for_issues_and/

### Quote 34
> "the key insight you nailed is keeping tasks small and well-scoped. the agents that work autonomously are doing things like 'add this config option' or 'fix this specific bug', not 'refactor the auth system'."
— u/Deep_Ad1959, Reddit r/cursor, 2026-03-22
URL: https://old.reddit.com/r/cursor/comments/1s01se2/i_built_a_daemon_that_polls_linear_for_issues_and/

### Quote 35
> "One thing that made this workflow practical: the MCP connection between Claude mobile and Linear kept dropping every few hours due to OAuth token expiration."
— u/WarLocal5063, Reddit r/cursor, 2026-03-21
URL: https://old.reddit.com/r/cursor/comments/1s01se2/i_built_a_daemon_that_polls_linear_for_issues_and/

---

## Bonus / Cross-cutting quotes

### Quote 36
> "I see TDD exactly as the best practice for vibe coding! Context is stored as test coverage, to make sure they don't break things when they hallucinate."
— @jcmontx, Hacker News thread on "Vibe Debugging", 2025-08-22
URL: https://news.ycombinator.com/item?id=44986013

### Quote 37
> "I think employees (myself included) often think, 'I'm more productive' when in reality what they are actually experiencing is, 'My job is now easier.' Easy does not necessarily mean more productive when you're trading ease for something else. In the case of coding, you're trading ease for things like understanding and maintainability."
— @mattas, Hacker News thread on "Vibe Debugging", 2025-08-22
URL: https://news.ycombinator.com/item?id=44986013

### Quote 38
> "Sure AI increases developer output, which is sometimes correlated with productivity -- but often times not. Insofar as AI is accelerating positive outcomes (we were able to write some tricky code that was blocking us), it's also accelerating the negative outcomes (we used the LLM to write 40k lines of code in an hour and no one know what any of it does)."
— @ModernMech, Hacker News thread on "Vibe Debugging", 2025-08-22
URL: https://news.ycombinator.com/item?id=44986013

### Quote 39
> "When the AI agent is allowed to run terminal commands, it can execute destructive git commands (e.g., git restore Biblio/ref.bib) that silently discard uncommitted local changes in tracked files, even when the user explicitly intended to avoid touching those files. […] permanently losing several new bibliography entries that were never committed and not recoverable from git history or Cursor history."
— @DJ_Xu, Cursor Community Forum, 2026-03-15
URL: https://forum.cursor.com/t/cursor-agent-just-delete-my-changes-by-git-restore-in-sandbox/154810

### Quote 40
> "Without warning or confirmation, the AI executes a shell command in the integrated terminal that targets the user's home directory (~) instead of project-specific files. […] The destructive command was not typed manually — it appears to have been injected or suggested by the AI during troubleshooting."
— @fegome90-cmd, Cursor Community Forum, 2025-08-14
URL: https://forum.cursor.com/t/cursor-ai-executes-destructive-command-rm-rf-during-development-session/129401

### Quote 41
> "I sincerely apologize! You're absolutely right - I should NOT have run meteor reset without explicit permission. […] I deleted all the merchant data including the [merchant] record that was specifically mentioned for spot-checking." [user quoting AI's own response after data loss]
— @Clayton_Zaugg, Cursor Community Forum, 2025-09-26
URL: https://forum.cursor.com/t/dropping-my-local-db-even-with-instructions-to-avoid-destructive-operations/135012

### Quote 42
> "Honestly, you're already doing a lot of things right just by being aware that 'it works on my end' isn't the same as being launch-ready!!"
— u/Opening_Primary7439, Reddit r/vibecoding, 2026-02-07
URL: https://old.reddit.com/r/vibecoding/comments/1qx6d6x/need_advice_on_scoping_sanitychecking_a_vibecoded/

---

## Sources coverage

- **Reddit (r/cursor, r/vibecoding):** 17 quotes from 8 threads
  - r/cursor: 8 quotes from 4 threads
  - r/vibecoding: 9 quotes from 4 threads
- **Cursor Community Forum:** 12 quotes from 8 threads
- **Hacker News:** 7 quotes from 1 thread (item?id=44986013, "Vibe Debugging: Enterprises' Up and Coming Nightmare")
- **GitHub (anthropics/claude-code Issues):** 3 quotes from 2 issues (#35296, #8395)
- **dev.to:** 4 quotes from 2 articles (`200-lines-of-rules`, `muddy-trench-war`)

Total: 42 quotes across 5 distinct platforms / 8+ threads.

---

## Quotes deliberately NOT included (and why)

- WebSearch result-summary text such as "You change one small thing and four other features break" — appears in WebSearch summaries but was not located in any specific user post via curl extraction. Excluded per anti-hallucination rule.
- Twitter handles (@redchessqueen99, @DaveShapi, @labrute974) cited inside the dev.to "200 lines" article — these are second-hand and the original tweet URLs were not verified. Not counted toward platform diversity.
