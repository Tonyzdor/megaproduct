# Feasibility Constraints

**Phase**: 7.5 Tech Feasibility (Run 1)
**Date**: 2026-04-15
**Scope**: feasibility checks for MVP features 2 (hook-config gen), 3 (adaptive UI), 5 (MCP integration). Feature 1/4/6/7 are trivially feasible (standard CRUD, file export, URL-token sharing, seed-data loading) and not covered here.

---

## Hook-config generation (Feature 2)

### Claude Code hooks API
- **Current API docs**: [code.claude.com/docs/en/hooks](https://code.claude.com/docs/en/hooks) — comprehensive reference, released early 2026.
- **Configuration format**: JSON in `.claude/settings.json` (project-level) or `~/.claude/settings.json` (user). Hierarchy: user → project-shared → project-local → managed-policy → plugin.
- **Hook events available (26)**: SessionStart, UserPromptSubmit, **PreToolUse**, PermissionRequest, PermissionDenied, PostToolUse, PostToolUseFailure, Notification, SubagentStart, SubagentStop, TaskCreated, TaskCompleted, Stop, StopFailure, TeammateIdle, InstructionsLoaded, ConfigChange, CwdChanged, FileChanged, WorktreeCreate, WorktreeRemove, PreCompact, PostCompact, Elicitation, ElicitationResult, SessionEnd.
- **For megaProduct use case** — scope-check hook: `PreToolUse` matcher `Edit|Write|MultiEdit` returning `{hookSpecificOutput: {permissionDecision: "deny", permissionDecisionReason: "Outside locked scope"}}` blocks commits that violate locked requirements. This is a stable, documented pattern.
- **Three-level nesting**: `event → matcher → handler[]`. Handler types: `command`, `http`, `prompt`, `agent`. We generate `command` handlers pointing to a shell script in `.claude/hooks/scope-check.sh`.
- **Env vars available**: `$CLAUDE_PROJECT_DIR` (project root), `$CLAUDE_CODE_REMOTE`, `$CLAUDE_PLUGIN_ROOT`. Sufficient to locate our metadata file (e.g., `$CLAUDE_PROJECT_DIR/.megaproduct/locked-scope.json`).
- **Stability/Breaking changes (last 3 months)**:
  - Deprecated fields documented (old top-level `decision`/`reason` → `hookSpecificOutput.permissionDecision`; old values `"approve"`/`"block"` → `"allow"`/`"deny"`). Both old and new still accepted.
  - New `"defer"` decision added in v2.1.89+.
  - Agent/prompt hook types added.
  - Elicitation/ElicitationResult/PostCompact hooks added in 2026.
  - Fixes in changelog: "skill hooks firing twice", "PreToolUse exit code 2 not blocking correctly", "SubagentStop on long sessions".
  - **Net verdict**: API is stabilising (breaking changes went through a deprecation window). Rate of added events is high but additive, not breaking.
- **Community wrappers**: [`claude-code-hooks-mastery`](https://github.com/disler/claude-code-hooks-mastery) repo exists. Pixelmojo / SmartScope / ClaudeLog / GitButler have guides. Indicates mature community, no known blocker.
- **Can megaProduct generate valid hook configs programmatically?** — **Yes**. JSON schema is explicit (event → matcher → handler). Programmatic generation is a JSON-write operation plus a shell-script writer. Exit codes and JSON output format are well-defined.
- **Verdict**: **stable**. Watch the changelog weekly (per F10 mitigation), publish megaProduct as beta (per F2 mitigation).

Sources:
- [Hooks reference — code.claude.com](https://code.claude.com/docs/en/hooks)
- [Claude Code changelog 2026 — smartscope.blog](https://smartscope.blog/en/generative-ai/claude/claude-code-hooks-guide/)
- [Pixelmojo hooks guide (12 events)](https://www.pixelmojo.io/blogs/claude-code-hooks-production-quality-ci-cd-patterns)
- [Claude Code changelog GitHub](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)
- [disler/claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery)

### Cursor hooks
- **Does Cursor support hooks?** **Yes** — documented at [cursor.com/docs/hooks](https://cursor.com/docs/hooks). As of February 2026 Cursor supports "Sub-agents, Agent skills, Hooks, and Rules (Cursor rules + AGENT.md)" (per [Cursor release notes](https://releasebot.io/updates/cursor)).
- **Hook purpose per Cursor docs**: "Run your own scripts at key points in the agent loop ... auto-format after edits, gate dangerous commands, add commit checkpoints, redact env secrets."
- **Hook config schema**: Not retrievable in this research pass (WebFetch denied on cursor.com/docs/hooks). **Must be verified during implementation** — we know hooks exist, but exact JSON/TOML schema and event-name vocabulary are TBD.
- **.cursorrules** is **deprecated** per Cursor's own guidance; migration path is **AGENTS.md** (root file) + **Project Rules** in `.cursor/rules/`.
- **Workaround if hooks schema proves unstable**: megaProduct falls back to `.cursorrules` + `AGENTS.md` + git pre-commit hook (via `.git/hooks/pre-commit` or Husky). Multi-export (Feature 4) covers this as alternate path.
- **Verdict**: **feasible** but with caveat — hooks exist, schema unverified. Mitigation F2 beta-flag covers risk. Multi-export (F15 fallback) provides parallel path.

Sources:
- [Cursor hooks docs](https://cursor.com/docs/hooks)
- [Cursor best practices — cursor.com blog](https://cursor.com/blog/agent-best-practices)
- [awesome-cursor-rules-mdc reference](https://github.com/sanjeed5/awesome-cursor-rules-mdc/blob/main/cursor-rules-reference.md)
- [Cursor Community — Agent Plugins RFC](https://forum.cursor.com/t/agent-plugins-isolated-packaging-lifecycle-management-for-sub-agents-skills-hooks-rules-incl-agent-md-across-cursor-ide-cli/151250)

### Windsurf (Codeium) equivalent
- **Cascade Hooks**: "Cascade Hooks on user prompts for logging all user prompts and blocking policy-violating prompts" + "Cascade Hooks on model response" per official docs.
- **AGENTS.md discovery**: Automatic, case-insensitive, searches parent dirs up to git root.
- **Rules**: `.windsurf/rules/*.md` — always-on, @mention-able, auto-attach on file glob.
- **Allow/deny lists** for Turbo mode (similar to PreToolUse gate).
- **Verdict**: **feasible**. Same multi-export path as Cursor. megaProduct generates `AGENTS.md` + `.windsurf/rules/locked-scope.md` + optional Cascade hook config.

Sources:
- [Windsurf AGENTS.md docs](https://docs.windsurf.com/windsurf/cascade/agents-md)
- [Windsurf changelog](https://windsurf.com/changelog)

---

## MCP OAuth (Feature 5)

### Current OAuth flow
- **Claude Code MCP docs**: [code.claude.com/docs/en/mcp](https://code.claude.com/docs/en/mcp)
- **Transports supported**: `stdio`, `sse`, `http` (streamable HTTP). OAuth 2.0 only applies to HTTP / SSE (stdio runs as child process, auth in-band).
- **OAuth 2.1 Claude Connector spec**: [atlassc.net guide — April 2026](https://atlassc.net/2026/04/03/implementing-oauth-2-1-claude-connector-for-mcp-server)
- **Official Anthropic claim**: *"Authentication tokens are stored securely and refreshed automatically"* — from [Claude Code MCP docs](https://code.claude.com/docs/en/mcp). Also documents `--callback-port` for fixed redirect URI, `--client-id`/`--client-secret` flags, and metadata-discovery override (RFC 9728 / RFC 8414 fallback chain).

### Known issues (active community bugs)
The "refreshed automatically" claim is **contradicted** by multiple open issues:

| Issue | Status | Problem |
|---|---|---|
| [#10250 BUG: OAuth succeeds but MCP reconnection fails](https://github.com/anthropics/claude-code/issues/10250) | Open (master bug) | OAuth completes but MCP tools stay disabled until Claude Code is restarted |
| [#28256 Notion MCP token refresh not persisting](https://github.com/anthropics/claude-code/issues/28256) | Open | Refresh token stored but ignored; re-auth nearly every session |
| [#29718 Auto-refresh MCP OAuth tokens on expiry](https://github.com/anthropics/claude-code/issues/29718) | Closed as dup of #28262 | Feature request; confirms the refresh loop isn't actually working for many servers |
| [#40582 SSE MCP tokens not persisted between sessions](https://github.com/anthropics/claude-code/issues/40582) | Closed as dup of #10250 | SSE specifically requires manual re-auth every restart |
| [#46140 CRITICAL: MCP connector OAuth completes but Bearer token never sent](https://github.com/anthropics/claude-code/issues/46140) | Open | claude.ai connector vs Claude Code variant |

**Community-reported patterns**:
- **stdio MCPs**: No OAuth issues (not OAuth-based).
- **HTTP / streamable-http**: Frequent "Authentication successful, but server reconnection failed" on reconnect.
- **SSE**: Nearly every session start requires manual re-auth for some servers (Notion, Zoho).

### Community mitigations
- **Option A (ideal, not yet shipped)**: Auto-refresh using stored refresh token, mirroring `apiKeyHelper` + `CLAUDE_CODE_API_KEY_HELPER_TTL_MS` pattern that already works for Anthropic API keys.
- **Option B (partial)**: Proactive TTL check before each tool call, prompt user early.
- **Option C (stopgap we CAN implement)**: Expose `McpAuthFailure` hook event (requested in #29718) and let external tools wire up auto-`/login`.
- **Third-party workaround**: Ory Hydra + custom MCP server with aggressive refresh (see [DEV blog post](https://dev.to/this-is-learning/securing-mcp-servers-with-oauth2-ory-hydra-claude-code-chatgpt-58hm)) — not viable for megaProduct SaaS consumers.

### Can we maintain session across 24h gaps?
- **Answer: Not reliably in current state.** HTTP/SSE transports may require manual re-auth after long idle periods. stdio-transport works but forfeits remote MCP benefits.
- **For megaProduct**: megaProduct's MCP server will be HTTP-based (cloud-hosted SaaS). We will encounter the community-reported issues.

### Verdict: **needs work** (beta flag + graceful degradation required)

**Implementation strategy** (matches F8 + F15 mitigations):
1. Ship MCP integration as **beta feature** (ADR-005 already flags this).
2. **Graceful degradation**: If MCP reconnect fails, fall back to locally-generated CLAUDE.md (already part of Feature 4 multi-export). User still gets context injection via file; MCP is optimisation, not sole path.
3. **Status UX**: Green/yellow/red dot (per F8 mitigation) surfaces MCP health to user.
4. **Progressive OAuth** (already in scope per F3): MCP is not required for demo mode, first requirement creation, or Feature 4 export — only for live-sync.
5. **Monitor**: Watch issues #10250 + #28256. If Anthropic ships refresh-token fix (recently requested; infrastructure exists for Claude API), upgrade. Ship-date plan does not depend on it.

Sources:
- [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)
- [TrueFoundry MCP Auth guide 2026](https://www.truefoundry.com/blog/mcp-authentication-in-claude-code)
- [Issue #10250 master OAuth-reconnect bug](https://github.com/anthropics/claude-code/issues/10250)
- [Issue #28256 Notion OAuth not persisting](https://github.com/anthropics/claude-code/issues/28256)
- [Issue #29718 auto-refresh feature request](https://github.com/anthropics/claude-code/issues/29718)
- [Issue #40582 SSE tokens not persisted](https://github.com/anthropics/claude-code/issues/40582)
- [Ory Hydra MCP OAuth2 pattern](https://dev.to/this-is-learning/securing-mcp-servers-with-oauth2-ory-hydra-claude-code-chatgpt-58hm)

---

## Adaptive UI (Feature 3 / ADR-004)

### Precedents (single data → dual view)

| Product | Data model | Views over same data | Architectural detail |
|---|---|---|---|
| **Linear** | MobX-backed normalized object graph in IndexedDB, synced via WebSocket; PostgreSQL backend | **List, Board, Timeline** (per project); grouping by Status/Assignee/Priority/Cycle | Each issue is one record; view is pure function of (data + filter + group + layout). Display options appear on every view. [Source: marknotfound.com reverse-engineering Linear](https://marknotfound.com/posts/reverse-engineering-linears-sync-magic/) |
| **Obsidian** | Vault = file system; metadata cache builds link graph at index time | **Canvas** (spatial, explicit coords per card), **Graph View** (force-directed from link cache), **File tree** | Canvas is authored (JSON per .canvas file); Graph View is computed from metadata cache via force-directed layout. Single source (vault notes + links) powers multiple visual layers. [Source: Obsidian Canvas DeepWiki](https://deepwiki.com/obsidianmd/obsidian-help/6-canvas-visual-system) / [Graph View docs](https://help.obsidian.md/plugins/graph) |
| **AppFlowy** (open-source Notion clone) | PostgreSQL + event-sourced sync | Grid, Board, Calendar on same "rows" | Same pattern: one entity table, multiple view configs filtering/grouping. |
| **Notion** | Custom backend, operational transforms | Database views: table, board, list, calendar, gallery, timeline | The template for multi-view over single data. |

**Takeaway**: megaProduct's "requirement as entity, list/graph as view config" is a well-trodden pattern.

### React patterns для single-data-model + dual-view

Canonical patterns (from search results):
1. **Container/View** (aka Container/Presentational) — logic in wrapper, render in leaf. Both list and graph components consume same data-hook.
2. **MVVM with MobX** (Linear's choice) — observable store; components subscribe to slices.
3. **Layered architecture**: data layer (source of truth) → view-model layer (selectors, filters) → view layer (list or graph component).
4. **Headless state + render adapter**: zustand/redux store holds requirements + edges; list view and graph view are thin render adapters.

For megaProduct, the idiomatic 2026 stack is:
- **zustand** or **jotai** for client state + **TanStack Query** for server sync (follows ADR data-orthogonality).
- List view = virtualized `react-virtualized` or `@tanstack/react-virtual` rendering requirement rows.
- Graph view = wrapped Cytoscape.js consuming same store.
- View switch = mount/unmount component; data stays hot in store (zero refetch).

### Render performance concerns

- **Single data model + two renderers does NOT cause re-render thrashing** as long as each view subscribes only to the slices it needs (fine-grained subscriptions). This is a solved problem in React since ~2018.
- **Risk area**: if graph lib re-initialises on every data change (vs. incremental add/remove/update), perf tanks. Cytoscape.js supports `.add()` / `.remove()` / `.data()` — no re-init needed. Sigma.js similarly supports graphology incremental updates.
- **View switch performance**: ADR-004 target "≤1 sec on 100-requirement project." Achievable since data is already in memory; only render tree changes. Obsidian achieves this on much larger vaults; Linear does it on thousands of issues. No blocker.

### Verdict: **feasible, standard pattern**
- Precedents are abundant (Linear, Obsidian, Notion, AppFlowy).
- No novel architecture required.
- Mitigation F9 (toggle UX issues) is a polish concern, not a feasibility one.
- Graph lib choice (Cytoscape.js per benchmark) determines incremental-update ergonomics.

Sources:
- [Martin Fowler — Modularizing React Applications](https://martinfowler.com/articles/modularizing-react-apps.html)
- [TestDouble MVC pattern for React](https://testdouble.com/insights/a-model-view-controller-pattern-for-react)
- [Linear reverse-engineering sync](https://marknotfound.com/posts/reverse-engineering-linears-sync-magic/)
- [Fujimon on Linear sync engine](https://www.fujimon.com/blog/linear-sync-engine)
- [Obsidian graph view — DeepWiki](https://deepwiki.com/obsidianmd/obsidian-help/4.5-graph-view)
- [Obsidian Canvas spec](https://obsidian.md/canvas)
- [Linear conceptual model docs](https://linear.app/docs/conceptual-model)

---

## Summary for PRD

### Features confirmed feasible (trivial or well-precedented)

| # | Feature | Feasibility | Rationale |
|---|---|---|---|
| **1** | Locked scope with hard cap | **Trivial** | Standard CRUD + boolean flag + count validator. Force-trade-off UI is front-end only. No tech risk. |
| **4** | Multi-export (CLAUDE.md / .cursorrules / AGENTS.md / JSON) | **Trivial** | File templating. All formats are Markdown or JSON — programmatic generation is standard. |
| **6** | Guest Link (read-only public URL) | **Trivial** | Signed token + server-side filtered projection + public route. Standard SaaS pattern. |
| **7** | Demo mode + tutorial | **Trivial** | Seed data, in-app onboarding library (driver.js / shepherd.js / intro.js). No auth. |

### Features with caveats (feasible with mitigation)

| # | Feature | Caveat | Mitigation |
|---|---|---|---|
| **2** | Hook-config gen for Claude Code + Cursor (Beta) | **Claude Code API stable but evolving** (additive changes, deprecation windows honored). **Cursor hooks schema unverified** in this research — docs exist but detail not retrievable in public sources. | **F2 beta-flag already in scope.** Multi-export (#4) is parallel path — if hooks generation breaks, user still gets CLAUDE.md / .cursorrules / AGENTS.md. Weekly changelog monitor (already in F10 mitigation). During implementation, fetch Cursor hooks schema from cursor.com/docs/hooks and validate. |
| **3** | Graph view @ 1000 nodes ≥30 fps | Cytoscape.js Canvas **marginal** at 1000 nodes with rich styling; public benchmarks don't prove 30 fps at this exact scale. | **Phase 11 spike** (≤1 day): measure actual fps with synthetic 1000-node project. Enable `hideEdgesOnViewport` + `textureOnViewport` auto-toggle when project > 500 req. If Cytoscape still < 30fps → switch to Sigma.js fallback (WebGL, proven at thousands). ADR-004 complexity threshold (20 req) already protects small-project UX. |
| **5** | MCP integration (Claude Code primary) | **Known open bugs** in OAuth reconnect / token persistence for HTTP and SSE transports. Anthropic doc says "refreshed automatically" but issues #10250, #28256, #29718, #40582 contradict at scale. 24h session maintenance unreliable. | **F8 + F15 mitigations already in scope.** Ship as **beta** feature. Graceful degradation: fall back to locally-generated CLAUDE.md (Feature 4) when MCP reconnect fails. Status-indicator UX (green/yellow/red). Progressive OAuth (F3): MCP optional for demo + first requirement. Monitor #10250 — if Anthropic ships auto-refresh, upgrade. |

### Features blocked / need scope revision

**None** at Run-1 scope.

All 7 MVP features pass the feasibility gate. Three (Features 2, 3, 5) carry caveats already captured in the premortem mitigations (F2, F7, F8, F9, F10, F15) — no new scope revisits required.

### Blocking risks to watch (future-proofing, not MVP blockers)

- **MCP OAuth auto-refresh shipping on Anthropic's roadmap**: If not shipped by MVP launch, some % of Pro users will hit re-auth friction. Accepted risk per F8.
- **Cytoscape WebGL renderer graduating from preview**: Upgrade path for scale >2000 nodes. Not needed for MVP (we cap projects at ≤500 req in Free tier; Pro tier users with giant projects are rare and can tolerate Canvas perf).
- **Cursor hooks schema stability**: Cursor's ecosystem is younger and less documented than Claude Code's. megaProduct beta-flag + multi-export fallback absorb this risk.

### Go / no-go decision

**GO** — proceed to Phase 8 (Data Model) with current MVP scope. All feasibility gates pass with documented mitigations. No ADR required.

Phase 7.5 self-GATE checklist:
- [x] F7 Graph perf benchmark → Cytoscape.js primary, Sigma.js fallback (analytical pass; Phase 11 spike to verify empirically)
- [x] F2 Hook-config generation → JSON schema documented for Claude Code; Cursor/Windsurf paths via AGENTS.md fallback
- [x] F8 MCP OAuth → beta-flag + graceful degradation
- [x] F9 Adaptive UI → standard pattern, multiple precedents
