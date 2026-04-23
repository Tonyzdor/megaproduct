# Gate 12.2 — approve for interview

> **Single user touchpoint** between Phase 12.0/12.1 (done) and Phase 12.3 (20 synthetic persona interviews).
> Your action: approve / adjust one or more of the 3 blocks below, then reply with `GO` or specific changes.

---

## TL;DR — what to decide in 5 minutes

1. **Stimulus pack (7 screenshots + 5 HTML alternatives)** — does this fairly represent the product?
2. **Competitor shortlist (10 players)** — right mix for persona testing?
3. **Interview guide (25 Q × 5 parts × 20 personas)** — ask-as-drafted, or edit?

If all three look right: reply `GO`.
If one block needs adjustment: tell me which and how — other two proceed unchanged.

---

## 1. Stimulus pack

### As-is screens (7) — `docs/research/phases/12_ux_review/stimulus/screenshots/`

| File | What it shows | Known issue (logged) |
|---|---|---|
| `landing.png` | Unauth landing page | none |
| `projects.png` | Project list (3 seed projects) | none |
| `project_detail_list.png` | megaProduct MVP, list view — 21 requirements | none |
| `project_detail_graph.png` | Force-directed graph view | issue-003: orphan node cluster at bottom |
| `requirement_detail.png` | "Milestone lock with pre-gate and cascade" expanded | issue-002: status selector shows "Draft" for Accepted req |
| `milestone_lock_kebab.png` | Kebab menu on v0 Foundation Fix (locked milestone) | issue-001: menu clipped by `overflow-x-auto` parent |
| `shared_project.png` | Guest-view at `/shared/C2SRuwM9` | none |

**3 UX bugs observed during capture** — see `stimulus/_notes.md`. These will be included in interview data ("persona encountered X during task — how did it affect their perception").

### Alternative layouts (5) — `docs/research/phases/12_ux_review/stimulus/alternatives/`

Generated via TRIZ/inversion/SCAMPER to give personas real-choice A/B/C options in Q20 rather than "current vs nothing".

**ProjectDetail alternatives:**
- `alt_projectdetail_A_dense_table.png` — Airtable-style dense table (SCAMPER: combine)
- `alt_projectdetail_B_kanban.png` — Kanban by status (5 columns) (SCAMPER: put to other use)
- `alt_projectdetail_C_graph_primary.png` — Graph as primary canvas, list as right pane (TRIZ: inversion)

**GraphView alternatives:**
- `alt_graphview_A_hierarchical.png` — Top-down tree: Project → Milestones → Requirements → Dependent
- `alt_graphview_B_swimlane.png` — Horizontal swimlanes per milestone, time-axis footer

> **Possible adjustments**: add 4th alternative? Drop one? Rework framing? Tell me which.

---

## 2. Competitor shortlist (10)

Full file: `docs/research/phases/12_ux_review/competitors/shortlist.md`
Concept cards: `docs/research/phases/12_ux_review/competitors/concept_cards/*.md`

| # | Competitor | Category | Threat | Why chosen |
|---|---|---|---|---|
| 1 | **Obsidian + Claude MCP** | PKM | Substitute | DIY benchmark, H1 most-cited alt |
| 2 | **Pathmode** | AI-native team RM | Direct | Clearest direct threat, IntentSpec, SOC2 |
| 3 | **Tana** (new, March 2026) | PKM/agentic | Direct/Adj | Graph + MCP + $25M raise — closest shipped-philosophy match |
| 4 | **Linear** | Dev tracker | Adjacent | "Issue tracking is dead" (CEO Mar 2026), agent beta |
| 5 | **ChatPRD** | AI-native PM copilot | Adjacent | 100K PMs, $15/mo — WTP anchor |
| 6 | **Jama Connect** | Enterprise RM legacy | Direct-legacy | Incumbent for regulated, $150–250/user/mo |
| 7 | **OpenSpec** | Spec-driven orch | Subst/Complement | YC W26, 27K stars, brownfield CLI |
| 8 | **Amazon Kiro** | Spec-driven IDE | Subst/Complement | GA Nov 2025, Spec vs Vibe Mode |
| 9 | **Plane** | OSS AI-native PM | Adjacent | 47.6K stars, $6/mo — OSS price floor |
| 10 | **Notion (AI / Business)** | PKM hybrid | Substitute | Universal substitute, Mar 2026 v3.2 |

