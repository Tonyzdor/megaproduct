# Product Requirements Document — Run 3 (Freelancer Edition)

**Version**: Run 3 / v0
**Date**: 2026-04-15
**Framing**: Narrow freelancer scope protection. Smaller product, different distribution.

## Executive Summary

**megaProduct (Freelance Edition)** — scope protection tool для AI-coding freelancers. **Client-signed baseline lock** + **client portal** + **scope-diff proof** help freelancers protect margin when clients (or AI) creep scope.

**Key differentiator vs Run 1/2**: **dual-lock** (client signs baseline AND freelancer locks internal AI scope). **Ties scope → billing** via integration с invoicing tools.

**Smaller MVP** (7 stories), higher per-user WTP in segment ($25/mo median), TAM smaller (est. ~200K AI-using freelancers globally based on r/freelance + Upwork data).

## Target segment

AI-using freelancers (Upwork, Fiverr, direct-client consulting, agency subcontractors).

## JTBDs (narrow)

1. **JTBD-R3-1**: When I sign a contract with a client, I want a scope-locked baseline document that client signed, so that scope changes require explicit re-approval (and re-quote).
2. **JTBD-R3-2**: When my AI adds unrequested features, I want to detect it before delivery, so I don't deliver more than contracted.
3. **JTBD-R3-3**: When client requests change, I want a one-click scope-diff PDF showing what is new/changed, with proposed quote, so negotiation is factual не emotional.

## User stories (7)

### US-R3-1 Baseline creation
As a freelancer, I paste a client's project spec / email / brief into megaProduct, system extracts requirements (Document Mode, AI-assisted).
- AC: ≥60% auto-extraction accuracy on typical client brief.

### US-R3-2 Client sign-off on baseline
As a freelancer, I generate public "baseline review" link, send to client. Client reviews, clicks "Approve", baseline is cryptographically locked (hash stored).
- AC: Client sees clear list of requirements, one-click approve. Hash + approval timestamp recorded.

### US-R3-3 Dual-lock
As a freelancer, locked baseline also generates internal enforcement (Claude Code hooks) preventing AI from out-of-scope.
- AC: Hook-config auto-generates from locked baseline.

### US-R3-4 Scope-change detection
As a freelancer working, if client emails "can you also add X?", I can paste to megaProduct. System compares to locked baseline, shows diff.
- AC: New items ≥80% accurately flagged as "out of baseline".

### US-R3-5 Scope-diff PDF export
As a freelancer, I generate a professional PDF: "Original baseline (signed MM/DD). Client's new request. Additional scope: [items]. Proposed additional fee: $X (editable)."
- AC: PDF export in <5 sec. Branded minimal; freelancer name + logo.

### US-R3-6 Client portal (enhanced Guest Link)
As a freelancer, client sees a polished portal showing locked scope + progress status + change requests log.
- AC: Mobile-friendly. Clean. Freelancer-branded.

### US-R3-7 Invoicing integration
As a freelancer, when client approves a scope-change quote, integration creates invoice in Bonsai / FreshBooks / Stripe.
- AC: One-click invoice creation with scope-change items pre-populated.

## Out of scope (Run 3)

- Graph visualization — не valuable for freelancer segment
- Team workspaces — freelancer = solo
- Audit trail beyond client-approval history — overkill
- MCP integration — some freelancers use, but not must-have (H9 less for this segment)
- Multiple projects at scale — Pro tier limits 10 active

## Pricing

- **Free**: 1 baseline per month, 1 client portal, core features limited
- **Pro $25/mo**: 10 concurrent projects, full features + invoicing integrations
- **Pro+ $45/mo**: 30 concurrent + white-label portal + team collaboration (2 seats)

No enterprise tier (Run 3 is PLG-pure segment).

## Positioning

**Tagline**: "Don't work for free. Lock scope with your client before AI lets it drift."

**Secondary**: "Freelance contract protection for the AI-coding era."

## GTM

- Primary: r/freelance, r/forhire, Upwork community, Indie Hackers
- Viral loop: client uses portal → sees megaProduct — potentially signs up self (though H-r3-6 inconclusive)
- Referral program: freelancer refers another freelancer — both get discount
- Content: "How I saved $800 in scope creep" — freelancer case studies

## Success metrics

| Metric | 6 months |
|--------|----------|
| Freelancer sign-ups | 500+ |
| Paying Pro users | 50+ |
| MRR | $1,500+ (50 × $25) |
| Scope-diff PDFs generated per user/month | ≥2 |
| Client portal views per project | ≥10 avg |
| NPS | ≥50 (narrower product, higher satisfaction expected) |

## Architecture (lean)

- Simpler than Run 1/2 — no teams, lighter audit
- Client portal = emphasized version of Run 1 Guest Link
- Invoicing integrations = NEW (no Run 1/2 parallel)
- Hook-gen — reuses Run 1 infra

## Timeline

- Week 1-2: Data layer + baseline creation + Document Mode AI-extraction
- Week 3: Client portal + sign-off flow
- Week 4: Scope-change detection + diff PDF export
- Week 5: Hook-gen (Claude Code + Cursor) + invoice integrations
- Week 6: Polish + Product Hunt launch

6-week MVP — smallest of the three runs.

## Risks (Run 3 specific)

- **FR3-1**: Client unwilling to "sign" scope digitally (F1-adjacent for this segment)
  - Mitigation: baseline creation can be proof-of-delivery, не require client click
- **FR3-2**: AI-extraction accuracy low → freelancer does manual anyway
  - Mitigation: "pin to edit" mode — AI extracts, freelancer cleans in 2 min
- **FR3-3**: Invoicing integration breaks frequently (Bonsai, FreshBooks APIs change)
  - Mitigation: 2 integrations in MVP, plus generic "export CSV for invoicing" fallback
- **FR3-4**: Segment too narrow to scale past $10K MRR
  - Mitigation: ready to broaden to "solo indie + freelancer" (Run 1 overlap)

## Comparison с Run 1 and 2

| Dim | Run 1 | Run 2 | Run 3 |
|-----|-------|-------|-------|
| Segment | Solo indies | Teams 2-10 | Freelancers |
| Primary JTBD | Scope drift prevention (graph + enforcement) | Enforcement + audit | Client baseline lock + proof |
| Pricing | $10 Pro | $50/user team | $25 freelance |
| MVP size | 10 stories | 10 stories | 7 stories (smaller) |
| Time to ship | 10 weeks | 12 weeks | 6 weeks |
| Graph | Hero | Hidden | Absent |
| Client portal | Minor (Guest Link) | Absent | PRIMARY (branded) |
| Invoicing | Absent | Absent | PRIMARY integration |

## Status

Run 3 draft complete. Proceed to consolidation (Stage D of META_PLAN).
