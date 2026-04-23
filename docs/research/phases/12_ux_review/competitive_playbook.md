# Competitive Playbook

> **Companion to**: `iteration_plan.md` §2.5, `risk_register.md` R-06/R-07
> **Purpose**: pre-defined reactive responses to likely competitive events during the 8-week iteration + immediate Phase 13 window. If one of these happens, we don't debate for 3 days — we execute the playbook.
> **Review cadence**: pull latest competitor news weekly; update playbook as market moves.

---

## 1. Pathmode publishes pricing at ≤ $15/seat [MEDIUM probability]

### Scenario
Pathmode (YC company, AI-native team RM) has kept pricing unpublished through April 2026. If they go public at or below our $20 Pro:

### Signal
- Pricing page on `pathmode.com/pricing` no longer shows "Contact us"
- Blog post or Twitter announcement
- G2/Capterra updates show pricing

### Immediate response (within 72 hrs)

1. **Do NOT race to the bottom.** Hold $20 Pro.
2. **Sharpen positioning** — update landing copy to emphasize what Pathmode doesn't have:
   - "Graph-first interaction (not just spec docs)"
   - "Git-native file format (spec as code, not cloud-only)"
   - "CLI + MCP for Claude Code users"
3. **Honest comparison page**: `/vs-pathmode` landing route with objective feature matrix. Include what Pathmode does better (team features maturity, SOC2, IntentSpec standard) — credibility over puffery.
4. **Send waitlist email** to pre-Sprint-C leads: "Pathmode just published pricing. Here's how we're different and why it matters for ex-eng founders who want to keep their workflow close to code."

### Longer-term response (Sprint C onwards)

- Interview 3 beta users explicitly about which tool they'd choose given public price comparison
- If ≥ 2/3 say "Pathmode still wins because of team features", accelerate Sprint B Team-tier work (assignees + comments) ahead of CLI
- If ≥ 2/3 say "megaProduct is better because of X", codify that X as marketing pillar

### Red line — when do we reconsider $20 Pro?

If over 4 weeks post-publish:
- Pricing page conversion < 4% (industry baseline ~8%)
- Real beta users explicitly cite price as #1 friction in qualitative calls
- Then A/B test $15 Pro for 4 weeks. Not before.

---

## 2. OpenSpec adds hosted SaaS tier [MEDIUM probability]

### Scenario
OpenSpec is OSS-first CLI today. YC W26 pressure likely pushes them to hosted business. If they ship:

### Signal
- `openspec.dev/pricing` live
- Product update on Twitter/HN

### Immediate response

