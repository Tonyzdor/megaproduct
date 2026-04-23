# RFC: CLI + MCP + git-native file format architecture

**Date**: 2026-04-18
**Author**: orchestrator (self-review pre-Sprint-B)
**Status**: Draft — awaits senior-eng review in Sprint A week 2
**Related**: `docs/research/phases/12_ux_review/iteration_plan.md` §4.2 B.1, `risk_register.md` R-02

## Context

Sprint B task B.1 ships CLI + MCP + git-native file format. Risk R-02 flags HIGH probability that the 10-eng-day estimate is under-scoped (real range 12-18 days). This RFC de-risks by fixing the architectural decisions up-front, before any code starts, so that the implementer is not discovering the decisions mid-sprint.

Primary segment for this feature is the solo-vibe developer and the ex-eng founder who wants to live in their editor. OpenSpec (YC W26, 27K stars) is the incumbent benchmark.

## Goals

1. A solo dev can `brew install megaproduct && mp init && mp req add …` and have a diffable git-trackable project in <2 minutes.
2. Claude Code and Cursor can invoke megaproduct as an MCP server and manipulate reqs.
3. Web backend remains authoritative for team-tier coordination; CLI users can operate 100% offline if Pro tier.
4. Merge conflicts between two developers editing the same req via CLI resolve predictably (field-level LWW + explicit conflict markers only where LWW is unsafe).

## Non-goals

