# Observability Plan

> **Companion to**: `iteration_plan.md` §5.3 + `sprint_c_recruit_playbook.md`
> **Purpose**: define exactly what we measure during Sprint C beta so that the launch-gate decision is data-driven, not anecdotal.
> **Tools**: PostHog Cloud (free tier up to 1M events/month), Stripe (revenue), Tally (survey).
> **Deliverable dates**: PostHog integration live by Sprint B week 3; all events verified by Sprint B exit.

---

## 1. Event taxonomy

### 1.1 Lifecycle events (core activation funnel)

| Event | Fires when | Properties |
|---|---|---|
| `waitlist_email_captured` | user submits waitlist form | `source` (channel name), `referrer` |
| `signup_started` | user visits /signup route | `utm_source`, `utm_medium`, `utm_campaign` |
| `signup_completed` | user finishes OAuth / email confirm | `auth_provider` (github/google/email), `time_to_complete_sec` |
| `onboarding_started` | user lands on welcome screen | — |
| `onboarding_completed` | user finishes welcome flow | `steps_completed`, `total_sec_on_onboarding` |
| `project_created_first` | first project creation per user | `source` (onboarding/import/blank) |
| `req_created_first` | first requirement created per user | `project_id`, `time_since_signup_min` |
| `req_created_5th` | 5th requirement — ACTIVATION MARK | `project_id`, `time_since_signup_hours` |
| `graph_viewed_first` | first time graph view opened | `project_id`, `time_since_signup_min`, `req_count_at_time` |
| `dependency_created_first` | first edge between reqs | `project_id` |
| `dependency_edge_clicked` | user clicked edge in graph — AHA candidate | `edge_type`, `time_since_created_hours` |

**Activation definition**: user emitted `req_created_5th` within 72 hrs of `signup_completed` AND `graph_viewed_first`.
**Launch-gate reporting**: activated / signed-up ratio per cohort.

### 1.2 Feature usage events (retention signals)

| Event | Fires when | Properties |
|---|---|---|
| `legend_toggled` | Sprint A.1 component toggled | `expanded` (bool) |
| `milestone_cap_tooltip_hovered` | Sprint A.2 tooltip fires | `milestone_id` |
| `graph_filter_toggled` | Sprint A.3 orphan filter | `filter_name`, `new_state` |
| `onboarding_tooltip_dismissed` | Sprint A.4 | `step_name` |
| `status_info_opened` | user clicks "?" on status chip | `status_name` |
| `cli_installed` | first `mp --version` call hits telemetry | `version`, `os` |
| `cli_command_run` | any CLI command executes | `command`, `success`, `duration_ms` |
| `mcp_connected` | MCP server initializes | `client_name` (claude-code/cursor/other) |
| `mcp_tool_invoked` | Claude invokes MCP tool | `tool_name`, `project_id` |
| `comment_created` | user posts a comment | `req_id`, `body_length`, `has_mention` (bool) |
| `comment_mentioned` | @mention sent | `mentioned_user_id` |
| `activity_viewed` | user opens Activity tab | `req_id` |
| `assignee_set` | assignee changed on req | `req_id`, `from_user_id`, `to_user_id` |
| `linear_integration_enabled` | Linear webhook configured | `team_id` |
| `linear_issue_created` | req accepted → Linear issue | `req_id`, `linear_issue_id` |
| `graph_layout_changed` | layout dropdown used | `from`, `to` |

### 1.3 Intent signals (conversion, churn early warning)

| Event | Fires when | Properties |
|---|---|---|
| `pricing_viewed` | /pricing route visit | — |
| `upgrade_clicked` | free → pro button click | `from_tier`, `from_page` |
| `checkout_initiated` | Stripe checkout session created | `tier`, `plan` |
| `payment_completed` | Stripe webhook confirms charge | `tier`, `mrr`, `customer_id` |
| `downgrade_clicked` | pro → free or tier-down click | `from_tier` |
| `cancel_clicked` | cancel subscription click | `tier`, `days_on_plan` |
| `cancel_completed` | Stripe webhook confirms cancel | `tier`, `reason`, `days_on_plan` |

### 1.4 Support signals

| Event | Fires when | Properties |
|---|---|---|
| `support_email_sent` | user emails support@ | `subject_category` (auto-classified) |
| `docs_page_viewed` | user views docs | `docs_page_slug` |
| `cli_help_invoked` | `mp help <command>` | `command` |

---

## 2. User properties (PostHog identify)

Set on every user via `posthog.identify()`:

```js
{
  $email: user.email,
  plan_tier: "free" | "pro" | "team" | "business",
  signup_date: <iso>,
  signup_source: <utm_source>,
  company: <if_provided>,
  role: <if_provided>,   // founder / engineer / pm / other
  last_active: <updated_on_every_session>,
  project_count: <dynamic>,
  req_count: <dynamic>,
  activated: <bool>,
  cli_installed: <bool>,
  mcp_connected: <bool>,
  is_beta_cohort: <bool>   // true for Sprint C recruits
}
```

