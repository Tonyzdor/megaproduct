# Assumptions (Run 2, enforcement-first)

Run 2 reframe того же raw_idea через enforcement lens. Assumptions differ from Run 1 по primary emphasis.

## Новые primary assumptions (Run 2 specific)

| ID | Допущение | Risk | Run 1 counterpart |
|----|-----------|------|------------------|
| A1' | Teams (2+ people) — primary segment для enforcement-first positioning | high | A-new vs. Run 1 A (solo) |
| A2' | Code-level enforcement — adoption blocker, не just nice-to-have | high | A2-extended |
| A3' | CI/CD tooling (pre-commit, husky, lefthook) — established ecosystem для integration | med | A-new |
| A4' | Teams готовы платить $30-100/user/mo для enforcement | med | H8-extended к team |
| A5' | Visualization (graph) — secondary feature, не primary draw | med | opposite of Run 1 H1 |

## Inherited from Run 1 (unchanged)

| ID | Допущение | Risk |
|----|-----------|------|
| A6 | MCP-интеграция — must-have для target | med |
| A7 | Tree vs graph not paradigm-critical (supported via adaptive UI) | low |
| A8 | Scope drift — universally top pain | high |

## Reverse Run 2 (stop-signals)

| ID | Если TRUE — | Impact |
|----|-------------|--------|
| R1 | Teams уже covered by Danger / Codacy / GitHub's built-in — мы redundant | Pivot or scope revisit |
| R2 | Solo segment's WTP × TAM выше чем team × LTV → solo better target | Return to Run 1 positioning |
| R3 | Hooks API unstable (F2 premortem realized) — enforcement unrealistic | Scope pivot toward visualization primary |

## Testable hypotheses (for Run 2 Phase 3)

Re-derived:

**H-r2-1**: Teams — primary segment. PASS: ≥60% team-leads express strong pain vs. <40% solo.
**H-r2-2**: Enforcement = adoption blocker. PASS: ≥70% say "wouldn't adopt without enforcement".
**H-r2-3**: Team WTP $30+/user/mo feasible. PASS: ≥50% teams confirm.
**H-r2-4**: Visualization secondary. PASS: ≤40% team-leads rank graph as top-3 feature.
**H-r2-5**: Existing CI tooling gap — no existing enforcement tool targets requirements-specific (vs. code quality). PASS: Phase 5 confirms gap.
**H-r2-6**: Integration with pre-commit / husky / lefthook — preferred over standalone. PASS: ≥50% teams want it in their existing CI stack.

## Potential conflicts with Run 1

- Run 1 H7 partially validated solo; Run 2 H-r2-1 claims team primary. If both runs validate opposite — **orthogonal finding** in consolidation.
- Run 1 H1 50% graph-first borderline; Run 2 H-r2-4 claims graph secondary. Similar orthogonal structure expected.
