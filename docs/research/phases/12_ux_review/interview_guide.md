# Interview Guide v1 — Phase 12.3 Synthetic UX Review

> **Purpose**: Unified protocol for 20 synthetic persona interviews on megaProduct MVP stimulus pack. Output per persona: `interviews/persona_XX.md` (~25 answers).
>
> **Derived from**: `_plan.md` §12.3 structure + `stimulus/` artifacts + `competitors/shortlist.md`.
> **Informs**: Phase 12.4 synthesis (`synthesis/themes.md`, `synthesis/pmf_verdict.md`).
> **Gate**: 12.2 — user approves this guide + stimulus + shortlist before interviews start.

---

## Persona roster (20)

Reuse 17 from `docs/research/phases/04_synthetic_panel/personas.md`. **Add 3** to cover Phase 12 competitor shortlist profiles:

- **P18 — Maya, 38, Safety-critical firmware lead** — medical devices, regulated (FDA 510k). Currently uses Jama Connect. WTP: $200/mo enterprise. Req-maturity: very high (trace matrices, V&V).
- **P19 — Rafael, 33, Solo product manager AI-first** — B2B SaaS startup (~15 engineers), writes specs as PRDs. Currently uses ChatPRD + Notion + Linear. WTP: $30–50/mo.
- **P20 — Helena, 44, Engineering manager, scale-up** — 40-person eng org, migrating from Jira to Linear. Agent-mediated workflows. Currently evaluates Pathmode. WTP: $50/user/mo.

**Diversity check**: covers solo vibe (8) / small-team founders (4) / PM (3) / senior dev / tech lead (3) / safety-critical (1) / manager-scale (1).

## Stimulus delivery order (randomized per persona)

For each persona, determine randomization seed = `hash(persona_id) mod 6`.

Two axes randomized:
1. **As-is screen order** (Part 1): shuffle {Landing, ProjectDetail, GraphView} except Landing always first (entry point semantics).
2. **Alternative presentation order** (Part 4, Q5): shuffle {A, B, C} for ProjectDetail; {A, B} for GraphView. Always include "current is fine" as option.

**Competitor cards** (Part 5): attach exactly 3 cards per persona based on persona profile, from `competitors/shortlist.md` §"Intended use":
- Solo vibe-coders (P01–P08): pick from {Obsidian+MCP, ChatPRD, OpenSpec, Kiro, Plane}
- Small-team founders (P09–P12): pick from {Pathmode, Linear, Tana, Notion}
- Senior dev / tech-lead (P04, P06, P13, P14): pick from {OpenSpec, Kiro, Linear, Plane}
- PM-focused (P15, P16, P19): pick from {ChatPRD, Pathmode, Notion, Tana}
- Safety-critical (P17, P18): pick from {Jama Connect, OpenSpec}
- Manager scale (P20): pick from {Pathmode, Linear, Tana}

Card order inside 3-card set = hash-shuffled per persona.

---

## Interview structure (~25 questions)

### Part 1 — 5-second impression (3 open)

**Stimulus**: `stimulus/screenshots/landing.png`, then 2 randomized from {`projects.png`+`project_detail_list.png`, `project_detail_graph.png`}.

- **Q1**: "You land on this page cold. Describe in one sentence what you think this product does and who it's for. What makes you want to click further / leave?"
- **Q2**: "Now you're inside a project (list view). What's your immediate reaction? Does it look useful, overwhelming, or boring? Why?"
- **Q3**: "You switch to the graph view. First reaction — does this feel necessary, useful, confusing, or gimmicky? Why?"

### Part 2 — Task-based think-aloud (3 tasks)

**Stimulus**: task-specific screens.

- **Q4 (Create)**: "You want to add a new requirement 'User should be able to archive completed projects' with priority MUST and milestone 'v2'. Walk me through exactly where you click, what you type, what confuses you. Show `project_detail_list.png` + `requirement_detail.png`."
- **Q5 (Find blocked)**: "You need to find all requirements that are blocked by a locked item. Show both `project_detail_graph.png` and `project_detail_list.png`. Which view would you actually use for this task? What's missing?"
- **Q6 (Share)**: "You want to share this project with a non-technical stakeholder who'll review the MUST list before Monday. Show `shared_project.png`. Does this solve the problem or create new problems?"

### Part 3 — Deep open-ended (9 open)

- **Q7**: "What's unclear to you about the product overall after seeing these screens?"
- **Q8**: "What's missing that you'd expect to be here? Think about your current workflow."
- **Q9**: "Where in this UI would you be afraid to make a mistake? What specifically?"
- **Q10**: "What surprised you (positively or negatively) in these screens?"
- **Q11**: "Compare this to how you currently manage requirements / specs today. What's objectively better? What's worse?"
- **Q12**: "If you had to name this product based only on what you see, what would you call it?"
- **Q13**: "Who specifically in your network would you recommend this to — and who would you explicitly NOT recommend it to?"
- **Q14**: "What would you want this product to have in 6 months that it doesn't have now?"
- **Q15**: "Imagine you are paying for this out of pocket. What would you pay per month? Why that number?"

### Part 4 — Likert / Multiple choice (5 structured)

- **Q16 — Sean Ellis PMF proxy**: "How would you feel if you could no longer use this product?"
  - [a] Very disappointed
  - [b] Somewhat disappointed
  - [c] Not disappointed
  - [d] I wouldn't use it anyway
  - **Rationale required** (one sentence).
