---
name: product-intake
description: Use when user brings a new product idea, feature request, or scope question. Triages into brainstorm → spec → plan pipeline. Checks docs/research/phases/ for existing signal before spinning up new phases.
---

# Product Intake

Use this skill when the user says things like:
- "I have an idea for..."
- "Can we build X?"
- "What should we do about Y?"
- "Let's start a new phase"
- "Here's a new requirement"

## Step 0 — Check prior art (MANDATORY before proposing)

Before suggesting anything, search existing research to avoid duplicate/conflicting work:

1. `docs/research/phases/02_desk/voice_of_customer.md` — is there existing user-quote evidence for this pain?
2. `docs/research/phases/03_hypotheses/hypotheses.md` — is there an open/rejected hypothesis on this?
3. `docs/research/phases/04_synthetic_panel/` — did personas already weigh in?
4. `docs/research/phases/05_competitors/` — have competitors been mapped?
5. `docs/research/phases/07_scope_selection/scope.md` — is this in-scope or out-of-scope of the current charter?
6. `docs/adr/ADR-*.md` — any decision already made on this area?

If prior art exists, lead with a summary of what's known BEFORE asking new questions.

## Step 1 — Triage the intent

| Intent signal | Route to |
|---|---|
| "I'm not sure what we want here" | `skill:brainstorming` |
| "We need a new hypothesis to test" | `skill:hypothesis-generation` |
| "Pick a segment + job" | `skill:scope-selection` (Phase 7 gate) |
| "Stress-test this plan" | `skill:premortem` |
| "Design the PRD" | `skill:prd-compiler` |
| "Ready to implement" | `skill:dev-workflow` (needs spec first) |
| "Running out of ideas" | `skill:creative-net` or `skill:triz-synthesis` |

If the intent is unclear, ASK ONE question to disambiguate, then route.

## Step 2 — Produce the right artifact

Each phase has a canonical output location. Don't deviate without an ADR.

| Phase output | Location |
|---|---|
| Brainstorm notes | `docs/research/phases/NN_<phase>/brainstorm.md` |
| Spec (product + business only) | `docs/specs/YYYY-MM-DD-<topic>-design.md` |
| Implementation plan (tech) | `docs/plans/YYYY-MM-DD-<topic>.md` |
| Decision record | `docs/adr/ADR-NNN-<slug>.md` |
| Risk | append to `docs/research/phases/12_ux_review/risk_register.md` |
| Sprint task spec | `docs/research/phases/12_ux_review/sprint_a_specs/<task>.md` |

## Step 3 — Validate before handing off

Before passing to dev-workflow or committing scope:

- [ ] User has confirmed the problem is real (not speculative)
- [ ] Scope is bounded (≤ 1 segment + 1-3 jobs)
- [ ] Non-goals explicit (what we're NOT doing)
- [ ] Success metric named (how we'll know if it works)
- [ ] Rollback story named (how we undo if it flops)
- [ ] No duplicate of existing research

## Step 4 — Log the intake

Append to `logs/thought_log.md`:
```
<YYYY-MM-DD> — intake: <user's ask> → routed to <phase/skill>. Decision: <summary>. Risk: <if any>.
```

## Hard rules

- **No spec spec without user approval**. Brainstorm first, get agreement on approach, THEN write spec.
- **Spec = product + business only**. Tech architecture goes in plan, not spec (per user feedback memory).
- **Non-trivial call → ADR**. If unsure, write an ADR.
- **Readonly**: `docs/research/facts/`, `docs/product/raw_idea.md`. If a fact from `docs/research/facts/` is stale, add note in `docs/research/phases/02_desk/` with "supersedes docs/research/facts/X".

## What NOT to do in this skill

- Don't duplicate existing research — check first
- Don't propose solutions before understanding the problem
- Don't skip the "one segment + one job" scope gate in Phase 7
- Don't write impl details into a product spec
