# Premortem — Failure Scenarios (Run 1, Phase 6.5)

**Setup**: "6 месяцев после запуска MVP. Проект провалился. PMF не достигнут. Почему?"

Систематически по 8 категориям из premortem skill. ≥10 сценариев обязательно.

---

## User-adoption failures

### F1 — Graph cognitive overload при первом касании
- **Narrative**: Новый пользователь открывает продукт. Видит 50+ узлов графа (если импортировал существующий проект). Closes within 60 sec. Activation rate <25%.
- **Probability**: **high** (H1 only 50% validated; F1 — classic paradigm-shift risk)
- **Impact**: recoverable — fallback на list-first default с progressive disclosure
- **Early signal**: activation <30%, session-1 retention <40%
- **Mitigation** (should do in MVP): ADR-004 adaptive UI — list по умолчанию (уже decided). Плюс: onboarding tutorial с проектом-примером на 5-7 requirements перед реальным импортом.
- **Underlying assumption if false**: A1 (readiness for visualization)

### F2 — Hook-config gen не работает для 80% projects
- **Narrative**: Claude Code / Cursor API breaking changes; our hook-config синтаксис устаревает. Configs не работают out-of-box. Пользователи получают error на первой команде. Trust breaks.
- **Probability**: **medium-high**
- **Impact**: recoverable но painful — требует reactive engineering
- **Early signal**: hook-config failure rate >15% в first week
- **Mitigation**: feature-flag hook-gen как "beta" в MVP; fallback на plain CLAUDE.md export. Monitor Claude Code / Cursor changelogs.
- **Underlying assumption**: H4 implementation stability

### F3 — Adoption requires too much setup (CI, GitHub, MCP)
- **Narrative**: Newbie (P03 Sam, P10 Sofia) видят OAuth screens, GitHub permissions, MCP setup. Give up at step 3/5 onboarding.
- **Probability**: **high**
- **Impact**: recoverable — simplify onboarding, "try it first" без integrations
- **Early signal**: onboarding drop-off >60% в setup steps
- **Mitigation**: "Try it in browser first" — no-auth demo mode. Integration after value shown.
- **Underlying**: H9 MCP-as-must-have adoption curve

## Product-market fit failures

### F4 — Solo vibe-coders don't see differentiation (vs. Specd / OpenSpec / Linear-daemon)
- **Narrative**: К моменту запуска, эти DIY-tools стали popular. Наш positioning "graph + enforcement + hard cap" — "а, это как Specd, но с графом, который никому не нужен". Не обособленно.
- **Probability**: **medium**
- **Impact**: hard to recover — requires pivot on positioning
- **Early signal**: on Product Hunt launch, conversion <3%; "how is this different from X?" — top question
- **Mitigation**: fortify hook-config gen as **unique** (generates for Claude Code + Cursor + Windsurf + custom). Competitor check critical (Phase 5 result).
- **Underlying**: unique position in UR quadrant (Phase 5 verifies)

### F5 — Enforcement "too restrictive" — paradox
- **Narrative**: 80% validated hooks, но в production — users find real workflow requires flexibility. Hook-gen не anticipates все cases. Power users disable.
- **Probability**: **medium**
- **Impact**: recoverable — add flexibility settings
- **Early signal**: hook-disabled rate >40% after first month
- **Mitigation**: graduated enforcement (soft warn → hard block), per-project toggle, escape hatch keyword ("#scope-override" with justification).
- **Underlying**: H4 enforcement desirability in-abstract vs. in-daily-use

### F6 — "Visibility" founders pain requires different product (ADR-003 gap)
- **Narrative**: MVP каптуre primary solo sergeant, но founders — биггер willingness-to-pay (H8). Не targeting them = leaving money. Competitor (e.g., pivot Tessl for founders) эту nишу entrap.
- **Probability**: **medium**
- **Impact**: opportunity cost, не immediate failure
- **Early signal**: founders comment "looks great but not for me" publically; pricing inquiry conversion <2% for $50+ tier
- **Mitigation**: Guest Link feature (in MVP per ADR-003) as minimum bridge; roadmap signal for v2 founder-product.
- **Underlying**: ADR-003 Option 3 correctness

## Technical failures

### F7 — Graph rendering chокes on real projects (>300 nodes)
- **Narrative**: Phase 7.5 feasibility показал OK на 100 nodes, но real projects 300-500. Force-directed layout slow; pan/zoom laggy. Users complain, churn.
- **Probability**: **medium-high** (typical graph library limits)
- **Impact**: recoverable через pagination / clustering, но painful
- **Early signal**: users на large projects report performance issues; support-ticket rate ↑
- **Mitigation**: Phase 7.5 benchmark includes 1000+ node scenarios. Virtualization (render only viewport) as day-one feature. Clustering for >500.
- **Underlying**: H1 + H10 (graph value on big projects) — graph MUST work at scale else validated hypothesis breaks operationally

### F8 — MCP integration flaky (OAuth, connection drops)
- **Narrative**: Q35 уже показал OAuth drops every few hours. Наша MCP integration — same problem. Users lose trust.
- **Probability**: **medium**
- **Impact**: recoverable — engineering effort, not architectural pivot
- **Early signal**: MCP disconnection rate >5% / day; user complaints
- **Mitigation**: auto-reconnect, graceful degradation to manual sync, status-indicator UX.
- **Underlying**: H9 implementation maturity

### F9 — Adaptive UI toggle — confusing, не hides context switch cost
- **Narrative**: ADR-004 adaptive UI sounds great, но in practice — user switches views, не понимает что изменилось (edges looks differently). Abandons.
- **Probability**: **low-medium**
- **Impact**: recoverable — UX iteration
- **Early signal**: toggle usage <20% of users; session-length drops when toggle used
- **Mitigation**: animated transition list↔graph, preserves node position mentally. Tutorial highlights "same data, different view".
- **Underlying**: ADR-004 UX execution quality

