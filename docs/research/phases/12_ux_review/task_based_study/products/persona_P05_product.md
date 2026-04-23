# Product for P05 Diego (freelance mobile AI-assisted, Argentina) — FitFlow Mobile

## Why this product fits Diego

Diego is a freelance mobile developer in Buenos Aires, works in Swift (iOS) and Flutter (cross-platform), uses Cursor at 60–70% AI ratio. His clients are local agencies and small businesses; his workflow anchors on Figma frames for spec and Notion for acceptance criteria. A fitness-tracker mobile app for a local Buenos Aires gym chain client is a representative engagement — agency-delivered, iOS + Android, tight Figma-to-code loop, client redefines scope weekly.

## Product concept

**FitFlow Mobile** — native iOS + Android app for a Buenos Aires gym chain client ("Energia Gym", 4 locations). Members use the app to: (1) browse today's class schedule, (2) book a class slot, (3) check in via QR at the gym, (4) see their workout history and streak. Business goal: reduce no-shows (currently ~22%) by booking friction reduction and push reminders. Differentiator: offline-first — the Buenos Aires gym wifi is unreliable, so the app must work with a cached schedule and queue check-ins for sync. Diego is the sole developer; he ships iOS via Xcode, Android via Android Studio, designed in Figma by the agency's designer (Lucía).

## Project name (for T2)

`FitFlow Mobile — Energia Gym`

## Project description (for T2)

> iOS + Android app for Energia Gym members. Browse schedule, book classes, QR check-in, workout history. Offline-first because gym wifi is flaky.

## Milestones (for T3)

### M1: v1.0 Book-and-check-in (TestFlight beta)
- **Goal**: members can view this-week schedule, book a class, and check in via QR. iOS TestFlight + Android internal track only.
- **Target**: week 4

### M2: v1.1 Offline + history
- **Goal**: schedule cached locally; check-ins queue when offline and sync on reconnect; workout history tab.
- **Target**: week 6

### M3: v1.2 Push + App Store
- **Goal**: push reminders 2h before booked class; App Store + Play Store submission.
- **Target**: week 8

## Requirements (for T4 — quick-add batch, title only)

1. `User sees today's class schedule on home tab`
2. `User taps a class to see details (trainer, capacity, duration)`
3. `User books a class if capacity allows`
4. `User scans QR at gym to check in`

## Requirements (for T5 — flesh-out batch)

### R5. `Schedule syncs from backend API on app launch`
- **Priority**: MUST
- **Milestone**: M1
- **Description**: GET /api/schedule?week=current. Parse JSON, render in 7-day strip. Loading state for <500ms, error state on failure.

### R6. `Cache latest-known schedule locally for offline use`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Persist JSON to app storage (iOS: UserDefaults; Android: SharedPreferences). Serve from cache if network unavailable. Show "offline" banner.

### R7. `Queue check-in if offline, sync on reconnect`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: If QR scan succeeds but API call fails, store {classId, timestamp, memberId} in local queue. On network regained, POST each queued check-in to /api/checkin.

### R8. `Workout history tab with per-class timestamps`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: GET /api/history, render chronological list. Month picker at top. Streak badge if user checked in 3+ days this week.

### R9. `Push notification 2 hours before booked class`
- **Priority**: SHOULD
- **Milestone**: M3
- **Description**: Schedule local notification on booking success. Text: "Tu clase de {className} empieza en 2 horas." Cancel if user cancels booking.

### R10. `Deep link from push into class detail screen`
- **Priority**: COULD
- **Milestone**: M3
- **Description**: Tap on push opens app at class detail page. Handle cold-start and warm-start cases.

### R11. `App Store and Play Store submission with screenshots`
- **Priority**: MUST
- **Milestone**: M3
- **Description**: iOS: 3 screenshots per device size, app privacy manifest, review notes. Android: feature graphic, content rating, data-safety form.

## Dependencies (for T8)

1. **R3 (book class) depends on R2 (class detail)** — book button lives inside detail screen.
2. **R4 (check-in) depends on R3 (book)** — you can only check in to a class you've booked.
3. **R6 (cache) depends on R5 (sync API)** — cache stores what sync fetched.
4. **R7 (offline queue) depends on R4 (check-in)** — queue wraps the check-in POST.
5. **R10 (deep link) depends on R9 (push)** — push is what carries the deep link.

## Status changes (for T6)

- Mark **R1** as Accepted — schedule view shipped and designer-approved.
- Mark **R5** as Accepted — sync call works against staging API.
- Mark **R6** as In Review — offline cache implemented, waiting for Lucía (designer) to confirm the offline banner copy.

## Expected frictions this product exposes

- **T3 (milestones)**: Diego expects "Add milestone" — not present. Blocker.
- **T4 (quick-add)**: No platform tag (iOS/Android/Flutter) at quick-add — Diego flags this strongly in Phase 12.3 Q8.
- **T5 (flesh-out)**: No Figma embed field, no screenshot attachment — Diego's Phase 12.3 Q8 names this as primary gap.
- **T7 (graph)**: Diego said graph is "pretty but for a 15-screen mobile app, I don't need force-directed" — will rate it lukewarm.
- **T8 (dependencies)**: No drag-to-connect, no "+ add dependency" — blocker.
- **T11 (assign/comment)**: Diego would tag Lucía (designer) on R1, R6 — not possible. Major.
- **T12 (export)**: Diego would not use .cursorrules since his stack is Swift/Flutter, not web. Mismatch surfaces here.