1. **They become direct competitor on solo-vibe segment, not just substitute**. Re-categorize in our landscape.
2. **Update our differentiation**: against OpenSpec hosted, we compete on:
   - Graph view (they're CLI + simple web)
   - Team primitives (they may ship them, likely simpler)
   - Ex-eng founder positioning (they're broader "spec tools for all devs")
3. **Integration play**: if OpenSpec has an open format, consider bidirectional import/export. Be compatible where we can, differentiated where we must.
4. **Messaging sharpener** for ex-eng founder audience: "We're not competing with OpenSpec for tool-builders who want CLI-only. We're for founders who stopped coding but still think in code."

### Longer-term

- If OpenSpec hosted targets teams with SOC2 etc., we stay narrow and don't try to keep up on enterprise
- If they stay solo, our Team-tier (Sprint B B.2) becomes strategic moat

---

## 3. ChatPRD ships graph view / requirement dependencies [LOW probability]

### Scenario
ChatPRD is AI-first PM assistant. Adding a graph view is possible but not their positioning.

### Signal
- Product update blog
- UI screenshots in Claire Vo's Twitter

### Immediate response

1. **Do NOT panic-accelerate AI drafting** (H-NEW-4 says commodity). ChatPRD's moat was integrations + UX polish, not features.
2. **Differentiate on graph**: our graph is dependency + status + milestone — not just visual doc tree. Make sure landing + Loom demo emphasize the dependency reasoning value.
3. **Counter-ship the AI drafting bolt-on** (was P2/optional in Sprint B B.5). If ChatPRD ships graph, we ship contextual AI drafting in Sprint B as P1.

### Longer-term

- ChatPRD + graph = stronger competitor for PM segment. We already deprioritize PM segment (focus is ex-eng founder). So this is segment-impact Low.

---

## 4. Tana ships requirement-specific template [MEDIUM probability]

### Scenario
Tana (PKM/agentic, March 2026 $25M raise) is closest shipped-philosophy match. A "requirement" template in their Super Tag system is natural product move.

### Signal
- Tana template gallery update
- Blog post on "product management in Tana"

### Immediate response

1. **Tana's moat = Super Tags + agentic workflows across ALL domains.** Our moat = requirements-specific depth.
2. **Sharpen feature differentiation**: 
   - Requirement-specific lifecycle (Draft→Discovery→…→Accepted)
   - Milestone-level locking + cascading
   - Trace-matrix-style dependency reasoning (not arbitrary graph)
3. **Do NOT try to out-Tana on breadth**. Stay narrow.

### Longer-term

- Tana's threat is to our general "founder PM tool" framing, not to ex-eng-founder segment specifically. If Aria-equivalents choose Tana, we learn something important.

---

## 5. Linear ships AI agent + requirement primitives [MEDIUM-HIGH probability]

### Scenario
Linear already in beta with agents. Full requirement tracking (reqs as first-class not just issues) is likely path.

### Signal
- Linear product update
- CEO Karri Saarinen tweet
- Pricing tier changes

### Immediate response

1. **Integration first**: if Linear adds reqs, our Linear webhook integration (Sprint B B.3) stays valuable — we're the "spec authoring" layer, they're "execution".
2. **Messaging**: "megaProduct is where you author and lock requirements. Linear is where your team executes them. Keep them separate for clarity."
3. **Pricing parity check**: Linear Business $16/seat. Our Team $40/seat is defensible IF we're authoring layer (different use). If we try to be tracker, we lose.

### Longer-term

- Linear's agents could threaten our MCP integration value. If they ship their own Claude/Cursor integration, we need to differentiate via depth (not just protocol).

---

## 6. Cursor / GitHub Copilot ships requirement tracking [HIGH probability over 6 months]

### Scenario
Cursor or Copilot embeds spec/requirement UX directly in IDE. Potential commoditization.

### Signal
- IDE extension update
- Product announcement

### Immediate response

1. **They will likely build IDE-embedded requirement sidebar.** We will NOT compete in-IDE.
2. **Our surface**: web app (graph view, team collaboration, sharing with non-technical stakeholders). Plus MCP server makes us compatible with Cursor/Copilot without being consumed by them.
3. **Reposition as "the place your non-eng co-founder visits"**: Cursor is for eng; megaProduct is for the eng-background-but-now-founding side of the team.

### Longer-term

- This is actually our North Star: be the tool that *extends from* IDE tooling to non-eng workflows for founders.

---

## 7. Meta-scenario: commoditization of requirement tooling

### Signal
- 3+ tools ship similar feature overlaps
- Medium/blog posts titled "the state of AI requirement tools 2026"
- Per-seat pricing compressed to $10-15

### Response (in order)

1. **Double down on narrow segment** (ex-eng founder, plus tool-builder) — commoditization is death for generalists, life for specialists
2. **Own a workflow, not a feature**: "how ex-eng founders move from idea to locked v1" as our narrative, not "we have requirement tracking"
3. **Consider OSS subset**: make parts of the file format + CLI open source to create switching-cost moat (data portability attracts, then our SaaS retains via team+graph value)
4. **Budget discipline**: do NOT accept feature parity as a goal. Accept feature gap; win on focus.

---

## 8. What we will NEVER do (competitive non-responses)

These moves are off-limits even if competitors do them:
- ❌ **Price war to $5/seat or lower** — margins evaporate, quality suffers, focus lost
- ❌ **Feature bloat to match broadest competitor** — we lose specialist advantage
- ❌ **Acquisition offers from competitors** at pre-PMF stage — distraction, almost always bad deal
- ❌ **Mobile app within 6 months** — even if ChatPRD/Linear ship, we stay web-focused
- ❌ **Multi-language in 6 months** — English-only until real US/UK traction proves willingness to expand
- ❌ **Enterprise sales hire within 12 months** — product-led + founder-led only
- ❌ **Pivoting to ML research or safety-critical on Jama-equivalent compliance** — out-of-scope forever per H-NEW-5

---

## 9. Weekly competitive watch checklist

Monday morning ritual (15 min):

- [ ] Check Pathmode pricing page
- [ ] Check OpenSpec pricing + GitHub release notes
- [ ] Check ChatPRD changelog + Twitter
- [ ] Check Tana changelog + Discord
- [ ] Check Linear changelog
- [ ] Scan HN front page for "Show HN" from requirement / PM / spec tooling
- [ ] Scan Product Hunt for relevant launches
- [ ] Twitter search: `requirements tool`, `spec driven`, `PRD AI`

Log findings in `logs/competitive_watch_YYYY-MM-DD.md`. If a playbook scenario triggers, execute same day.

---

## 10. Ownership

- **Orchestrator**: owns playbook — reviews weekly, updates when needed
- **Founder**: owns execution of immediate-response actions
- **No outsourcing**: competitive awareness is not delegated; it's a core founder function