- **Q17 — NPS**: "On a 0–10 scale, how likely are you to recommend this to a colleague? Why that number?"
- **Q18 — View preference**: "Which view would you use most day-to-day?"
  - [a] List only
  - [b] Graph only
  - [c] Both equally
  - [d] Neither — I'd use something else
- **Q19 — Biggest friction** (pick one):
  - [a] Too many columns / overwhelming density
  - [b] Graph is visually noisy / unclear
  - [c] Unclear what "locked" / "Accepted" / "In Review" really mean
  - [d] Can't see dependencies clearly
  - [e] Sharing with non-devs unclear
  - [f] Other (specify)
- **Q20 — Alternative layout preference**: show `alt_projectdetail_A_dense_table.png`, `alt_projectdetail_B_kanban.png`, `alt_projectdetail_C_graph_primary.png` (order randomized) + the current list view. "Which of these 4 would you prefer as default? Why?" + show `alt_graphview_A_hierarchical.png`, `alt_graphview_B_swimlane.png` (order randomized) + current graph: "Which of these 3 graph layouts would you prefer? Why?"

### Part 5 — Competitor cards (5 open)

**Stimulus**: 3 neutral concept cards from `competitors/concept_cards/<slug>.md` based on persona profile (see "Stimulus delivery order" above).

For each of the 3 cards (Q21–Q23 are 1 question per card, 3 total):

- **Q21 / Q22 / Q23** (per card): "Read this card describing `<competitor name>`. (a) How is our product different from this? (b) Would you use this instead of what we showed you, or alongside? (c) What does this competitor do that our product should also do? (d) What does our product do that this competitor can't?"

(Recorded as single multi-part answer per card — 4 sub-parts.)

- **Q24**: "Across all 3 competitors you just saw + our product — rank-order all 4 from 'most likely to use long-term' to 'least likely'. Why that ranking?"
- **Q25**: "If your team forced you to pick ONE of these 4 tools to use for the next 12 months, which and why? What's your biggest residual concern about that pick?"

---

## Output format — `interviews/persona_XX.md`

```markdown
# Persona P01 — Alex (solo indie)

**Randomization seed**: 3
**Screens order**: Landing → graph → list
**Alt projectdetail order**: C, A, B
**Alt graphview order**: B, A
**Competitor cards attached**: ChatPRD, OpenSpec, Obsidian+MCP (order: OpenSpec, Obsidian, ChatPRD)

## Part 1 — 5-second impression
**Q1 (Landing)**: [answer verbatim in persona voice, ~40–80 words]
**Q2 (ProjectDetail list)**: ...
**Q3 (Graph)**: ...

## Part 2 — Task walkthrough
**Q4 (Create)**: ...
**Q5 (Find blocked)**: ...
**Q6 (Share)**: ...

## Part 3 — Deep open
**Q7**–**Q15**: ...

## Part 4 — Structured
**Q16 (Sean Ellis)**: [a/b/c/d] + rationale
**Q17 (NPS 0–10)**: [n] + rationale
**Q18 (view preference)**: [a/b/c/d] + one-line why
**Q19 (friction)**: [a/b/c/d/e/f] + one-line why
**Q20 (alts preference)**: ProjectDetail: [A/B/C/current]; GraphView: [A/B/current] + one-line each

## Part 5 — Competitors
**Q21 (OpenSpec)**: different=... use-instead=... they-do-better=... we-do-better=...
**Q22 (Obsidian+MCP)**: ...
**Q23 (ChatPRD)**: ...
**Q24 (rank 4)**: 1st=... 4th=... because ...
**Q25 (forced pick)**: tool=... residual concern=...

## Observed UX issues encountered during task (if any)
- ...
```

## Persona voice rules

- Persona speaks in **first person**, natural language of their demographic (English for US personas, broken English or mixed for CIS/EU as appropriate).
- **No meta-commentary** ("As an AI I cannot..."). Persona is a person.
- Answer length: Q1–Q15 = 40–120 words each. Q16–Q20 = choice + 1 sentence. Q21–Q25 = 80–200 words each.
- Refer to product as "**this tool**" or "**this thing**" or whatever the persona would naturally call it — not "megaProduct".
- Reference persona's own stack/context in answers (e.g., P04 Kim references junior mentoring; P18 Maya references FDA).

## Abort signals during Phase 12.3

- After first 5 personas completed: compute running Sean Ellis %. If <10% "very disappointed" → abort interviews, escalate to user.
- If any 3 consecutive personas refuse the product outright ("wouldn't use") → abort, escalate.
- If persona answers contradict their own profile (e.g., P03 junior quoting enterprise pricing) → re-run that persona.

## Execution estimate

- Per persona: ~6–8 min wall-clock (synthetic), ~25 answers × average 80 words = ~2000 words.
- Total: 20 × 7 min ≈ 140 min sequential, or ~30 min if batched in parallel (4 personas at a time).
- Artifacts: 20 persona markdown files + 1 raw aggregation file `interviews/_index.md`.

---

## Anti-hallucination guardrails

1. Every Sean Ellis / NPS / MC answer must have rationale sentence — no raw choices.
2. Persona answers MUST cite at least one concrete visual element from stimulus (e.g., "the kebab menu", "the purple fill progress bar", "the v0 Foundation Fix chip") to prove they "looked".
3. Persona must NOT invent features not shown in stimulus. If they want a missing feature, they state it as "I'd expect X to be here but I don't see it".
4. Competitor answers must cite specific claim from the concept card — not generic knowledge. ("Card says X raised $25M — that matters because..." not "I know Tana has...")
5. Any persona answer contradicting their own profile (experience, stack, WTP) → flag + re-run that persona.
