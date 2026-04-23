# Cross-critique & Dissents (Phase 9, Run 1)

Key disagreements surfaced during debate. Some resolved in Decision, some flagged как open items for Phase 10.

---

## Resolved dissents

### D1 (Topic A): "Lock" negative connotation (Skeptic) vs familiar devtools term (UX)
- Resolution: keep "Lock" — devtools context positive (lock file, lock version).
- But retain "Enforce" as fallback test post-launch.

### D2 (Topic B): Badge creates cap-filling behavior (Skeptic)
- Resolution: phrasing "X of Y max" not "X/Y". Plus default cap 3 (not 5) — smaller forces discipline.

### D3 (Topic C): Review fatigue с pending accumulation (Skeptic)
- Resolution: auto-archive после 14 days + batch swipe UI.

### D4 (Topic E): Beta flag may lose trust (User)
- Resolution: explicit honesty "95% works, 1-click fallback".

### D5 (Topic F): Non-tech founders on mobile (Skeptic)
- Resolution: Guest Link mobile-friendly (external viewers); main app responsive-only.

---

## Open dissents — для Phase 10 PRD

### O1: Hard cap default — 3 vs 5?
- **Sides**: Creative Net consensus на 3. But synthetic panel H6 was not size-specific. Could be post-launch tuning.
- **Action**: default 3 в launch, monitor: if users mostly hit 3 → consider increase; if comfortable → stays.

### O2: MCP beta flag positioning
- **Sides**: CMO wants hero feature; Dev wants honest beta. Resolved к "both" (hero + beta badge), но some future tension может be "beta" erodes trust over time.
- **Action**: remove beta flag when hook-gen success rate ≥97% sustained 2 weeks. Tracked internally.

### O3: Версионирование — revert button в MVP?
- **Creative Net decision**: no revert. User wants sometimes (particular P04 Kim, senior mentor).
- **Action**: log as v2 enhancement. Feature request collect-post-launch.

### O4: AI-auto-suggestions per session vs across sessions
- **Dev raised**: if MCP agent suggests 5 reqs in session-1, and session-2 suggests 3 more — do they merge or stay separate?
- **No resolution** в Creative Net — need Phase 10 PRD to specify.
- **Action**: **Phase 10 must include acceptance criterion**: "AI-suggested reqs scope per agent-session; multi-session merge requires user action (not auto)."

### O5: Guest Link — expire default
- **Creative Net не раскрыл**: default expires_at = null (permanent) или e.g., 30 days?
- **Action**: default permanent (simpler); user can set expiry in settings. Risk — links shared accidentally. Mitigate: revoke button visible.

### O6: How strict is "force trade-off"?
- **Skeptic**: "Are we going to show modal 'Remove one to add one' on every incrementing attempt при 3/3? User may hate."
- **UX**: "Modal only first time; after dismissed → inline hint '3/3 max' greyed-out disabled add-button."
- **Action**: **accept UX's variation**. Add to PRD.

---

## Cross-critique patterns (meta)

**Skeptic's role was productive**: caught 4 of 7 topics (D1, D2, D3, O6). Skeptic-persona genuinely surfaced issues vs. yes-man echo chamber.

**User persona (P01 Alex)** grounded 5/7 decisions — "In my workflow X would/wouldn't make sense". Prevented ivory-tower design.

**CTO's feasibility lens**: critical in Topic C (state explosion pending reqs), Topic F (mobile cost), Topic G (render cost).

**Dev + CTO** sometimes agreed with **CMO's bold choices** when data-small (Topic E hero hook-gen despite beta).

**Consensus rare but meaningful**:
- Topic A tagline → unanimous #1
- Topic E hook-gen → unanimous hero (с beta disclosure)
- Topic F main-app desktop, Guest mobile → unanimous

---

## Ideas raised but deferred (v2/v3 queue)

| Idea | Source topic | Reason deferred |
|------|--------------|----------------|
| AI auto-accept rules ("trust агент for type=functional") | Topic C | Complexity, post-PMF |
| Mobile companion app | Topic F | Scope per ADR-005 |
| Requirement templates library | Topic D | v2, post-MVP usage data |
| Revert-to-version button | Topic G, O3 | v2 per data model |
| Session-aware MCP suggestion merging | Topic C, O4 | Needs further design |
| "Enforce" tagline A/B test | Topic A | v1.5 experimentation |
