# Problem Statement (Run 3 — Freelancer Scope Protection)

## Problem

Фрилансеры, использующие AI для client работ, страдают от **двойной scope drift**:
1. **Client-driven**: клиент просит "just one more thing" после ТЗ подписан. Фрилансер либо делает бесплатно (маржа → 0), либо awkward negotiation.
2. **AI-driven**: AI добавляет unrequested фичи, которые freelancer не заметит до сверки с клиентом → клиент видит и требует как "part of deal", фрилансер чувствует что должен доделать.

Вместе — это **billing-time confrontation** fright: фрилансер теряет деньги и отношения.

## Verbatim signal (Run 1 desk reread)

- **Q2 "It deleted my whole codebase"** — P5 Diego типаж. Client-facing disaster.
- **Q24 u/Fred-AnIndieCreator "Ops Manager building SaaS"** — freelance-adjacent, pain confirmed.
- **Q25 u/sakerbd "early-stage founders who keep adding things"** — client side pain from freelancer POV.
- **Q26 u/Short-Bed-3895** — non-tech founder complaints about freelancer communication = other side of same coin.

## Key users (Run 3 primary)

- **Upwork/Fiverr AI freelancer** — 1-3 clients, mid-level.
- **Direct-client solo consultant** — project-based, AI-heavy workflow.
- **Agency 1-person contractor** — takes overflow work, AI-scaled output.

**Not primary**:
- Agency teams (Run 2 territory)
- Indie SaaS builders without clients (Run 1 territory)
- Long-term employees

## Keywords для Run 3 desk (re-read vs new scrape)

`freelance scope creep AI`, `Upwork contract AI-coding`, `client wants more AI coding`, `billable hours AI proof`, `freelance baseline spec`, `statement of work AI`, `fixed-bid AI-coding`, `freelance contractor AI-generated tracker`, `protect margin AI freelance`.

## Run 3 hypothesis seeds (replace primary)

**H-r3-1**: Freelancers имеют **highest pain-per-hour cost** из scope drift (direct $ loss) — они — segment with highest ROI story.
**H-r3-2**: **"Baseline-lock signed between freelancer and client"** — primary feature for this segment, не internal scope.
**H-r3-3**: **Client-portal / Guest Link** — central feature (vs. Run 1 minor, Run 2 absent).
**H-r3-4**: Fewer features sufficient — narrow product, но per-user WTP higher ($20-40/mo, но willing).
**H-r3-5**: Integrations — not CI but **invoicing/project-tracking** (Toggl, Stripe invoices, Bonsai).

## Целевой результат

Test narrow freelancer product:
- Simple, few features (baseline lock + client portal + scope-change-proof)
- Higher per-user WTP than Run 1 Pro
- Smaller TAM но tight messaging resonance

Consolidation question: freelancer-specific product separate from Run 1 or **subset** (enhanced Guest Link)?
