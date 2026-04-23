# Phase 12.7 — Task-based Synthetic UX Study

> **Started**: 2026-04-18 (overnight autopilot per user directive)
> **Owner**: orchestrator (self-dispatched per "ночью сам доведи" mandate)
> **Companion**: Phase 12.3 (subjective opinion interviews) — this phase measures **behavior-on-tasks**, not stated preferences.

---

## 1. Why another study

Phase 12.3 (20 synthetic interviews) measured **attitudes**: Sean Ellis, NPS, preference Likert, willingness-to-pay. Verdict: DO-NOT-LAUNCH (5% Very). Phase 12.7 asks a complementary question:

> **When a representative persona is forced to execute a concrete workflow end-to-end in our app, where do they stumble, where do they succeed, and how does lived task-experience correlate with their stated opinion in Phase 12.3?**

Task-based study differs from subjective interview in 4 ways:

| Dimension | Phase 12.3 (subjective) | Phase 12.7 (task-based) |
|---|---|---|
| Stimulus | Static screens + questions | **Same screens + concrete product to build** |
| Method | Likert + open-ended Qs | **Step-by-step cognitive walkthrough** |
| Output | Ratings + themes | **Task success/fail + friction events + per-task sentiment** |
| Weakness | "Would use" ≠ "can use" | **May surface frictions not triggered by interview Qs** |

This is not a replacement of real user testing; it is a structured forcing function that makes each persona commit to a specific action at each of 12 steps, exposing gaps that pure opinion interviews miss.

## 2. Hypotheses tested

- **H-TB-1**: Task-completion-rate for ex-eng founders (P16 Aria archetype) ≥ 75% across 12 tasks, confirming the segment-lock thesis from Phase 12.5 market deep-dive.
- **H-TB-2**: Tasks T4-T7 (requirement-add bulk, dependency-create, graph switch) will surface the **same** 4 universal frictions that Phase 12.3 identified (legend, cap label, orphan cluster, status explainer). If NOT — our Sprint A P0 list misdiagnosed priorities.
- **H-TB-3**: Task T10 (share guest link) and T11 (invite teammate) will surface NEW friction not yet in the Sprint A/B plan — because Phase 12.3 did not force personas through these flows.
- **H-TB-4**: PMs and non-tech founders will stumble hardest on T4-T5 (requirement detail fields — missing user-story + acceptance-criteria template), validating the H-NEW-8 hypothesis that AI-drafting is table-stakes in 2026.
- **H-TB-5**: Solo vibe-coder will complete tasks faster than team-lead but rate value lower, because the tool's value scales with team context.

## 3. Persona selection (6 of 20)

Chosen to span archetype × Phase 12.3 Sean Ellis signal × interface-preference:

| # | Persona | Archetype | Phase 12.3 verdict | Why included in Phase 12.7 |
|---|---|---|---|---|
| P01 | Alex, 32, California | Solo indie vibe-coder | [b] Somewhat, NPS 6 | Baseline segment anchor; must feel task-level friction |
| P05 | Diego, 29, Argentina | Freelance mobile AI-assisted | [b] Somewhat, NPS 6 | Mobile domain = different product shape; tests cross-stack reach |
| P09 | Raj, 40, India | Contract→team lead | [b] Somewhat, NPS 6 | Team-primitive edge case; tests assignment flow T8 |
| P13 | Finn, 31, Austin | DevTools PM solo prototyper | [b] Somewhat, NPS 7 | PM segment anchor; tests PRD-authoring gap |
| P16 | Aria, 36, Boston | Ex-eng non-tech founder | **[a] VERY, NPS 8** | H-NEW-1 primary target; task flow MUST succeed ≥8/12 |
| P19 | Rafael, 30, Mexico City | AI-first PM, 15-eng startup | [b] Somewhat, NPS 7 | PM segment diversifier; tests integration gaps |

Not selected and why:
- P02/P03/P04 — redundant solo-dev signal
- P06/P07/P08 — team leads with deeper process; too noisy for 12-task scope
- P10/P11 — non-tech founders without eng past; they'd fail at T1 (sign-in with GitHub), masking downstream friction
- P12/P14/P15/P17/P18/P20 — sampled in Phase 12.3, not adding unique archetype signal here

## 4. Method — Cognitive walkthrough with forced task completion

Each persona receives:
1. Their **Phase 4 persona definition** (goals, AI-ratio, stack, WTP, pain points)
2. Their **Phase 12.3 interview transcript** (prior stated opinions — ground truth for continuity checks)
3. A **pre-invented product** designed for their domain (8-12 requirements, 2-3 milestones, 3-5 dependencies) — stored in `products/persona_PNN_product.md`
4. The **universal task protocol** (`task_protocol.md`) — 12 tasks
5. The **stimulus bundle** (`stimulus_bundle.md`) — screen-by-screen UI description + known UX issues

