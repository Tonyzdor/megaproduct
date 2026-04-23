# Product for P09 Raj (contract→team lead, India) — TenantHub

## Why this product fits Raj

Raj runs a 3-person contract shop in Bangalore (himself + 2 offshore contractors). He takes fixed-price B2B projects, often for Indian SMBs who don't have technical teams. His pain in Phase 12.3 Q8: distributed 3-person workflow, Slack + Google Sheets + offshore guys committing things nobody asked for. A property management portal for small Indian landlords is a canonical engagement shape — web + simple mobile, 2–3 month build, client is non-technical, requires bilingual UI, runs on a tight budget.

## Product concept

**TenantHub** — web portal + mobile-responsive view for small Indian landlords (10–50 units) to manage rent collection, tenant complaints, and maintenance requests. Target customer: a Bangalore landlord with a 20-flat property who currently runs everything on WhatsApp and a ledger notebook. Differentiator vs larger players (RentRight, NoBroker Pay): Hindi + Tamil + English UI, UPI-first rent collection (Razorpay), and simple enough that a 60-year-old landlord can onboard without training. Pricing: ₹500/mo flat for up to 30 units, ₹1500/mo for 100 units. Raj's team ships it under a fixed-price ₹8L contract over 10 weeks.

## Project name (for T2)

`TenantHub`

## Project description (for T2)

> Property management portal for Indian landlords with 10–50 units. Rent collection via UPI, maintenance ticket tracking, tenant messaging. Hindi/Tamil/English UI.

## Milestones (for T3)

### M1: v1 Rent collection MVP
- **Goal**: landlord can add units, add tenants, invoice rent, accept UPI payment via Razorpay. Single language (English) first cut.
- **Target**: week 4

### M2: v1.1 Maintenance + bilingual
- **Goal**: tenants file maintenance tickets; landlord assigns/resolves; UI available in Hindi + Tamil.
- **Target**: week 7

### M3: v1.2 Launch
- **Goal**: production deploy, customer onboarding for first 3 paying landlords, SLAs for payment failures.
- **Target**: week 10

## Requirements (for T4 — quick-add batch, title only)

1. `Landlord signs up with phone OTP`
2. `Landlord adds a property with address and unit count`
3. `Landlord adds tenants per unit with phone + rent amount`
4. `System sends monthly UPI rent invoice via Razorpay link`

## Requirements (for T5 — flesh-out batch)

### R5. `Tenant pays via UPI link; system records payment status`
- **Priority**: MUST
- **Milestone**: M1
- **Description**: Razorpay webhook on payment.captured updates Invoice.status = paid. SMS receipt to tenant. Dashboard widget shows "paid / pending / overdue" split.

### R6. `Tenant files maintenance ticket with photo upload`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Tenant opens /tickets/new from SMS link, uploads up to 3 photos, writes issue description. Ticket created with status=open. Landlord notified via SMS.

### R7. `Landlord assigns ticket to a contractor (plumber, electrician)`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: Landlord opens ticket, picks contractor from saved list (add new on the fly). Contractor gets SMS with ticket link; can mark resolved.

### R8. `Bilingual UI: Hindi, Tamil, English switcher in header`
- **Priority**: MUST
- **Milestone**: M2
- **Description**: next-intl with 3 locales. Strings externalized to messages/{locale}.json. Default locale detected from Accept-Language header; override via header dropdown persisted in cookie.

### R9. `Dashboard analytics: this-month collection %, overdue count`
- **Priority**: SHOULD
- **Milestone**: M1
- **Description**: Aggregation query on Invoice table for current month. Cards at top of landlord dashboard: "Collected ₹X / ₹Y", "Overdue: N tenants". Click-through to filtered tenant list.

### R10. `Tenant complaint thread with landlord reply`
- **Priority**: SHOULD
- **Milestone**: M2
- **Description**: Each ticket has a thread. Landlord + tenant + contractor can post messages. SMS notification on new message to other parties.

### R11. `Export rent ledger as PDF for tax filing`
- **Priority**: COULD
- **Milestone**: M3
- **Description**: Landlord clicks "Download ledger" → PDF with all invoices for selected financial year. Format matches Indian tax filing requirements (GST, TDS columns if applicable).

### R12. `Multi-tenant: one landlord account sees only their properties`
- **Priority**: MUST
- **Milestone**: M1
- **Description**: Row-level isolation on all queries. Middleware injects landlord_id filter. Write integration tests that landlord A cannot fetch landlord B's data.

## Dependencies (for T8)

1. **R3 (add tenant) depends on R2 (add property)** — tenant belongs to a unit belongs to a property.
2. **R4 (send invoice) depends on R3 (tenant exists)** — invoice has tenant_id.
3. **R5 (record payment) depends on R4 (invoice)** — payment attaches to an invoice.
4. **R7 (assign contractor) depends on R6 (ticket exists)** — can't assign a ticket that wasn't filed.
5. **R9 (dashboard) depends on R5 (payment data)** — collection % requires paid/unpaid counts.

## Status changes (for T6)

- Mark **R1** as Accepted — phone OTP shipped, contractor Amit tested end-to-end.
- Mark **R12** as Accepted — multi-tenant isolation validated with integration tests.
- Mark **R5** as In Review — payment webhook works in Razorpay sandbox; Raj wants to review before prod.

## Expected frictions this product exposes

- **T3 (milestones)**: No "Add milestone" button visible. Blocker, but Raj is patient enough to probe API via the terminal.
- **T4 (quick-add)**: Default milestone = v0; Raj explicitly calls this out in Phase 12.3 Q4 as a silent mistake risk.
- **T5 (flesh-out)**: No assignee field — Raj's #1 request in Phase 12.3 Q8. Major friction.
- **T7 (graph)**: Raj rates graph as "secondary, maybe weekly for big-picture" — won't be primary view.
- **T8 (dependencies)**: No "+ add dependency" control. Blocker.
- **T11 (assign + comment)**: His top-missing feature list in Phase 12.3 Q8 is literally "assignee + comments + activity log". Expected 5/5 friction.
- **T12 (export)**: Raj would expect a "push to Linear" or "generate invoice" export — neither exists. .cursorrules + CLAUDE.md don't match his stack.
