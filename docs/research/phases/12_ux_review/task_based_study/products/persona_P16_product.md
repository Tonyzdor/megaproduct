# Product for P16 Aria (ex-eng non-tech founder, Boston) — CopyForge

## Why this product fits Aria

Aria is the PRIMARY TARGET segment of megaProduct (H-NEW-1, only "Very disappointed" in Phase 12.3). Former Python engineer, now non-tech founder, one contractor on Claude Code, draws dependency diagrams in Mermaid. Her Phase 12.3 Q8 said: "I talk to Claude more than I click UIs" and "give me an activity feed." A B2B AI-copywriting SaaS for Shopify sellers is exactly her product shape — AI-native, one contractor building via Cursor, non-technical end users, and Aria writes the PRD. She dogfoods megaProduct to spec CopyForge's MVP.

## Product concept

**CopyForge** — AI copywriting assistant for small Shopify sellers (1–10 SKUs). The seller connects their Shopify store, and CopyForge auto-generates: (1) product descriptions, (2) Google Ads copy, (3) abandoned-cart email sequences. The wedge is voice consistency — the seller uploads 3 sample emails or product pages in their "brand voice" and CopyForge clones that tone across all outputs. Target: Etsy graduates and early Shopify merchants making $1k–$10k MRR who can't afford a copywriter but need better-than-default copy. Pricing: $29/mo flat, unlimited generations, up to 3 connected stores. Aria is the founder; one contractor in Eastern Europe builds on Cursor + Claude Code.

## Project name (for T2)

`CopyForge`

## Project description (for T2)

> AI copywriting for small Shopify sellers. Clone your brand voice from 3 samples, then auto-generate product descriptions, Google Ads copy, and abandoned-cart emails.

## Milestones (for T3)

### M1: v0.1 Voice cloning + product descriptions
- **Goal**: seller signs up, connects Shopify, uploads 3 voice samples, generates description for one product. Single output type. No billing.
- **Target**: week 4

### M2: v0.2 Ads copy + email sequences
- **Goal**: Google Ads copy (headline + description variants) and 3-email abandoned-cart sequence. Voice continuity validated.
- **Target**: week 7

### M3: v0.3 Billing + onboarding polish
- **Goal**: Stripe $29/mo subscription, guided onboarding, waitlist to first-10-paying-customers pipeline.
- **Target**: week 10

## Requirements (for T4 — quick-add batch, title only)

1. `Seller signs up with Shopify OAuth`
2. `Seller uploads 3 brand-voice sample texts`
3. `System extracts voice fingerprint (tone, style, vocabulary)`
4. `Seller picks a product and generates description`

## Requirements (for T5 — flesh-out batch)

### R5. `LLM prompt composer: voice fingerprint + product data → description`
- **Priority**: MUST
- **Milestone**: M1
- **Description**: Construct prompt with voice-style-guide tokens + product title + bullet points + competitor snippets. Claude 3.5 Sonnet. System prompt tuned for e-commerce copy. Guardrails: no price claims, no medical claims.

### R6. `Generate 3 Google Ads headline variants per product`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: 30-character max per headline, 3 variants. Prompt guides toward benefit-led + curiosity-led + social-proof-led. A/B-testable IDs per variant.

### R7. `3-email abandoned-cart sequence with timed sends`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Sequence: email 1 @1h, email 2 @24h, email 3 @72h. Each email: subject + body in cloned voice. Shopify integration for cart data + send via Shopify email.

### R8. `Voice consistency scorecard (0-100 per output)`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: After generation, compute cosine similarity between output embedding and voice-fingerprint embedding. Display as a 0–100 badge. Regenerate if score <60.

### R9. `Stripe $29/mo subscription with 14-day free trial`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Stripe Checkout, trial flag. Webhook updates user.status=trialing then active. Paywall modal after trial expiry if no card on file.

### R10. `Guided onboarding: connect Shopify → upload samples → first generation in <5min`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: 3-step wizard. Success = user generated at least one output within 5min of signup. Event-tracked for funnel analysis.

### R11. `Regeneration with feedback: "make it shorter" / "more casual"`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: Output card has "Regenerate with…" dropdown: shorter, longer, more casual, more formal, different angle. Appends instruction to prompt and re-runs.

### R12. `Export generated copy as CSV for bulk product upload`
- **Priority**: COULD
- **Milestone**: M3
- **Description**: Seller selects N products, generates descriptions, exports as Shopify-format CSV. Shopify CSV schema: Handle, Title, Body (HTML), etc.

### R13. `Activity log: every AI generation visible to seller with timestamp`
- **Priority**: SHOULD
- **Milestone**: M3
- **Description**: Per-seller feed page. Rows: "Product Description generated for SKU-123 at 2026-05-12 14:32". Click row to see prompt + output. Aria wants this for trust + debugging.

## Dependencies (for T8)

1. **R3 (voice fingerprint) depends on R2 (upload samples)** — fingerprint is extracted from uploaded texts.
2. **R4 (generate description) depends on R3 (fingerprint)** — generation uses the fingerprint.
3. **R5 (prompt composer) blocks R6, R7, R11** — all generation types compose through the same prompt layer.
4. **R6 (ads) depends on R5 (prompt composer)** — ads reuse composer for structure.
5. **R10 (onboarding) depends on R1+R2+R4** — wizard walks the user through all three.

## Status changes (for T6)

- Mark **R1** as Accepted — Shopify OAuth working, contractor tested with test store.
- Mark **R2** as Accepted — upload UI + storage shipped.
- Mark **R4** as In Review — first generation end-to-end works but voice-quality needs Aria's subjective review before accepting.

## Expected frictions this product exposes

- **T3 (milestones)**: Aria expects "+ Add milestone" on the bar. Blocker — she'd probably work around via the terminal if she's tenacious.
- **T4 (quick-add)**: Aria wants priority at quick-add time — missing.
- **T5 (flesh-out)**: Aria's Phase 12.3 Q8: "no AI button anywhere visible… where is 'generate acceptance criteria from title'?" — will rate missing AI draft as major friction.
- **T5**: No user-story template — Aria used to write PRDs and will miss "As a X, I want Y so that Z" scaffolding.
- **T7 (graph)**: Aria's Q3 in Phase 12.3 was the most enthusiastic about graph view ("this is what I've been drawing in Mermaid"). Likely delight signal.
- **T7**: The orphan row will trigger her "debug overlay" complaint again.
- **T8 (dependencies)**: No drag-to-connect. Blocker. Aria is the persona MOST likely to attempt drag-to-connect because her mental model is graph-first.
- **T10 (share)**: Aria likes the shared view (Phase 12.3 Q6). Expect positive rating.
- **T11 (assign/comment)**: One contractor to assign to. Missing. Moderate friction.
- **T12 (export)**: Aria wants MCP access (Phase 12.3 Q8: "a MCP/API for me to query from Claude Desktop"). Missing. Major — will call out specifically.
- **T12**: Activity feed R13 mirrors her Phase 12.3 Q8 complaint. She'll bring this up.
