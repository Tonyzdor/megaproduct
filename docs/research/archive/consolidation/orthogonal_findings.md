# Orthogonal Findings — Different but All Valid

Findings where 3 runs diverge, but no run is "wrong" — they reflect **genuinely different customer segments** or **different product variations**.

## OF-1: Target segment split (three candidates)

| Run | Primary segment | Pain intensity | WTP range | TAM estimate |
|-----|----------------|----------------|-----------|--------------|
| Run 1 | Solo vibe-coder (indie) | 8/10 | $5-30/mo | 500K+ |
| Run 2 | Teams 2-10 | 7.5/10 (lower per-person but higher collective) | $30-100/user/mo | ~50K teams |
| Run 3 | AI-freelancer | 8.6/10 (highest!) | $20-40/mo | ~200K |

**No winner — все valid.** Intensity × WTP × TAM yields different LTV/CAC equations:
- Solo: low ARPU, high volume
- Team: high ARPU, medium volume
- Freelancer: medium ARPU, medium volume

**Consolidation decision**: MVP **launches for solo/freelancer overlap** (они have 70%+ feature overlap). Team tier = v1.5 release. Freelancer specialization (invoicing, baseline-signing) = tier option on top of core.

## OF-2: Client-visibility feature — three postures

- Run 1: Minor (Guest Link is simple read-only)
- Run 2: Absent (team-internal product)
- Run 3: Primary (client portal + cryptographic baseline)

**All valid for their segment.** Freelancer positioning needs это as hero feature; team leads don't care.

**Consolidation**: Core MVP includes **Guest Link** (Run 1-style). Freelancer-specific enhancements (branded portal, sign-off hash) — optional tier or addon.

## OF-3: Price point — three reasonable slots

- Run 1: $10/mo Pro (solo)
- Run 2: $50/user/mo team
- Run 3: $25/mo freelancer Pro

**All validated within their segment.** No single "right" price — it's segment-dependent.

**Consolidation**: Tiered launch pricing:
- Free: individual, 1 project, 30 reqs
- **Pro $15/mo** (solo+freelancer consolidation — +$5 vs Run 1 accommodates freelancer features)
- **Pro+ $35/mo** (adds client portal branded + integrations) — serves power freelancers
- **Team $50/user/mo** (≥3 users) — v1.5 release, MVP signals availability

## OF-4: Integration priorities differ

- Run 1: Claude Code + Cursor (AI-tool integrations)
- Run 2: Husky, GitHub Actions, pre-commit, lefthook (CI ecosystem)
- Run 3: Bonsai, FreshBooks, Stripe, Toggl (billing/invoicing)

**All valid.** Different segments live в different ecosystems.

**Consolidation**:
- MVP ships: Claude Code MCP + Cursor rules (Run 1 baseline, covers 80% of users)
- v1.5: Husky + GitHub Actions (opens team tier)
- v2: Invoicing integrations (opens freelancer power-features)

## OF-5: Onboarding mental model

- Run 1: Demo project → signup → clone or blank
- Run 2: Workspace creation (team-centered)
- Run 3: Import client brief → AI extracts → baseline ready

**All have merit.** Depends on who's landing.

**Consolidation**: MVP landing with **persona-selector on first signup**:
- "Are you: [Solo indie] / [Freelancer with clients] / [Team lead]?"
- Tailored onboarding per path (demo project / import brief / workspace creation)

## OF-6: Positioning/tagline

- Run 1: "Lock your scope. Your AI assistant honors it."
- Run 2: "Enforcement for AI-assisted teams."
- Run 3: "Don't work for free. Lock scope with your client."

**All resonate, different audiences.**

**Consolidation**: Primary umbrella tagline (segment-neutral), с variation на landing based on persona selector:
- Primary: **"Lock the scope. Your AI honors it."** (Run 1 baseline, broadest)
- Freelancer variant: "... and your client agrees before creep."
- Team variant: "... across your whole team."

## OF-7: Speed-to-market estimates

- Run 1: 10 weeks
- Run 2: 12 weeks (team features)
- Run 3: 6 weeks (smallest scope)

**Orthogonal by implementation burden.**

**Consolidation ships**: 8-10 weeks (consolidated solo/freelancer MVP), team edition as v1.5 in +4 weeks.

---

## Decision framework

For orthogonal findings, we need **multi-product or tiered approach**:

1. **Single codebase**, tiered delivery:
   - Core = RF-1..RF-10 (all segments)
   - Segment-specific overlays = Pro features (freelancer invoicing, team audit)

2. **Persona selector** at signup routes to optimal onboarding flow

3. **Staged feature release**:
   - MVP = solo + freelancer overlap
   - v1.5 = team tier + CI integrations
   - v2 = specialized tooling per segment

4. **Pricing tiers** accommodate 3 segments:
   - Free → Pro ($15) → Pro+ ($35) → Team ($50/user)

This approach captures orthogonal findings as **product variation**, не as "3 separate products" or "one product for only 1 segment."

---

## Summary tables

### Robust vs Fragile vs Orthogonal распределение

| Item | Classification |
|------|----------------|
| Scope drift pain | Robust (RF-1) |
| Prompts fail | Robust (RF-2) |
| Hook-gen | Robust (RF-3) |
| Hard cap | Robust (RF-4) |
| Multi-export | Robust (RF-5) |
| MCP | Robust (RF-6) |
| Context preservation | Robust (RF-9) |
| Positioning theme "scope protection" | Robust (RF-7) |
| Adaptive UI (list primary) | Robust (RF-8) |
| Graph as primary | Fragile (FF-1) |
| Team workspaces | Fragile (FF-2) |
| Invoicing integration | Fragile (FF-3) |
| Client-cryptographic-baseline | Fragile (FF-4) |
| Compliance-adjacent segment | Fragile (FF-5) |
| Target segment | Orthogonal (OF-1) |
| Client-visibility posture | Orthogonal (OF-2) |
| Price tier | Orthogonal (OF-3) |
| Integration priority | Orthogonal (OF-4) |
| Onboarding mental model | Orthogonal (OF-5) |
| Tagline variation | Orthogonal (OF-6) |