## Competition failures

### F10 — Cursor or Claude Code ship their own RM natively
- **Narrative**: Anthropic или Cursor launches "Requirements Manager" built into IDE. Our differentiator становится nothing.
- **Probability**: **medium** (Anthropic moves fast, Cursor has funding)
- **Impact**: hard — can't compete with integrated IDE tooling
- **Early signal**: Cursor/Claude Code changelog mentions "scope management" features
- **Mitigation**: move fast, soft-launch в 2 месяца не 4. Build integration-first (MCP) чтобы быть compatible even if they ship native. Monitor competitor announcements.
- **Underlying**: first-mover advantage window

### F11 — Linear или Jira adds graph view of tasks
- **Narrative**: Linear ships graph-view of issues. Users already in Linear workflow — adopt it without migrating.
- **Probability**: **low-medium**
- **Impact**: medium — our niche becomes Requirements-specific (not just visualization)
- **Early signal**: Linear blog posts, Product Hunt launches with graph-view
- **Mitigation**: emphasize AI-native (not just visualization) как core differentiator. Linear graph = task visualization; our graph = requirement enforcement.
- **Underlying**: positioning clarity

## Business model failures

### F12 — Free-tier сжирает economy, Pro-conversion <3%
- **Narrative**: Generous free tier (3 projects, 50 reqs, all features) attracts много users, но conversion to $10/mo — слишком низкая. LTV < CAC.
- **Probability**: **medium**
- **Impact**: recoverable — raise limits on free, add Pro-exclusive features
- **Early signal**: <5% conversion after 6 weeks
- **Mitigation**: carefully limit free (1 project? 20 reqs? no team features?); Pro-exclusive = MCP auto-config, Guest Link, exports, integrations.
- **Underlying**: H8 WTP validated $5+ for 93% — but conversion depends on UX funnel

### F13 — Enterprise-tier inquiries waste sales time, не convert
- **Narrative**: P07/P14-type инквайры приходят "interested for audit/compliance use-cases". Sales tries to customize. Costly, no conversion because security/compliance не готов.
- **Probability**: low (мы explicitly не target enterprise)
- **Impact**: minor — ignore or bounce politely
- **Mitigation**: explicit "we're solo-first; enterprise waitlist" messaging. Auto-disqualify heavy enterprise inquiries.

## Team/execution failures

### F14 — MVP scope creep от самого разработки
- **Narrative**: Building time extends. Adaptive UI + hook-gen + MCP + Guest Link + hard cap = 4 months + bugs. Miss window.
- **Probability**: **high** (ирония)
- **Impact**: recoverable если tight Phase 7 GATE scope
- **Early signal**: Phase 10 PRD includes >7 user stories for MVP
- **Mitigation**: Phase 7 self-GATE = максимально срезать (target: 3 JTBD, 5 user stories). Use our own product (дог-фудинг) to enforce scope on building our product.

## External failures

### F15 — MCP ecosystem doesn't take off / gets pivoted
- **Narrative**: MCP standard становится niche (e.g., Anthropic pivots to другому protocol, OpenAI не adopts, tool makers stop integration). Наш H9 must-have — теряет основу.
- **Probability**: **low-medium**
- **Impact**: medium — integration story weakens, но direct export (CLAUDE.md, .cursorrules) всё ещё работает
- **Early signal**: MCP mentions in Anthropic updates decrease; competitors stop advertising MCP support
- **Mitigation**: не ставить всё на MCP; multi-export + direct integration fallback (P6 из TRIZ). Monitor ecosystem.

## Founder psychology failures

### F16 — Perfectionism паralyzes launch
- **Narrative**: Founder refines graph algorithm too long. Phase 7.5 feasibility became Phase 7.5 optimization. 2 months extra.
- **Probability**: medium (engineering-founder trap)
- **Impact**: time-to-market delayed, competitor window shrinks
- **Early signal**: Phase 7.5 tech_feasibility_prototypes/ получает >3 иterations
- **Mitigation**: timebox Phase 7.5 to 3 subagent spawns (as per plan). Accept "good enough" on graph perf (60fps on 300 nodes is enough for MVP).

---

## Ranking summary

| F | Probability | Impact | Priority |
|---|-------------|--------|----------|
| F1 (graph overload) | high | recoverable | **Must mitigate in MVP** |
| F3 (setup complexity) | high | recoverable | **Must mitigate in MVP** |
| F4 (undifferentiated) | medium | hard | **Must mitigate (positioning)** |
| F14 (scope creep — ours) | high | recoverable if tight | **Must mitigate in MVP scope** |
| F7 (graph perf) | medium-high | recoverable | Phase 7.5 must verify |
| F2 (hook-gen breaks) | medium-high | recoverable | Beta-flag MVP |
| F5 (enforcement paradox) | medium | recoverable | Graduated enforcement |
| F10 (Cursor/CC native RM) | medium | hard | Move fast, monitor |
| F12 (low conversion) | medium | recoverable | Careful free-limit |
| F6 (founders gap) | medium | opportunity cost | Guest Link in MVP |
| F8 (MCP flaky) | medium | recoverable | Engineering effort |
| F11 (Linear graph) | low-medium | medium | Position carefully |
| F15 (MCP ecosystem) | low-medium | medium | Multi-export fallback |
| F9 (toggle UX) | low-medium | recoverable | UX iteration |
| F16 (perfectionism) | medium | time-delay | Timebox Phase 7.5 |
| F13 (enterprise sink) | low | minor | Explicit positioning |