The subagent-persona outputs `walkthroughs/persona_PNN_walkthrough.md` with per-task:
- **Pre-expectation** (what they think will happen)
- **Observed outcome** (based on stimulus)
- **Success verdict** (complete / partial / stuck / fail)
- **Estimated time** (low / medium / high — based on # of clicks + cognitive load)
- **Friction markers** (specific UI elements that confuse/frustrate)
- **Delight markers** (moments that surprise positively)
- **Sentiment** (1-5 scale per task)
- **Free-text reaction** (1-3 sentences per task)

Plus a **post-session section**:
- Would you use this again tomorrow? (yes/no/maybe + why)
- Top-3 frictions that persisted across tasks
- Top-3 delights
- Delta to Phase 12.3 Sean Ellis (if moves up/down, why)
- Revised WTP after task experience
- 3 concrete fixes ranked by impact

### Cognitive walkthrough checklist (per task, internal to subagent)

For each task the subagent must answer 4 Nielsen-style questions:
1. Will the user know what to do? (goal discoverability)
2. Will they find the right control? (signifier clarity)
3. Will they know the action was correct? (feedback)
4. Will they understand how to recover if wrong? (error handling)

Each "no" = friction event logged with severity (blocker / major / minor).

### Anti-hallucination guardrails

- Any "persona said X" claim must ground in the Phase 4 persona file OR Phase 12.3 transcript OR the invented product backlog
- The persona CAN "change mind" on Sean Ellis after task experience, but must give explicit "changed because X" rationale tied to a specific task outcome
- No fabricated UI element — if stimulus doesn't show it, persona treats it as absent
- Forbidden: inventing features not in the current code path. If uncertain, persona says "not visible / would expect but cannot confirm"

## 5. Task protocol (12 steps universal, summary)

| # | Task | What it tests |
|---|---|---|
| T0 | Read landing; decide whether to sign up | Activation top-of-funnel |
| T1 | Complete sign-in; land on /projects | Onboarding |
| T2 | Create new project with name + description | CRUD basic |
| T3 | Add 3 milestones matching product plan | Milestone workflow |
| T4 | Add 4 initial requirements via quick-add | Bulk-create ergonomics |
| T5 | Add remaining 4-8 requirements with priority + milestone | Field completeness |
| T6 | Change status of 2 requirements | Status lifecycle |
| T7 | Switch to graph view; interpret connectivity | H1 graph-first hypothesis |
| T8 | Create 3-5 dependencies (edges) | Graph-as-authoring tool |
| T9 | Find "blocked" requirements using graph | Discovery via graph |
| T10 | Share project via guest link | Collaboration (Share) |
| T11 | Write a comment / assign teammate | Team primitives gap (Sprint B.2) |
| T12 | Export / integrate with external tool (CLI, .cursorrules) | CLI + MCP gap (Sprint B.1) |

See `task_protocol.md` for exact per-task scripts.

## 6. Metrics — what we extract

### Per-task metrics (6 personas × 12 tasks = 72 datapoints)

1. **Completion rate**: % of tasks where persona reports "complete" vs "partial/stuck/fail"
2. **Friction count**: total friction events across all tasks, bucketed by severity
3. **Time estimate bucket**: low/med/high, aggregated by task
4. **Sentiment delta**: per-task 1-5 vs. Phase 12.3 overall sentiment — drift detection

### Cross-persona aggregate

- **Convergent frictions** (≥3 of 6 personas flag same element) — confirmed P0
- **Divergent frictions** (1-2 personas only) — P1 / segment-specific
- **New frictions** (not in Phase 12.3 themes) — Sprint plan update candidates
- **Completion-rate by archetype**: ex-eng founder vs PM vs vibe-coder

### Decision rules for Sprint A/B targeting

- Friction flagged by 4+ personas AND severity=blocker → upgrade to **P0 immediate fix** (may push to Sprint A if not already)
- New friction flagged by 2+ personas → add to Sprint B backlog
- Friction flagged only by PMs → Sprint C hold (segment-specific)
- Delight mentioned by 4+ personas → elevate to marketing copy / landing asset
- Completion rate < 50% on a task → that task's flow is broken; plan fix

## 7. Kill criteria for Phase 12.7 itself

If during synthesis we find:
- 3+ personas contradict Phase 12.3 positions with no valid "changed mind" rationale → method invalid, re-run with tighter guardrails
- 2+ walkthroughs fabricate UI elements not in stimulus → subagent prompt needs hardening
- Completion rate > 95% across all tasks → stimulus too forgiving or personas too lenient → adversarial probe mode needed

## 8. Budget & timing

| Line item | Hours (est.) |
|---|---|
| Design doc + task protocol + stimulus bundle | 1.5h |
| 6 pre-invented products | 1.5h |
| Dispatch 6 subagents (parallel) | 0.25h + ~30min wall per agent |
| Per-walkthrough QA read | 1h |
| Synthesis doc + ADR-010 + CHECKPOINT closeout | 2h |
| **Total** | **~6h wall, ~3h human** |

Dollar cost (if billed at $80/hr mid-level): ~$240. Plus token spend ~6 × subagent output ~500KB + synthesis = acceptable within discovery budget.

## 9. Dependencies on other docs

- **Reads**: persona files (`docs/research/phases/04_synthetic_panel/personas.md` §P01-P15), Phase 12.3 transcripts (`docs/research/phases/12_ux_review/interviews/persona_P*.md`), stimulus (`docs/research/phases/12_ux_review/stimulus/as-is/*.png`), `_notes.md`
- **Writes**: `task_based_study/**/*` + ADR-010 + CHECKPOINT.md phase block + thought_log.md entry
- **Triggers**: if synthesis changes Sprint A/B rankings — update `iteration_plan.md` §3-4 and `risk_register.md`

## 10. Ordering

1. `task_protocol.md` written
2. `stimulus_bundle.md` written
3. 6 `products/*.md` written in parallel batches
4. 6 subagents dispatched (2 batches of 3 to stay under parallel limit)
5. QA read of each walkthrough
6. `synthesis.md` + ADR-010
7. Update `iteration_plan.md` if warranted
8. CHECKPOINT + thought_log + mark tasks complete