---

## 3. Cohort definitions

Defined in PostHog dashboards + code-level:

- **Beta Cohort** (Sprint C): users with property `is_beta_cohort = true`, signed up between Jun 2 and Jun 15, 2026
- **Activated**: users who emitted `req_created_5th` within 72 hrs of signup
- **Retained D7**: users with `last_active` ≥ 7 days after `signup_completed` and session duration ≥ 5 min
- **Paying**: users with `plan_tier != "free"` AND `payment_completed` event exists
- **Power user**: activated AND `graph_viewed_first` AND `dependency_created_first`

---

## 4. Dashboards (to build in PostHog)

### Dashboard 1: Sprint C Funnel (launch-gate read)

| Row | Metric |
|---|---|
| 1 | Waitlist → Signup conversion % |
| 2 | Signup → Onboarding-complete % |
| 3 | Signup → First-req-created % |
| 4 | Signup → Activation (5 reqs + graph view) % |
| 5 | Activation → D7 retention % |
| 6 | D7 → Payment % |

### Dashboard 2: Feature adoption

| Row | Metric |
|---|---|
| 1 | % activated users who opened graph view |
| 2 | % activated users who created ≥ 1 dependency edge |
| 3 | % activated users who installed CLI |
| 4 | % activated users who connected MCP |
| 5 | % activated users who posted ≥ 1 comment |
| 6 | % activated users who configured Linear integration |

### Dashboard 3: PMF health

| Row | Metric |
|---|---|
| 1 | Sean Ellis Very% (manual input from Tally survey) |
| 2 | NPS (manual input from Tally) |
| 3 | D7, D14, D30 retention curves by cohort |
| 4 | Churn rate (cancel events / paying users) |
| 5 | MRR (sum of active subscriptions) |

---

## 5. Sprint-by-sprint instrumentation rollout

### Sprint A (week 1-2)
- PostHog SDK installed in web app
- Core lifecycle events live: `signup_*`, `onboarding_*`, `project_created`, `req_created_*`, `graph_viewed_first`
- Feature flags infra verified (LaunchDarkly OR GrowthBook OR env-var-based)
- Dashboard 1 (funnel) built, read-only for internal team

### Sprint B (week 3-6)
- Feature-usage events added as features ship: `cli_*`, `mcp_*`, `comment_*`, `activity_*`, `assignee_*`, `linear_*`, `graph_layout_*`
- Dashboard 2 (feature adoption) built
- Stripe webhook integration live; revenue events wired
- Sprint A→B correlation check: does polish-era behavior differ from non-polish?

### Sprint C (week 7-8)
- Beta cohort property flag `is_beta_cohort = true` on all new signups during window
- Dashboard 3 (PMF) built and watched daily
- Daily standup reads: new signups, activation, any red-flag churn

---

## 6. Data quality guarantees

Events MUST be:
- **Idempotent**: duplicate event on same user in same 5-min window ignored at client
- **Typed**: properties match TypeScript `EventMap` (no free-form objects)
- **Timestamped**: server-side timestamp authoritative, not client clock
- **PII-safe**: no email or full name in properties (use `user_id` references only)

Events validation:
- Schema defined in `src/analytics/events.ts` with `zod` types
- E2E tests verify every user-facing event fires on expected action
- Weekly audit: random sample of 100 events reviewed for anomalies

---

## 7. Privacy & compliance (beta)

- PostHog is hosted in EU (if EU users included) — verify region
- Cookie banner on first visit (lightweight, 1-line: "We use cookies to remember your session and to see how the product is used. [Learn more]")
- Updated Privacy Policy to Sprint B exit (covers PostHog use, beta data retention)
- Beta user data retention: 12 months from last session; delete on request within 30 days

---

## 8. Kill criteria for observability itself

If by end of Sprint B week 3:
- PostHog events firing < 80% of expected volume → integration broken, prioritize fix over new features
- Data conflicts between PostHog and app DB → diagnose, likely double-counting or missing identify calls

If by end of Sprint C week 1:
- Can't compute D7 retention for beta cohort → fall back to manual weekly email check-in
- Activation rate appears 0% → instrumentation bug (activation definition too strict or events missing)

---

## 9. Quick reference card (laminate for daily standup)

**The 5 numbers that matter:**
1. New signups this week
2. Activation rate (new signups → 5 reqs)
3. D7 retention for Sprint C cohort
4. Paying users count
5. Sean Ellis Very% (updated day 14+)

**Red flags:**
- Activation rate < 30%
- D7 retention < 40%
- Zero paying users on Day 14
- Sean Ellis Very% < 20% (synthetic, Sprint A/B) or < 25% (real, Sprint C)

**Daily ritual (5 min)**:
1. Open Dashboard 1
2. Check new signups
3. Check activation funnel for regression
4. If red flag: block 30 min to diagnose root cause
