# Sprint A Re-interview Protocol (v2 post-Phase-12.7 2026-04-18)

> **Purpose**: measure Sprint A P0 polish lift on Sean Ellis Very%, NPS, and friction list. Exit gate per `iteration_plan.md` §3.3.
> **Execution window**: Sprint A Day 15-21 (May 6-11, 2026 — shifted +1 week per Phase 12.7 scope expansion).
> **Owner**: Orchestrator (synthesizes) + synthetic-interview skill dispatches 5 subagents.
> **v2 amendment (per ADR-010 §H)**: Dropped P05 Diego (Swift/Xcode stack mismatch — Sprint A P0 fixes don't address his primary frictions). Added P13 Finn (DevTools PM). Corrected earlier label error (P05 mislabeled as "Dmitri ex-eng founder"; P05 is Diego, mobile freelance). Added T3 + T8 UI verification probes.

## Persona roster (5 re-interviewees)

Drawn from the high-friction quartile of Phase 12 panel + Phase 12.7 walkthroughs, covering each archetype:

| Persona | Archetype | Phase 12.3 verdict | Phase 12.7 task delta | Why included |
|---|---|---|---|---|
| P01 Alex | Solo vibe-coder | [b] Somewhat, NPS 6 | [b], NPS 5, T3/T8 fails | Baseline segment anchor; should feel A.1/A.2 polish + T3 UI fix |
| P09 Priya/Raj | Founder w/ team / contract team-lead | [b] Somewhat, NPS 6 | [b], NPS 5, T3/T8/T11 fails | Team-primitive wanter; tests whether polish + T3/T8 moves him (B.2 not yet shipped) |
| P13 Finn [NEW — replaces P05] | DevTools PM, solo prototyper | [b] Somewhat, NPS 7 | [b], NPS 6, T3/T8/T11 fails | Tests cross-segment reach of Sprint A polish; already walked tasks so delta is measurable |
| P16 Aria | Ex-eng non-tech founder (PRIMARY ANCHOR) | [a] Very, NPS 8 | [a] on trajectory, NPS 7 | CRITICAL: must verify T3 UI + T8 UI Phase 1 ship within 60d window unlocks unconditional [a]. See ADR-010 §E. |
| P19 Rafael | AI-first PM | [b] Somewhat, NPS 7 | [b], NPS 6, T3/T8/T11 fails | PM segment anchor; tests cross-segment reach of polish + T3/T8 fix |

**Dropped roster member**: P05 Diego (mobile freelance Argentina). Phase 12.7 confirmed Swift/Xcode stack mismatch — none of Sprint A P0 items address his primary frictions (no platform tag, no Figma embed). Re-interview would introduce noise into exit gate math. Reconsider re-inclusion at Sprint D when mobile-tag + Figma embed ship.

## Methodology

### Seed inheritance

- Each re-interview subagent is given the same original persona definition file (`docs/research/phases/04_synthetic_panel/personas/persona_P*.md`)
- Plus the original Phase 12 interview transcript (`docs/research/phases/12_ux_review/interviews/persona_P*.md`) as ground-truth memory of prior reactions
- Plus updated stimulus screenshots (re-captured after A.1-A.5 ship)
- Plus the NEW stimulus `_notes.md` entries describing what changed

### Question set

Use `docs/research/phases/12_ux_review/interview_guide.md` as-is, with these modifications:
- **Q1-Q5** (5-second impression): re-ask verbatim
- **Q6-Q15** (task walkthrough + open-ended): re-ask verbatim, but probe "what changed from your first look?" as follow-up on any divergent answer
- **Q16-Q20** (Likert + MC): re-ask verbatim
- **Q21-Q25** (Sean Ellis, competitor forced-pick, WTP): re-ask verbatim
- **NEW Q26**: "Looking at the specific changes since last time (legend, cap label, orphan tray, status explainer, **+ Add milestone button, + Add dependency modal**), which of them changed your view most? Which least?" — qualitative delta probe
- **NEW Q27**: "Is there a friction from last time that we did NOT address and that still keeps you from Very-disappointed? Name it."
- **NEW Q28** [Phase 12.7 verification]: "You now see a '+ Add milestone' button. Walk me through creating a milestone. Did the form fields make sense? Did you hit any wall?" — verifies T3 UI fix ACCEPTANCE criterion 1 (≥3/5 complete in <30s without prompting)
- **NEW Q29** [Phase 12.7 verification]: "Try creating a dependency from an existing requirement. Walk me through what you did. Was the direction toggle clear? Edge-type dropdown?" — verifies T8 UI Phase 1 ACCEPTANCE criterion 1 (≥3/5 complete in <45s)
- **NEW Q30** [P16 Aria only, critical]: "In your Phase 12.7 interview you said your 'Very disappointed' was on trajectory, conditional on T3 and T8 shipping. Does the current state hold your [a] answer, strengthen it to unconditional, or regress to [b]?" — directly tests ADR-010 §E commitment

### Sanity guardrails

- Subagents MUST ground answers in both the persona file AND the prior transcript; no contradicting prior stated preferences without explicit "changed my mind because X" rationale
- Any answer that contradicts prior without explanation → flagged as possible hallucination, re-run or mark invalid
- Maximum persona-drift: reject re-interview if >3 factual contradictions vs prior transcript

## Exit criteria (per `iteration_plan.md` §3.3)

All five must be green to advance to Sprint B (Phase 12.7 added 2 new criteria — T3/T8 verification + Aria anchor):

1. **Sean Ellis Very ≥ 1/5 (20%)** OR 3/5 show meaningful rationale-sentiment shift from "Somewhat" toward "Very" (measured by manual coding of open-text: reduction of hedging words, increase of enthusiasm markers)
2. **Friction list for re-interviewed personas shrinks by ≥ 50%** vs baseline (Phase 12.3 + Phase 12.7 walkthrough count)
3. **No persona reports NEW high-severity friction** introduced by A.1-A.9 changes (e.g., legend component obscures content, tooltip fires annoyingly, orphan tray confusing, T3 form too verbose, T8 modal discovery issue)
4. **T3 UI verification**: ≥ 3/5 personas complete milestone creation in <30s without prompting (Q28 observation)
5. **T8 UI verification**: ≥ 3/5 personas complete dependency creation in <45s without prompting (Q29 observation)
6. **Aria anchor check** (Q30): P16 held [a] OR strengthened from conditional to unconditional [a]. If regressed to [b], R-20 triggered regardless of aggregate pass.

### Kill trigger

- 0/5 Very AND friction list unchanged OR worse → ADR-011 re-diagnosis. Do NOT ship Sprint B.
- Aria regressed to [b] (even with aggregate pass) → ADR-012 re-diagnosis OF NARROW-TARGET SEGMENT. Sprint B may continue but Sprint C recruit criteria re-examined.

## Execution steps

### Day 14 (one day before re-interview — shifted +4 days per Phase 12.7 3w Sprint A):
1. Re-capture stimulus: `stimulus/as-is/sprint_a/project_detail_list.png`, `project_detail_graph.png`, `requirement_detail.png`, `milestone_lock_kebab.png`, **`milestone_create_form.png`** [NEW], **`edge_create_modal.png`** [NEW] — all post-A.1-A.9 state
2. Update `stimulus/_notes.md` with entries describing each change's intent (include A.7 T3 UI + A.8 T8 UI Phase 1 + A.9 enum cleanup)
3. Verify re-interview subagent prompt has all artifacts referenced correctly including Phase 12.7 walkthrough transcripts

### Day 15-16 (execution):
4. Dispatch 5 synthetic-interview subagents in parallel (one per persona — P01, P09, P13, P16, P19), each with ~30 questions (baseline + Q26-Q30)
5. Each subagent produces `docs/research/phases/12_ux_review/interviews_sprint_a/persona_P<NN>.md`
6. Outputs likely 300-600 KB each

### Day 17-18 (synthesis):
7. Extract Sean Ellis answers → update `synthesis/sprint_a_tally.md`
8. Extract friction deltas → update `synthesis/sprint_a_friction_delta.md`
9. Compute Sean Ellis Very% + rationale-sentiment-shift score + T3/T8 completion rates
10. Write `synthesis/sprint_a_reinterview.md` with:
    - Numbers (Very%, NPS delta, friction delta, T3 completion, T8 completion)
    - Aria anchor status (held [a] / strengthened / regressed to [b])
    - Qualitative themes (3-5 key)
    - Gate decision (green / red / amber)

### Day 19-21 (decision):
11. If green → Sprint B kickoff
12. If amber (1-2 criteria red, but no kill trigger) → 2-day extension Sprint A.5 to patch specific friction, then re-test 2 personas only
13. If red (Sean Ellis criteria failed) → write ADR-011 with re-diagnosis; DO NOT advance
14. If Aria regressed to [b] (regardless of aggregate) → write ADR-012 re-evaluating narrow-target segment thesis

## Budget

| Line item | Hours | Cost |
|---|---|---|
| Stimulus re-capture (via Playwright in codebase) | 2 | $160 |
| `_notes.md` updates | 0.5 | $40 |
| Subagent dispatch + monitoring | 0.5 | $40 |
| Synthesis doc writing | 2 | $160 |
| **Total** | **5 hours** | **$400** |

## Anti-hallucination checks

Per CLAUDE.md Phase 2 rule, applied to synthetic interview outputs:
- Any quoted "persona said X" must correspond to a traceable answer in the persona file OR prior transcript
- Any NEW claim (e.g., "I work at Series B company") contradicting original persona spec → reject answer
- Orchestrator spot-checks 3 random Q/A pairs per persona for groundedness

## Hand-off to Sprint B

If Sprint A exit is green, Sprint B kickoff checklist (from `iteration_plan.md` §10) is triggered. Key hand-off artifact: `synthesis/sprint_a_reinterview.md` becomes input to Sprint B.3 (Linear webhook) and B.6 (landing copy) design — specifically, updated persona quotes from Sprint A can replace placeholder "beta user quotes" in the landing page if any are quotable.

## Related artifacts

- `docs/research/phases/12_ux_review/interview_guide.md` — base question set
- `docs/research/phases/04_synthetic_panel/personas/persona_P*.md` — persona definitions
- `docs/research/phases/12_ux_review/interviews/persona_P*.md` — Phase 12 baseline transcripts
- `docs/research/phases/12_ux_review/iteration_plan.md` §3.3 — exit gate spec
- `docs/research/phases/12_ux_review/risk_register.md` R-01 — risk this mitigates
