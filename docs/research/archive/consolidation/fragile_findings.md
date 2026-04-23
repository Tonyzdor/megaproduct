# Fragile Findings — Present in Only 1 Run

Findings которые came up strongly только в один run. **Low confidence** as universal truths, но могут быть valid для specific segment.

## FF-1: Graph-first UI is primary draw (Run 1 only)
**Source**: Run 1 H1 50% borderline + DIY Obsidian signal (Q22).
**Why fragile**: Runs 2 and 3 explicitly deprioritized graph. Team segment 70% rank outside top-4. Freelancer segment absent.
**Consolidation stance**: **Graph is secondary** (per RF-8). Keep as option, не primary messaging.
**If wrong**: graph-first messaging might target only niche solo + AI-builder personas (~5 из 17 Run 1 sample).

## FF-2: Team workspaces + audit trail essential (Run 2 only)
**Source**: Run 2 H-r2-7 80% validated, H-r2-1 teams primary.
**Why fragile**: Run 1 не оцential team features в scope (ADR-005 defers to v2). Run 3 completely solo.
**Consolidation stance**: **v2 feature**. Team collaboration — real need, но не MVP.
**If wrong**: team customers coming to MVP churn because no team features.

## FF-3: Invoicing integration (Bonsai/FreshBooks) primary (Run 3 only)
**Source**: Run 3 H-r3-5 80% freelancers.
**Why fragile**: Run 1 focused on CI-adjacent integrations (Git), Run 2 on CI tools. Invoicing only makes sense в freelance context.
**Consolidation stance**: **Freelancer-tier optional feature**. Not core MVP.
**If wrong**: miss freelancer subset, but они могут use CSV export + manual invoicing.

## FF-4: Client-signed baseline (cryptographic hash lock) (Run 3 only)
**Source**: Run 3 H-r3-2 80% freelancers.
**Why fragile**: Run 1 + 2 don't have client in workflow.
**Consolidation stance**: **Enhanced Guest Link feature**, not cryptographic signature в MVP. Simpler version possible.
**If wrong**: freelancers use Google Docs for client sign-off anyway.

## FF-5: Compliance-adjacent micro-segment valuable (Run 2 only)
**Source**: Run 2 NI-r2-1 — financial/consulting agencies with audit needs.
**Why fragile**: Small TAM (~100 teams globally). Need domain expertise в security/compliance.
**Consolidation stance**: **Post-PMF consideration** если signal strong. Not MVP target.

## FF-6: Viral client loop (Run 3 only)
**Source**: Run 3 H-r3-6 — freelancer → client → client-signs-up.
**Why fragile**: Run 3 itself validated "inconclusive" (2/5 yes, 3/5 no/maybe).
**Consolidation stance**: **Not a design decision**. Happens organically if product good, но not engineered.

## FF-7: Integration API abstraction layer (Run 2 only)
**Source**: Run 2 TRIZ Cr2-2 решение — один API + plugins.
**Why fragile**: Run 1 + 3 не hit this complexity в MVP.
**Consolidation stance**: **Architectural choice**. MVP ships с 2 integrations (Claude Code + Cursor). API abstraction — v1.5 as plugins expand.

## FF-8: Policy-tunable enforcement (warn/block modes) (Run 2 only)
**Source**: Run 2 Cr2-1 + Fr2-1.
**Why fragile**: Run 1 simpler (binary lock/unlock). Run 3 simpler.
**Consolidation stance**: **Useful feature**. Can be added в v1.5 if solo users complain. MVP simple toggle.

## FF-9: Scope-diff PDF export (Run 3 only)
**Source**: Run 3 NI-r3-3.
**Why fragile**: Specific to freelance workflow (quote-change document).
**Consolidation stance**: **Post-MVP** если freelancer segment traction.

## FF-10: Demo mode без signup (Run 1 only)
**Source**: Run 1 Creative Net Topic D decision.
**Why fragile**: Run 2 + 3 не particularly emphasized.
**Consolidation stance**: **Standard onboarding best practice**. Keep в MVP, но not critical competitive feature.

---

## Summary

Fragile = segment-specific or architecture-detail. Не invalidate runs, но **не make it to consolidated MVP core**.

**Action**: These items become **v1.5 / v2 roadmap items** or **tier-specific overlays** (freelancer addon, team addon), not MVP core.
