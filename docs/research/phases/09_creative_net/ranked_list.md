# Ranked List — Creative Net output for Phase 10 PRD

Все solutions + refinements after Creative Net debate. **Ranked by impact on MVP success criteria** (PMF signals, F-mitigation, differentiator).

---

## MUST include в MVP (P1 priority)

| # | Feature / Refinement | Source | Rationale |
|---|----------------------|--------|-----------|
| 1 | **Tagline**: "Lock your scope. Your AI assistant honors it." | Topic A | Core messaging + strongest signal resonance |
| 2 | **Hard cap default = 3** (not 5) | Topic B refinement | Forces discipline; more conservative |
| 3 | **Hard cap badge "X of 3 max (can change)"** always visible | Topic B | Awareness without pressure |
| 4 | **Force trade-off UI**: modal first time, then inline disabled state | Topic B + O6 | Avoid modal fatigue |
| 5 | **MCP-proposed → pending default + batch swipe review** | Topic C | Anti-accumulation + F14 mitigation |
| 6 | **Pending auto-archive после 14 days → rejected** | Topic C | Badge spam prevention |
| 7 | **Demo mode landing → 10-sec tour → clone/blank CTA** | Topic D | Try-before-signup |
| 8 | **Hook-gen hero feature + beta badge + graceful fallback to manual export** | Topic E | Differentiator + honest + safe |
| 9 | **Desktop-optimized main app; Guest Link mobile-friendly** | Topic F | Pragmatic split |
| 10 | **Version history: icon+count badge → modal (read-only MVP)** | Topic G | Progressive disclosure |

## SHOULD include (P2 — если bandwidth позволяет)

| # | Feature | Source | Rationale |
|---|---------|--------|-----------|
| 11 | **Secondary tagline** for devtools sub-audience: "AI-native requirements enforcement" | Topic A variant | Positioning extensibility |
| 12 | **Hook-gen success telemetry** (internal metric) | Topic E | Data for beta→GA gate |
| 13 | **Guest Link revoke button** prominently visible | O5 | Shared-accidentally mitigation |
| 14 | **Review swipe shortcuts** (K=keep, S=skip, R=reject keyboard) | Topic C extension | Power-user flow |

## COULD include (P3 — v1.5 candidates, post-MVP monitoring)

| # | Feature | Source | Rationale |
|---|---------|--------|-----------|
| 15 | **Template library starter kit** | Topic D | After usage data |
| 16 | **"Enforce" tagline A/B test** | Topic A alt | v1.5 experiment |
| 17 | **Revert-to-version button** | Topic G, O3 | User request validation |

## WON'T (v2+ deferred per non_goals.md)

- AI auto-accept rules (Topic C D4)
- Mobile companion app (per Topic F)
- Session-aware MCP suggestion merging (O4) — include basic note in PRD
- Cost-budget hard cap instead of count (SCAMPER v2)
- BDD-inverse workflow (SCAMPER v2)

## Open items для Phase 10 PRD explicit acceptance criteria

- **O4**: AI suggestions scope per-session; multi-session merge = manual action.
- **O5**: Guest Link default expires_at = null (permanent); user-configurable. Revoke button visible.
- **O6**: Force trade-off UX — modal once per session, then inline disabled.
- **O3**: No revert in MVP; state this explicitly.
- **O2**: Beta flag persists до 97%+ success rate sustained 2 weeks.
- **O1**: Default hard_cap_default = 3, user-configurable per milestone.

---

## Updated MVP scope (consolidated)

Original scope from `mvp_scope.md` — 7 core features. Creative Net refined без добавления new features (respects scope discipline per F14). Only **refinements within existing features**:

### Feature 1 (Locked scope + hard cap) — refined
- Default cap = 3 (was 5)
- Badge visible "X of 3 max"
- Force trade-off modal once, then inline disabled
- Milestone lock → enforcement active

### Feature 2 (Hook-gen) — refined
- Beta badge с disclosure
- Graceful fallback → manual CLAUDE.md export
- Success telemetry internal
- Hero on landing page

### Feature 3 (Adaptive UI) — refined
- Default view: list (per ADR-004)
- Version history: icon+count badge → modal
- Hard cap badge prominently placed
- Main app desktop-optimized

### Feature 4 (Multi-export) — unchanged
- Plus: auto-fallback destination для Feature 2 beta failures

### Feature 5 (MCP) — refined
- AiSuggestion default status = pending
- Batch swipe review UI
- Auto-archive @ 14 days
- Keyboard shortcuts K/S/R

### Feature 6 (Guest Link) — refined
- Mobile-friendly view (MUST)
- Default expires = null (permanent)
- Revoke button visible

### Feature 7 (Demo mode + tutorial) — refined
- 10-second animated tour
- Two post-tour paths: "clone demo" or "start blank"

---

## Success metrics updates (from Creative Net)

Added/refined:

- **Hook-gen success rate**: track internally, target ≥95% for GA graduation (remove beta)
- **Demo mode → signup conversion**: target ≥10%
- **Swipe review engagement**: target ≥70% of pending suggestions получают verdict в 14 days

(Baseline metrics from mvp_scope.md stay — activation, retention, NPS, Free→Pro conversion, etc.)
