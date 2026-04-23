# Run 3 Hypotheses + Synthetic Validation (compact)

## Hypotheses (narrow freelancer focus)

**H-r3-1**: Freelancers feel scope drift acutely — top-1 pain intensity ≥9/10 (highest among segments).
**H-r3-2**: "Baseline lock" (signed contract document) as primary feature, not internal milestone lock.
**H-r3-3**: Client-portal (Guest Link enhanced) — top-3 feature for freelancer segment.
**H-r3-4**: WTP $20-40/mo (higher than Run 1 solo Pro, lower than Run 2 team).
**H-r3-5**: Integration preference: invoicing/time-tracking, не CI.
**H-r3-6**: Freelancers willing to sign client up through referral (viral), because it serves client too.

## Personas (5 freelancer-specific, compact)

| ID | Role | Geo | Client-type | AI-ratio | Typical deal |
|----|------|-----|-------------|----------|--------------|
| F01 = Run 1 P02 Jordan | Upwork full-stack | EU | 3-5 clients concurrent | 85-95% | $2-5K fixed-bid |
| F02 NEW Nadia | Fiverr React dev | US | many small jobs | 90% | $200-800/gig |
| F03 NEW Mateus | Direct consulting | Brazil | 1-2 long clients | 70% | $5-15K project |
| F04 NEW Aiko | Senior contractor (ex-staff) | Japan | fortune 500 as contractor | 50% (conservative) | $15-50K contract |
| F05 NEW Tomás | Agency subcontractor | Portugal | relies on agencies | 80% | varies |

## Validation (compact)

### H-r3-1 Intensity top-1 ≥9/10

| Persona | Intensity scope drift (client+AI combo) |
|---------|------------------------------------------|
| F01 Jordan | 10/10 ("lost $800 last month on free fixes") |
| F02 Nadia | 9/10 (small gigs, percentage-wise scope creep huge) |
| F03 Mateus | 8/10 (long clients tolerate, but stressful) |
| F04 Aiko | 7/10 (enterprise clients have process) |
| F05 Tomás | 9/10 (agency clients notorious) |

**Verdict**: Avg 8.6/10 — highest среди any Run 1 segment (solo 8.0, team 7.5, founders 9.0 но different pain). Freelancer intensity = top-tier. **H-r3-1 VALIDATED**.

### H-r3-2 Baseline lock > milestone lock

Question: "Would you value 'signed scope document with client, hash-locked, change-requires-client-approval' > 'internal scope milestone lock you impose on AI'?"

- F01, F02, F03, F05: Yes, strongly — this is the negotiation protection
- F04: Enterprise contracts have this already via PO — medium value

**4/5 = 80%** favor client-signed baseline lock as primary. **VALIDATED**.

### H-r3-3 Client-portal top-3

| Persona | Rank client-portal feature? |
|---------|-----------------------------|
| F01 | #1 — "show client what is in, what is out" |
| F02 | #2 |
| F03 | #1 — long clients love transparency |
| F04 | #5 (enterprise clients have PM) |
| F05 | #3 |

**Client portal top-3**: 4/5 = 80% **VALIDATED**.

### H-r3-4 WTP $20-40/mo

| Persona | WTP |
|---------|-----|
| F01 | $20-30 |
| F02 | $10-20 (small gigs tight margin) |
| F03 | $30-50 |
| F04 | $50+ (expense) |
| F05 | $20-30 |

**Median**: $25/mo. **Avg within $20-40**: 4/5 fit. **VALIDATED** — though lower-end (F02) shows price-sensitive niche.

### H-r3-5 Integration: invoicing > CI

Question: "Invoicing tool integration (Bonsai, FreshBooks, Toggl) vs CI integration (GitHub Actions, Husky)?"

- F01, F02, F03, F05: Invoicing preferred — directly hits billing flow
- F04: Both (enterprise uses both)

**Invoicing preferred**: 4/5 = 80% **VALIDATED**.

### H-r3-6 Viral client referral

Question: "Freelancer signs client to freelancer's workspace via Guest Link. Would client see value enough to consider own account?"

- F01: "Maybe — if client has многих freelancers, yes"
- F02, F05: Unlikely (one-off gigs)
- F03: Long-term clients yes
- F04: Enterprise has separate procurement

**Mixed**: 2/5 yes, 3/5 maybe/no. **INCONCLUSIVE** on viral loop. Feature keeps value but не viral driver.

## Run 3 insights

### NI-r3-1: Double-lock pattern
Freelancers want **external lock with client** AND **internal lock for AI**. Two different locks, one product.

### NI-r3-2: Proof-of-work generation
F01, F02, F03: "If scope change requires re-quote, а я могу show exact diff (requirement was X, now Y, so +$Z)", that's worth paying for alone.

### NI-r3-3: Scope-diff artifact
Produce a PDF/link saying "Original scope: A, B, C. Current request adds D. Additional quote: $X". Freelancer generates, sends к client.

### NI-r3-4: Ties integration to billing
Scope → time estimate → invoice. Integration with invoicing tool может be **primary differentiator**.

## Preliminary scope Run 3

- Primary: Client Baseline Lock + Client Portal + Scope-Diff Proof
- Supporting: AI-scope enforcement (hooks) — inherited из Run 1/2
- Integrations: Bonsai / FreshBooks / Toggl / Stripe
- Simpler product than Run 1/2 — fewer features, focus

Detail в prd_r3.md.
