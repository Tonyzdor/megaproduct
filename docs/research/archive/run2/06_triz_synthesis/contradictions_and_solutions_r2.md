# TRIZ — Enforcement-First (Run 2, Phase 6 combined)

Contradictions из Run 1 remain valid. Run 2 adds team-specific contradictions + new solutions.

## New Run 2 contradictions

### Cr2-1: Team enforcement strength ⟷ Team velocity
- **Improving**: strict enforcement prevents scope drift (H-r2-2)
- **Worsening**: strict enforcement slows team velocity (daily PR blocks)
- **Severity**: HIGH — team killer if wrong balance
- **Source**: T01, T03, T05 team pain с existing tools

### Cr2-2: Integration flexibility ⟷ Product surface area
- **Improving**: integrating с Husky + lefthook + Danger + GitHub Actions + pre-commit (H-r2-6 80%)
- **Worsening**: 5 integration targets = 5× maintenance
- **Severity**: MEDIUM — scope/engineering tradeoff

### Cr2-3: Audit trail completeness ⟷ Noise / cognitive load
- **Improving**: full audit (H-r2-7 80%)
- **Worsening**: audit noise overwhelms real signals
- **Severity**: MEDIUM

## Run 2 solutions (with TRIZ principles)

### For Cr2-1 (enforcement ⟷ velocity)
- **P15 Dynamics**: team-tunable enforcement levels. Warn-only during spikes, hard-block stable periods. (Run 1 had this; extend to team-level toggles)
- **P22 Blessing in disguise**: "Failed hook" becomes team ceremony — generates fast-track discussion card автоматически. Value 4.
- **P25 Self-service**: per-team policy settings (who can override, with какой justification required).

### For Cr2-2 (integrations)
- **P24 Intermediary**: one adapter layer (we publish one "megaProduct Enforcement API"); Husky/lefthook/Danger plugins are wrappers around the API. Maintains one core, multiple integrations.
- **P1 Segmentation**: MVP launches с 2 integrations (Husky + GitHub Actions — most popular). Others come post-PMF.

### For Cr2-3 (audit ⟷ noise)
- **P32 Color changes**: audit events colored by severity (scope-break red, approval green, etc.).
- **P2 Taking out**: filter by default ("only show scope-breaks") — user can expand.
- **P24 Intermediary**: external observability sink (user streams audit to Slack / Datadog / their choice).

## Run 2 differentiator candidates (updated)

From TRIZ + creative toolkit for enforcement-first:

1. **One integration API + multiple plugin surfaces** — unique competitive moat (no one in AI-requirement space has this).
2. **Policy-tunable enforcement** — team-level flexibility.
3. **Audit streaming to existing observability** — plugs into Slack/Datadog/Jira, не replaces.

Run 1 differentiators (hook-gen, hard cap, adaptive UI) remain relevant but secondary in Run 2.

## Comparison to Run 1 TRIZ

| Run 1 solution | Run 2 stance |
|----------------|--------------|
| P24 Generate hook-configs | **CORE for both** (robust) |
| P15 Adaptive UI | Secondary for Run 2 (teams care less) |
| P2/P22 Locked+backlog+trade-off | **CORE for both** |
| P6 Multi-export | **CORE for both** — extends в Run 2 to integration API |
| P23 Explicit lock on AI suggestions | Extended: team approvals adds collaborative layer |
| P10 MCP auto-install | Team-tier must-have |

**Robust TRIZ solutions** (in both runs): generate-configs, locked+backlog+trade-off, multi-export, explicit-lock, MCP auto-install.
