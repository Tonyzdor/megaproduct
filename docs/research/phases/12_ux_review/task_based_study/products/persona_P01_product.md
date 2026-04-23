# Product for P01 Alex (solo indie vibe-coder, California) — LingoDeck

## Why this product fits Alex

Alex builds small solo SaaS with Cursor (60–70% AI-generated code) on weekends, ships weekly, targets indie-hacker audiences. A spaced-repetition flashcard app for language learners is a classic indie-SaaS wedge: single-user core, clear feature surface, monetizable via freemium, and scoped small enough that one person + Cursor can ship it in 4–6 weeks. It's exactly the kind of product Alex has talked about on his Phase 4 persona sheet and matches his stack (React + Postgres + Stripe).

## Product concept

**LingoDeck** — spaced-repetition flashcard SaaS for language learners. Users import vocab lists (CSV, Anki export, or a URL to a word-list site), and LingoDeck auto-generates example sentences via GPT-4o-mini, tags cards by difficulty, and schedules daily review sessions using the SM-2 algorithm. The differentiator vs Anki is the AI-generated context sentences and a mobile-first review UI — the wedge is "Anki is ugly and empty; LingoDeck gives you sentences, audio, and streaks out of the box." Target users: self-directed language learners on Reddit r/languagelearning and Duolingo-dropouts. Pricing: free tier 50 cards/day, $5/mo for unlimited + AI sentence generation.

## Project name (for T2)

`LingoDeck`

## Project description (for T2)

> Spaced-repetition flashcards with AI-generated example sentences. Import vocab, review daily, learn faster than Anki.

## Milestones (for T3)

### M1: v0.1 Core loop (MVP)
- **Goal**: a user can sign up, import a 50-word CSV, review cards with SR scheduling, see streak. No AI, no payments.
- **Target**: week 3

### M2: v0.2 AI sentences + mobile
- **Goal**: GPT-4o-mini generates example sentences on card creation; responsive mobile review UI; streak notifications.
- **Target**: week 5

### M3: v0.3 Monetization
- **Goal**: free/paid tiers via Stripe; $5/mo unlocks unlimited cards + unlimited AI sentences.
- **Target**: week 7

## Requirements (for T4 — quick-add batch, title only)

1. `User can sign up with Google OAuth`
2. `User can import vocab CSV (word, translation columns)`
3. `User can review a deck card-by-card`
4. `SR scheduler computes next-review-at based on SM-2 rating 0-5`

## Requirements (for T5 — flesh-out batch)

### R5. `GPT-4o-mini generates an example sentence per card on import`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: On card create, call OpenAI with the target word + target language; store the generated sentence on the card. Fallback to empty string on API failure.

### R6. `Mobile-responsive review screen with big tap buttons`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: The review screen must be one-handed usable on iPhone SE viewport. Three large action buttons: Again / Hard / Easy. No hover states.

### R7. `Streak counter resets if user skips a day`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: Daily streak increments on first review of the day in UTC. Missed day = streak goes to 0. Show current streak in header.

### R8. `Stripe subscription checkout for $5/mo Pro tier`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Stripe Checkout session on "Upgrade" button; webhook updates user.tier to "pro" on checkout.session.completed; grace period 3 days on payment failure.

### R9. `Free tier limit: 50 new cards/day; Pro unlimited`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: Enforce daily-new-cards cap on free tier. Server-side check. Paywall modal appears on 51st card of the day with "Upgrade for unlimited" CTA.

### R10. `Push notification at 8pm local time if daily review is pending`
- **Priority**: COULD
- **Milestone**: M3
- **Description**: Web Push subscription during onboarding. Worker runs hourly and sends push to users whose review queue is non-empty and who haven't reviewed today.

### R11. `Audio playback of example sentence via browser TTS`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: Use Web Speech API SpeechSynthesis on click of the speaker icon next to a sentence. No server-side audio files.

### R12. `Export deck to Anki .apkg format`
- **Priority**: WONT
- **Milestone**: M3
- **Description**: Explicitly out of scope for v0.3 — keep users on platform; revisit post-launch.

## Dependencies (for T8)

1. **R3 (review card) depends on R2 (import CSV)** — can't review what you haven't imported.
2. **R4 (SR scheduler) depends on R3 (review)** — scheduler consumes rating from review action.
3. **R5 (AI sentences) depends on R2 (import CSV)** — AI fires on card-create, which happens during import.
4. **R6 (mobile UI) depends on R3 (review)** — mobile UI is the review screen re-skinned.
5. **R9 (free tier cap) depends on R8 (Stripe)** — cap only matters when Pro upgrade exists.

## Status changes (for T6)

- Mark **R1** as Accepted — OAuth scaffolded with next-auth, working in dev.
- Mark **R3** as Accepted — card review loop shipped, tested against 20 test cards.
- Mark **R5** as In Review — AI generation works but Alex wants a teammate to validate the prompt quality.

## Expected frictions this product exposes

- **T3 (milestones)**: Alex expects a clear "Add milestone" button; the app only offers API-level milestone creation. Blocker for add-milestone step.
- **T4 (quick-add)**: Alex wants to set priority + milestone at quick-add time; app only accepts title.
- **T5 (flesh-out)**: No description template, no "acceptance criteria" field, no AI-draft button on the description textarea.
- **T8 (dependencies)**: Alex expects drag-to-connect in graph view or "+ add dependency" button in detail pane — neither exists. Blocker.
- **T11 (assign/comment)**: Alex is solo so he'd skip this one but note absence.
- **T12 (export)**: Alex would try export to .cursorrules — that one works — but CLI is mentioned nowhere in UI.
