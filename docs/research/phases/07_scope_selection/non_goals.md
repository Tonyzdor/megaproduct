# Non-Goals (Phase 7 self-GATE, Run 1)

Явный список того, что **НЕ** делает MVP. Критично для mitigation F14 (scope creep самого discovery).

## Product non-goals

### Segment-related
- **НЕ для enterprise** (P07/P14 signal). Enterprise inquiries → waitlist page, not engineering.
- **НЕ primary для non-tech founders** (ADR-003). Guest Link — bridge, но не targeting product.
- **НЕ для teams >10 people**. Team-tier v2+.
- **НЕ для regulated industries** (finance, healthcare, aerospace). Compliance features = v3+.

### Feature-related
- **НЕ заменяем task tracker** (Jira, Linear). Requirements ≠ tasks.
- **НЕ замменяем Git**. SaaS storage primary, Git-export feature.
- **НЕ Founder Translation Mode в MVP** (tworeqs full feature). Guest Link покрывает minimum.
- **НЕ 3D-graph, VR, hyperbolic** visualizations. Classic 2D force-directed only.
- **НЕ cost-budget hard cap** (hours/tokens). Count-based only в MVP.
- **НЕ AI-auto-suggest-requirements** (AI proactively предлагает новые req). User-initiated only.
- **НЕ observability binding** (requirement ↔ production metric). Phase 6 SCAMPER v3 idea.
- **НЕ onboarding questionnaire** (founder translation). Demo project only.
- **НЕ BDD-inverse workflow** (AC first → derive req). Requirement-first only.

### Integration-related
- **НЕ on-prem / self-hosted в MVP**. SaaS cloud only. (P07 enterprise push — deny.)
- **НЕ native IDE extension** (Cursor, VS Code). Browser-first; CLI для power users v2.
- **НЕ full MCP marketplace presence**. Claude Code primary, Cursor secondary.
- **НЕ Slack/Discord/email integration**. v2 feature.
- **НЕ voice input / audio transcription**. v3.

### Collaboration
- **НЕ multi-user real-time editing**. Single-user primary; Guest Link = read-only.
- **НЕ комментарии, треды, дискуссии**. v2 team feature.
- **НЕ approval workflows** (multi-reviewer). Single-owner approves в MVP.
- **НЕ activity feeds, notifications**. v2.

### Data / power features
- **НЕ requirement versioning beyond simple diff**. Full audit trail = v2.
- **НЕ historical graph playback** (requirements эволюция over time).
- **НЕ AI-generated PRD на base existing code**. Reverse-engineering = v3.
- **НЕ automated requirement-extraction из chat logs**. Document Mode paste = MVP, auto-scraping = v2.

## Workflow non-goals

- **НЕ spec-driven test generation**. Мы не генерируем tests.
- **НЕ code generation from requirements**. Не заменяем Claude Code / Cursor; интегрируемся.
- **НЕ enforcement на runtime** (e.g., monitoring deployed app для requirement violations). Только commit-time hooks.
- **НЕ requirement suggestions from GitHub issues**. Manual Linear import только.

## Business model non-goals

- **НЕ sales-led enterprise**. Self-serve PLG only.
- **НЕ custom pricing**. Fixed tiers (Free / Pro / Team).
- **НЕ annual contracts**. Monthly только в MVP.
- **НЕ usage-based pricing**. Flat tiers.
- **НЕ open source product**. Free tier ≠ OSS.
- **НЕ marketplace / templates**. Maybe v2 community templates.

## UX non-goals

- **НЕ mobile-first**. Desktop-optimised. Mobile = fallback text-outline view (Crazy-8 #8) v2.
- **НЕ offline-first**. Online requirement.
- **НЕ keyboard-power-user interface** (Linear-style cmd-K). v2.
- **НЕ dark-mode-only или light-mode-only**. Both, standard toggle.
- **НЕ multi-language UI**. English в MVP.

## Discovery / post-launch non-goals

- **НЕ research beyond Phase 10 PRD в Run 1**. Post-launch iterations — separate engagement.
- **НЕ user interviews до launch**. Synthetic validation was enough для MVP (Run 1, 2, 3).
- **НЕ expansion в adjacent markets** до PMF (H7 solo) подтверждён production.

## Что **ставим под вопрос**, но решаем В MVP include

Эти items были на границе — признаём tension, но keep:

- **Hook-config gen** — сложно (F2 risk), но H4 80% signal делает это core differentiator. Keep с beta-flag.
- **Adaptive UI** — UX complexity (F9), но решает H1 borderline + H10 split. Keep.
- **MCP integration** — flaky (F8), но H9 53% must-have. Keep с beta-flag.
- **Guest Link** — не core пользователей (founders не primary), но ADR-003. Keep (simple filter, low cost).

## Что может вылететь если Phase 7.5 feasibility fails

Эти features зависят от tech feasibility check:

1. **Hook-config gen** — если ClaudeCode / Cursor APIs нестабильны → откладываем на v2, замещаем plain CLAUDE.md export.
2. **Graph view** — если performance не ≥30fps на 1000 nodes → list-only MVP, graph v2.
3. **MCP integration** — если OAuth чрезмерно flaky → manual export only MVP.

Если 2+ из 3 fail — re-visit scope, скорее всего отложить на v1.5.