**Coverage**: 3 Direct, 3 Adjacent, 4 Substitute (plan requires min 3/3/2 ✓). YC newcomer ✓, dominant incumbent ✓, graph tool ✓, AI-PM copilot ✓, OSS benchmark ✓, IDE-locked ✓.

**What was cut** (see `shortlist.md` §What was considered but cut): Tessl, Trace.Space, Jira/Rovo, BMad/SpecKit/Taskmaster, Dart/Motion/Height, Chisel/Kraftful (acquired), Affine/Logseq/etc., Aha!/ProductBoard, DOORS/Visure/CodeBeamer/Polarion, Gumloop/CrewAI/Excalidraw/Miro.

> **Possible adjustments**: swap player (e.g., "I'd rather see Atlassian Rovo than Linear")? Add 1? Remove 1? Tell me.

---

## 3. Interview guide

Full file: `docs/research/phases/12_ux_review/interview_guide.md`

### Persona roster (20)
- **17 existing** from `docs/research/phases/04_synthetic_panel/personas.md` (P01–P17)
- **3 new** to cover shortlist profiles:
  - **P18 — Maya** — safety-critical firmware lead (FDA 510k, Jama target)
  - **P19 — Rafael** — solo product manager AI-first (ChatPRD target)
  - **P20 — Helena** — eng-manager scale-up (Pathmode target)

### Structure (~25 Q per persona)

| Part | # Q | Focus | Output format |
|---|---|---|---|
| 1 — 5-sec impression | 3 open | Landing + ProjectDetail + GraphView first reactions | 40–80 words each |
| 2 — Task walkthrough | 3 tasks | Create / Find-blocked / Share-stakeholder | Think-aloud narrative |
| 3 — Deep open | 9 open | What's unclear / missing / surprising / comparison / naming / WTP | 60–120 words each |
| 4 — Likert/MC | 5 structured | Sean Ellis PMF proxy + NPS + view pref + friction MCQ + alt pref | Choice + 1-sentence rationale |
| 5 — Competitor cards | 5 open | 3 cards (per persona profile) + rank + forced-pick | 80–200 words each |

### Key mechanics
- **Randomization**: screen order (Part 1), alternative order (Part 4 Q20), competitor card order (Part 5).
- **Persona-to-card mapping**: solo vibe / founders / senior-dev / PM / safety / manager — each gets 3 cards from relevant pool (see §Intended use in `shortlist.md`).
- **Abort conditions**: if Sean Ellis <10% on first 5 personas → escalate; if 3 consecutive refusals → abort; profile-contradicting answer → re-run.

### Verdict produced in Phase 12.4 (post-interviews)
- **PMF verdict**: Sean Ellis % ≥ 40% = "has PMF"; 25–39% = borderline; <25% = iterate-not-launch.
- **NPS**: headline score, promoters/detractors quotes.
- **Qualitative themes**: minimum 5 clusters from open-ended answers.

> **Possible adjustments**: change Q count? Drop Part 5 (competitors)? Add new Q? Swap out persona? Tell me.

---

## Decision

Reply with one of:

- `GO` — all 3 blocks approved, start Phase 12.3 interviews (20 personas × 25 Q, ~30 min batched).
- `GO with changes: <list>` — approve most, specify what to adjust.
- `HOLD, rework <block>` — pause and revise specific block before starting.

---

## Files to skim (optional)

| Block | File(s) |
|---|---|
| Stimulus | `stimulus/screenshots/*.png` (7), `stimulus/alternatives/*.png` (5), `stimulus/_notes.md` |
| Competitors | `competitors/shortlist.md`, `competitors/concept_cards/*.md` (10), `competitors/full_list.md` (55+) |
| Interview guide | `interview_guide.md`, `docs/research/phases/04_synthetic_panel/personas.md` (17 base personas) |
| Phase plan | `docs/research/phases/12_ux_review/_plan.md`, `docs/adr/ADR-007-ux-pmf-research.md` |

## Time estimate after GO

- Phase 12.3 (20 interviews): ~30–45 min batched parallel.
- Phase 12.4 (synthesis + PMF verdict): ~20 min.
- Phase 12.5 (market deep-dive per new hypothesis): ~20–40 min depending on #hypotheses.
- Phase 12.6 (iteration plan + ADR-008): ~10 min.

**Total remaining until iteration plan ready**: ~80–115 min of autopilot, no more touchpoints until final deliverable.