- Real-time collab inside CLI (that's web)
- Binary file support in `.megaproduct/` (text YAML only, v1)
- Backwards import from Jira / Linear / Notion (separate future work)
- CRDT-based merge (overkill for our write patterns)

## File format

### Directory layout

```
.megaproduct/
  project.yaml               # project metadata
  requirements/
    req_<cuid>.yaml          # one file per requirement
  milestones/
    milestone_<cuid>.yaml    # one file per milestone
  edges.yaml                 # all dependency edges
  .lock                      # last-pushed hash + timestamp (git-ignored)
  .cache/                    # local cache of computed graph, git-ignored
```

### `project.yaml` schema (YAML)

```yaml
schemaVersion: 1
id: proj_<cuid>
name: megaProduct
description: Requirements OS for ex-eng founders
settings:
  hardCapDefault: 3
  defaultView: list          # list | graph
  mcpEnabled: true
createdAt: 2026-04-18T12:00:00Z
updatedAt: 2026-04-18T12:00:00Z
```

### `requirements/req_<cuid>.yaml` schema

```yaml
schemaVersion: 1
id: req_<cuid>
title: Users can create a project
description: |
  Multi-line markdown description.
  Preserves line breaks.
type: user_story             # user_story | feature | constraint | non_functional
status: draft                # draft | discovery | discussion | in_review | accepted | rejected | archived
priority: should             # must | should | could | wont
milestoneId: milestone_<cuid>
tags:
  - onboarding
  - auth
ownerId: user_<cuid>         # optional
assigneeId: user_<cuid>      # optional (Sprint B.2 adds this)
positionX: 120.5             # graph coord, optional
positionY: 340.2
createdAt: 2026-04-18T12:00:00Z
updatedAt: 2026-04-18T12:00:00Z
lockedAt: null               # set when milestone locks
_fieldTimestamps:            # per-field LWW for merge
  title: 2026-04-18T12:00:00Z
  description: 2026-04-18T12:00:00Z
  status: 2026-04-18T12:00:00Z
  priority: 2026-04-18T12:00:00Z
```

### `edges.yaml` schema

```yaml
schemaVersion: 1
edges:
  - id: edge_<cuid>
    fromReqId: req_<cuid>
    toReqId: req_<cuid>
    type: depends_on         # depends_on | blocks | related_to | duplicates
    description: null
    createdBy: user          # user | mcp | web
    createdAt: 2026-04-18T12:00:00Z
```

### YAML stability rules (for clean git diffs)

- Keys always sorted alphabetically except `schemaVersion` which is always first
- Lists of edges sorted by `id` lex ascending
- Lists of tags sorted lex ascending
- Two-space indentation; no tabs
- No trailing whitespace; LF line endings
- Empty values as explicit `null`, not omission (stable shape)

## CLI commands (scope for B.1)

### Install paths

```
brew tap megaproduct/tap
brew install megaproduct
# OR
npm i -g @megaproduct/cli
```

### Commands

| Command | Flags | Output |
|---|---|---|
| `mp init [PATH]` | `--empty` | scaffold `.megaproduct/` |
| `mp req add <title>` | `--priority MUST\|SHOULD\|COULD\|WONT`, `--milestone <name>`, `--description <text>`, `--stdin` | creates req file, prints id |
| `mp req list` | `--status <s>`, `--milestone <m>`, `--format json\|table\|yaml` | prints table or json |
| `mp req show <id>` | `--format json\|yaml` | prints full req |
| `mp req update <id>` | `--status`, `--priority`, `--title`, `--description` | updates, bumps `_fieldTimestamps` |
| `mp req rm <id>` | `--force` | soft-delete (sets status=rejected) |
| `mp milestone add <name>` | `--cap <int>`, `--target <date>` | creates milestone |
| `mp milestone lock <name>` | `--force` | marks milestone locked; all its reqs get `lockedAt` |
| `mp edge add <fromId> <toId>` | `--type depends_on\|blocks\|related_to\|duplicates`, `--description` | adds edge |
| `mp edge rm <edgeId>` | — | removes edge |
| `mp graph` | `--format dot\|mermaid\|png`, `--layout swimlane\|hierarchical\|force` | renders graph |
| `mp lint` | — | validates YAML conformance + edge integrity + schema version |
| `mp push` | `--remote <url>`, `--dry-run` | syncs local → web |
| `mp pull` | `--remote <url>`, `--merge-strategy lww\|manual` | syncs web → local |
| `mp login` | `--remote <url>` | device OAuth flow |
| `mp logout` | — | clear token |
| `mp mcp serve` | `--port 8787`, `--readonly` | run MCP server |

### Deferred to Phase 13 (NOT in B.1 scope)

- `mp merge` helper for 3-way conflict resolution (manual git merge is fine for v1)
- `mp history` — git log wrapper
- `mp import --from linear|jira|notion`
- `mp diff <commit>` — show req changes between commits
- Team-tier specific: `mp assign`, `mp comment` (Sprint B.2 adds comments to UI only; CLI support deferred)

## Auth: device OAuth flow

1. `mp login` opens browser to `https://megaproduct.app/cli/authorize?device_code=<xxx>`
2. User approves; backend stores (device_code → user_id) binding
3. CLI polls `/api/auth/cli/poll?device_code=<xxx>` every 3 sec; server returns JWT once approved
4. CLI stores JWT at `~/.config/megaproduct/token.json` with 0600 permissions
5. JWT expires in 30 days; on expiry, CLI prints friendly message and asks to re-login

### Token revocation

Web app has `/settings/cli-tokens` page listing all active CLI sessions with last-used timestamp + "Revoke" button.

### Security

- JWT signing key rotated quarterly (infra task, not B.1)
- `~/.config/megaproduct/` created with 0700 permissions; token file 0600
- Never write token to shell history via env vars; always use config file

## MCP server

### Transport

`mp mcp serve` starts an HTTP server on localhost-only (default port 8787, override with `--port`). Claude Code and Cursor connect via MCP protocol over HTTP.

### Tools exposed (v1)

| Tool name | Description | Parameters |
|---|---|---|
| `req_add` | Create requirement | `title`, `priority`, `milestone`, `description?` |
| `req_list` | List requirements | `status?`, `milestone?`, `limit?` |
| `req_show` | Get full requirement | `id` |
| `req_update_status` | Change status | `id`, `status` |
| `milestone_lock` | Lock milestone | `name`, `force?` |
| `graph_get` | Get graph structure | `format: dot\|json` |
| `edge_add` | Add dependency edge | `fromId`, `toId`, `type` |

### Tool parameter schemas

Each tool declares a JSON Schema in the MCP handshake; Claude Code auto-generates stubs. Invalid inputs return MCP error responses with human-readable message.

### Testing

Harness in `apps/cli/tests/mcp/` runs:
1. Spawn `mp mcp serve --port 8788`
2. Claude Code client (mock) connects, lists tools
3. Invoke each tool with valid + invalid params
4. Verify response matches schema

## Merge conflict strategy

### Scenario

Two devs (A and B) edit the same req offline, both `mp push`. A pushes first; B pushes second.

### Field-level last-write-wins (LWW)

Each req carries `_fieldTimestamps` per field. On merge:
- For each field, keep value with latest timestamp
- If timestamps equal (rare; clock skew), server-side order wins

### Fields where LWW is safe

- title, description, priority, status, tags, milestoneId, assigneeId

### Fields where LWW is unsafe (explicit conflict)

- `positionX`, `positionY` — LWW is OK; visually-resolvable
- `edges.yaml` — each edge is atomic; add/remove uses per-edge timestamp

### Conflict surface to user

`mp pull` prints:
```
Conflicts resolved (LWW):
  req_abc123.yaml: title (local 2026-04-18 13:45, remote 2026-04-18 13:47) → kept remote
  req_def456.yaml: priority (local MUST, remote SHOULD) → kept remote
```

If user wants to review, `mp pull --merge-strategy manual` aborts on conflict and prints a git-merge-style diff for manual resolution.

## Diff-friendly YAML library choice

Evaluated:
- `js-yaml` — widely used, but sort order inconsistent across versions → extra wrapper needed
- `yaml` (eemeli/yaml) — better API, supports preserve + serialize with custom sorts
- Recommendation: use `yaml` with custom serializer wrapping `YAML.stringify(obj, { sortMapEntries: true, indent: 2 })`

Testing: snapshot tests validate every save → reload cycle produces identical bytes.

## Publishing

### Brew tap

- Repo: `megaproduct/homebrew-tap`
- Formula: `megaproduct.rb` with version pin + checksum
- CI: on CLI release, GitHub Action builds binary → uploads GH Release → regenerates formula → opens PR to tap repo

### NPM

- Package: `@megaproduct/cli`
- Binary entry: `bin/mp.js`
- Built from `apps/cli/src/index.ts` → bundled to single JS file via `tsup`
- Post-install: install arch-specific native deps (if any; prefer zero-native-deps)

### CI gate

- Release blocked unless: lint green, unit tests green, e2e tests green (`mp init && mp req add && mp push && mp pull` on fresh machine in Docker)

## Error handling

### User-facing errors

All errors follow this format:
```
Error: <short message>
  Hint: <actionable next step>
  Run `mp help <cmd>` for usage.
```

### Network errors

- Retry 3× with exponential backoff on 5xx
- Cache last successful pull so user can `mp req list` offline
- Never silently drop a local change; always print explicit sync status

### Logging

- `~/.cache/megaproduct/log-YYYY-MM-DD.log` rotating, 30 days
- `--verbose` flag increases stdout verbosity
- `--debug` adds request IDs + timing

## Effort re-estimate (post-RFC)

| Component | Days | Confidence |
|---|---|---|
| File format + YAML serializer + parser + tests | 2 | High |
| CLI commands (20 commands + help + errors) | 3.5 | Medium (original 3 was tight) |
| Auth device flow + token storage + revocation UI (web side) | 1.5 | High |
| MCP server + 7 tools + integration tests | 3 | High |
| Merge conflict LWW + conflict reporting | 1 | Medium |
| Brew tap + NPM publish + CI pipeline | 1 | High |
| Docs (`docs/cli-quickstart.md`, `docs/mcp-setup.md`) | 0.5 | High |
| E2E tests + CI + fresh-machine Docker | 1 | High |
| **Total** | **13.5 days** | (vs 10 in iteration_plan B.1) |

**Delta**: +3.5 days vs initial estimate. This matches R-02 risk range (12-18 days real).

**Recommendation**: expand Sprint B to 5 weeks OR accept CLI ships on day 14 of Sprint B not day 10. Update iteration_plan.md §4.2 B.1 effort to 13.5 days and §7 critical path accordingly.

## Open questions (for senior-eng reviewer)

1. **MCP auth**: should MCP server require auth (API key)? Currently localhost-only binding is the only defense. Adding API key adds config friction. Recommendation: localhost-only is fine for v1; add `--require-auth` flag as opt-in.
2. **Graph rendering in CLI**: `mp graph --format png` needs headless graphviz. Adds ~50MB install footprint via brew deps. Alternative: ship as optional (`mp graph --format dot` always works; PNG requires separate install). Recommendation: make dot default, PNG opt-in via `--render=graphviz` flag.
3. **Windows support**: plan targets macOS + Linux only. Windows support via Scoop is Phase 14. Confirm this decision is acceptable.
4. **Offline-first semantics**: if a user runs `mp req add` without network, should it save locally and queue for push? Yes. Queue is the default; explicit opt-out via `--no-queue`.
5. **MCP tool granularity**: current 7 tools are request-level. Should we expose lower-level ops (raw DB access via MCP) for power users? Recommendation: no — that's a footgun. Stay request-oriented.

## Next step

Sprint A week 2: senior eng reviews this RFC (1 hour), flags blockers or disagreements, updates iteration_plan.md §4.2 B.1 effort + critical path as needed, greenlights Sprint B start.
