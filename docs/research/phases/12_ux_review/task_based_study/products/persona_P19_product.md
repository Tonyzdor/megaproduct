# Product for P19 Rafael (AI-first PM, Mexico City) — SupportSift

## Why this product fits Rafael

Rafael is solo PM at a 15-engineer Mexico City fintech startup ("CuentaYa"). He writes PRDs in ChatPRD, tracks engineering in Linear, uses Notion for narrative docs, and Figma for prototype review. In Phase 12.3 Q8 he was explicit: missing user stories, acceptance criteria, AI drafting, Linear integration, assignees. A customer-support-triage AI feature is a classic Rafael engagement — PM-owned feature inside an existing product, tight business driver (reducing CS backlog), 2–3 engineers from the pool, and he writes the spec in formal PM format.

## Product concept

**SupportSift** — internal feature inside CuentaYa (fintech) that uses an LLM to auto-categorize and route incoming customer support tickets. Target: CuentaYa's 8-person CS team currently manually triaging ~200 tickets/day into 14 categories. The model classifies + extracts metadata (account_id, issue_type, severity) + drafts a suggested first-response + routes to the right CS queue. Success metric: 30% reduction in triage time per ticket, 90% categorization accuracy. Built in-house by 3 engineers over 6 weeks. Rafael writes the PRD and runs the spec-to-launch gate.

## Project name (for T2)

`SupportSift`

## Project description (for T2)

> AI-powered support ticket triage for CuentaYa customer support. Auto-categorize, extract metadata, suggest first response, route to correct queue. Target: 30% triage-time reduction.

## Milestones (for T3)

### M1: v0.1 Classification (internal pilot)
- **Goal**: LLM categorizes incoming tickets into 14 known categories with >85% accuracy on a holdout set. Internal pilot with 2 CS agents.
- **Target**: week 3

### M2: v0.2 Metadata extraction + routing
- **Goal**: Extract account_id, issue_type, severity. Route to right queue based on category. Rollout to all 8 CS agents.
- **Target**: week 5

### M3: v0.3 Suggested response drafts
- **Goal**: LLM drafts first-response for agent review. Agent can accept, edit, or reject. Tracked: accept rate, edit-ratio, reject reason.
- **Target**: week 8

## Requirements (for T4 — quick-add batch, title only)

1. `Ticket ingestion webhook from Zendesk`
2. `LLM classifies ticket into 14 categories`
3. `Classification result appears in agent UI as suggestion`
4. `Agent can accept or override the suggestion`

## Requirements (for T5 — flesh-out batch)

### R5. `Achieve >85% classification accuracy on holdout set of 500 tickets`
- **Priority**: MUST
- **Milestone**: M1
- **Description**: Holdout set curated by Rafael with the CS lead. Accuracy tracked weekly. Below 85% = block pilot rollout. Rafael owns the acceptance gate.

### R6. `Extract account_id (Spanish regex + LLM fallback)`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Regex patterns for CuentaYa account IDs (format: CY-XXXXXX). If regex fails, LLM extraction with low-confidence flag. Show extracted value in agent UI with edit option.

### R7. `Auto-route to correct queue based on category`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Category → queue map maintained by CS lead. Zendesk API call on classification accept. If LLM confidence <70%, leave in general queue for manual routing.

### R8. `LLM drafts first-response in customer's language (ES/EN)`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Detect customer language from ticket body. Generate response in matching language. Tone matched to CuentaYa brand voice (friendly + concise + regulated).

### R9. `Agent can edit or reject suggested response before sending`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Agent UI shows suggestion. Actions: Send as-is, Edit, Reject. Reject captures reason (free-text + preset categories: wrong info, wrong tone, hallucinated, other).

### R10. `Metrics dashboard: accept rate, edit ratio, triage-time saved`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Daily/weekly views. Metrics: accept_rate_pct, avg_edit_distance, median_triage_time_seconds. Segmented by category. Rafael owns dashboard for CEO weekly review.

### R11. `Compliance: no PII sent to LLM API; redaction before call`
- **Priority**: MUST
- **Milestone**: M1
- **Description**: Regex + LLM redaction of: CURP, RFC, account numbers, full names, phone numbers. Redacted values replaced with tokens. Legal sign-off required before prod.

### R12. `Feedback loop: rejected suggestions become training examples`
- **Priority**: SHOULD
- **Milestone**: M3
- **Description**: Rejected suggestion + correction stored as labeled training data. Weekly batch fine-tune (or prompt-tune) on latest 100 rejections. Versioned model releases.

### R13. `Audit log: every classification + agent action timestamped`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Immutable audit log table. Row per LLM call, per agent action. Exportable for compliance review. Retention 2 years per Mexican financial data regulations.

## Dependencies (for T8)

1. **R2 (LLM classification) depends on R1 (ingestion webhook)** — classifier needs tickets to classify.
2. **R3 (agent UI suggestion) depends on R2 (classification)** — UI renders the result.
3. **R7 (auto-route) depends on R2 (classification)** — routing uses the category.
4. **R11 (compliance redaction) blocks R2 (LLM call)** — redaction must happen before any LLM call.
5. **R12 (feedback loop) depends on R9 (reject capture)** — training data comes from rejections.

## Status changes (for T6)

- Mark **R1** as Accepted — Zendesk webhook shipped, tested with 100 synthetic tickets.
- Mark **R11** as Accepted — redaction passed legal review, covers all required PII categories.
- Mark **R2** as In Review — classification at 88% on holdout; Rafael wants CS lead to confirm before accepting.

## Expected frictions this product exposes

- **T3 (milestones)**: Rafael expects "+ Add milestone" on the bar. Blocker. He'd expect a PM tool to have this. Major negative signal.
- **T4 (quick-add)**: Rafael's Phase 12.3 Q4: "For a PM writing a PRD-style requirement this is bare." Title-only quick-add = strong friction.
- **T5 (flesh-out)**: No user-story template ("As a X, I want Y so that Z"). Rafael's Phase 12.3 Q8 lists this first. Major.
- **T5**: No acceptance-criteria field. Rafael's second item. Major.
- **T5**: No AI-draft button. Phase 12.3 Q10: "ChatPRD sets the bar at 'type one sentence, get a full PRD.' This tool's create flow is… five years old."
- **T7 (graph)**: Rafael's Phase 12.3 Q10: "the graph dependency view [is] gold" for CEO explanations. Likely delight signal — but flagged "no legend, no swimlane by sprint."
- **T8 (dependencies)**: No drag-to-connect. Blocker. Rafael would expect Linear-like "+ add blocker" button.
- **T9 (blocked reqs)**: Rafael compares to Linear's "blocked by" filter. Missing. Major.
- **T10 (share)**: Rafael rates this the best screen. Will flag missing "outcome/metric column" and "last updated".
- **T11 (assign/comment)**: Rafael's Phase 12.3 Q8: "no one is assigned to anything." Major.
- **T12 (export)**: Rafael wants "push to Linear." Not present. Only .cursorrules etc., irrelevant for his engineers' workflow. Major.
