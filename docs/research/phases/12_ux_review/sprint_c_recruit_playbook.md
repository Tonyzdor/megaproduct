# Sprint C Recruit Playbook

> **Companion to**: `iteration_plan.md` §5
> **Goal**: recruit 20 active beta users from the "ex-engineer non-tech founder" segment in 2 weeks (Jun 2 — Jun 15, 2026).
> **Owner**: Founder (Anton) + optional part-time outbound helper
> **Budget**: $99 Sales Nav + ~10 hrs/week founder time
> **Expected funnel**: 100 qualified leads → 40 first-touches → 20 signups → 20 activations

---

## 1. ICP (Ideal Customer Profile)

**Primary ICP** (target 70% of leads):
- Title: Founder, CEO, Co-founder (NOT CTO — they code and don't need our tool)
- Previous role: Software Engineer at FAANG, Stripe, Shopify, Airbnb, Uber, or similar
- Company stage: 2-10 person startup, pre-seed to Series A
- Geography: US + Canada + UK + Western Europe (English-speaking)
- Company age: < 3 years
- Tool signals (soft): uses Notion publicly for docs, mentions "requirements" or "specs" in tweets/posts

**Secondary ICP** (target 20%):
- AI-first PM at startups (ChatPRD userbase ideal)
- YC alumni batch W24-W26, any role

**Tertiary ICP** (target 10%):
- Tool-building developers in Indie Hackers community who explicitly asked for MCP or CLI-first tools

**Hard exclusions** (drop immediately):
- Large-enterprise (>50 employees)
- Regulated industry founders (safety-critical firmware, healthcare devices)
- Non-English speakers (for Phase 13 beta; English-only MVP)
- ML researchers

---

## 2. Channel mix

### Channel A — YC alumni (target 30 leads)
- **Source**: YC Slack + YC public alumni directory + Bookface (if accessible)
- **Approach**: warm intros first (3-5 founder network), then cold DMs
- **Ask-rate budget**: 1 ask per week per intro contact (don't burn social capital)
- **Expected conversion**: 30 touchpoints → 8 conversations → 5 signups (17% e2e)
- **Owner**: Founder personally

### Channel B — LinkedIn Sales Navigator (target 50 leads)
- **Filter**: "Founder OR CEO" + Past company: "Google OR Meta OR Stripe OR Amazon OR Apple OR Shopify OR Airbnb OR Uber" + Company size: "2-10 employees" + Location: "United States OR United Kingdom OR Canada"
- **Enrichment**: export list → enrich with email via Hunter.io free tier
- **Outreach**: LinkedIn connection request + personalized note. Skip InMail (low reply rate).
- **Expected conversion**: 50 connection requests → 20 accept → 8 conversations → 8 signups (16% e2e)
- **Owner**: Founder + optional outbound helper

### Channel C — Indie Hackers + Hacker News + Reddit (target 20 leads)
- **Indie Hackers**: single long-form post titled *"I built a requirement-graph tool for ex-engineer founders — looking for 10 beta users"*. Posted in `building-for-founders` category.
- **Hacker News**: `Show HN: megaProduct — requirements OS for ex-engineer founders`. Post on Tuesday 9am PT for maximum visibility.
- **Reddit**: `r/startups`, `r/Entrepreneur`, `r/ycombinator` — soft post (question framing: "How do ex-eng founders track product requirements?")
- **Expected conversion**: 20 people reach out → 7 signups (35% e2e — community-sourced users self-select higher)
- **Owner**: Founder (all posts personally authored)

### Channel D — fallback if A+B+C don't hit target
- **LinkedIn paid sponsor**: $500/week, target the same filter as Channel B
- **Warm-intro blast via 5 closest founder friends**: each intro’s friend refers 2-3 more
- **Content-led**: author 1 blog post on "ex-eng founder requirement workflow" and seed it via Twitter + LinkedIn + Reddit

---

## 3. DM / outreach templates

### Template 1 — Warm intro (via mutual connection)

> Hey [NAME], hope you're well! I'm building a small tool called megaProduct — think "graph-based requirements tracker for ex-engineer founders who miss writing specs but don't want full Jira." I remember you mentioning how you manually draw dependency graphs in Notion — that's pretty close to the problem I'm trying to solve. I'm looking for 10 founders to try the v1 beta (free for 3 months, $20/mo after if you stick). Would you be up for a 20-min look next week?
>
> [LINK TO WAITLIST]

**Customization for each**: 1 sentence referencing their specific company + 1 sentence tying to their workflow

### Template 2 — LinkedIn cold (first touch, with connection request)

> Hi [NAME] — I noticed you went from [ex-company] to founding [current company]. I'm building a requirements tool specifically for ex-engineers who are now running the product side (think: you're the one writing specs but not the one writing the code anymore). Looking for 20 beta users. 20-min call if curious?

**Reply-rate budget**: expect ~25% reply. Don't follow up more than twice.

### Template 3 — Indie Hackers long-form post

Title: *"I'm 6 months in building a requirement-graph tool for ex-engineer founders — what I've learned"*

Body (outline, not pre-written):
1. Who I am (1 para)
2. Problem I noticed at my previous company (1 para)
3. What we built + 3 screenshot stimuli
4. What synthetic UX research showed me (brief PMF finding: 1/20 Very, but the 1 is my target segment)
5. Open call for 10 beta users with 3-month free access
6. Link to waitlist + Twitter

Length: 600-800 words. No marketing speak. First-person, reflective.

### Template 4 — Hacker News "Show HN"

Title: `Show HN: megaProduct — requirements OS for ex-engineer founders (graph + CLI + MCP)`

Body:
- 2-sentence product description
- 1 sentence on why it exists (founder-pain origin)
- Link to landing + docs + GitHub (if any parts are OSS)
- Pricing tiers
- "Feedback welcome, I'm in the comments"

**Tactical**: author replies to every comment within first 3 hrs. Be generous with criticism acknowledgment.

---

## 4. CRM / tracking structure

Use Airtable free tier or simple Google Sheets:

| Lead Name | Company | Source | Channel | Stage | First Touch | Last Touch | Replied | Signed Up | Active (D7) | Sean Ellis (D14) | NPS | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| …  | | YC alumni | A | Touched / Replied / Booked call / Signed up / Activated / Surveyed / Paying / Churned | 2026-06-02 | | | | | | | |

**Fields to enforce daily discipline**:
- Every touchpoint logged day-of (5-min daily ritual)
- Stage transitions logged with date
- No lead older than 5 days in "Touched" without follow-up (otherwise mark "Cold")

**Weekly reports**:
- Touchpoints sent (by channel)
- Reply rate by channel
- Signups
- Activations
- Delta from previous week (trend positive/negative)

---

## 5. Two-week cadence

### Week 1 (Jun 2 — Jun 8)

**Monday**:
- Publish Indie Hackers post (9am PT)
- Send 15 LinkedIn connection requests (Channel B)
- DM 5 warm-intro leads (Channel A)

**Tuesday**:
- Publish HackerNews Show HN (9am PT)
- Monitor HN comments + reply to each within 3 hrs
- Send 10 more LinkedIn connection requests

**Wednesday**:
- DM 10 more YC alumni (Channel A)
- Follow-up on LinkedIn connections accepted yesterday (pre-drafted follow-up)

**Thursday**:
- Mid-week metrics review: how many touchpoints, reply rate, signups?
- If < 10 total touchpoints/day, increase cadence. If > 20, quality-focus.
- Post on Twitter: "Just opened beta, looking for ex-eng founders — [waitlist]"

**Friday**:
- End-of-week metrics review
- Send 5 Reddit posts (r/startups, r/Entrepreneur, r/ycombinator, r/SaaS, r/IndieHackers)
- Total target: 50 touchpoints by end of week

**Weekend**: rest. No outreach. Founder regenerates for week 2.

### Week 2 (Jun 9 — Jun 15)

**Monday**:
- Week-1 synthesis: which channel/template worked? Double down.
- Start onboarding calls with signed-up users (20 min each, max 4/day)

**Tuesday-Thursday**:
- Onboarding calls + live product walkthroughs
- Send follow-up touches to Week-1 non-repliers (max 1 follow-up per lead)
- Monitor PostHog for activation: who has created ≥ 5 reqs?

**Friday (Day 14)**:
- Send Sean Ellis survey email to all users who have been on product ≥ 14 days
- Parallel: book 30-min qualitative calls with top 5 most-engaged users
- Computes: Sean Ellis %, NPS, D7 retention, paying count

**Weekend (Day 15)**:
- Full Sprint C exit review
- Write `synthesis/sprint_c_exit.md` with numbers + qualitative
- Decide: launch-gate passed? → Phase 13. Failed? → ADR-011.

---

## 6. Onboarding call script (20 min)

**Minute 0-2**: Intro. "Hey [NAME], super grateful you signed up. I run megaProduct personally — this is a beta. My goal today is to watch you use the product for 10 min then ask 3 quick questions."

**Minute 2-12**: Watch user navigate. Open their screen via Loom or Zoom share. Key things to notice:
- Do they understand the onboarding?
- Where do they get stuck?
- What do they ignore?
- What do they use without prompting?

**Minute 12-17**: Ask 3 questions:
1. "What would make you keep using this past the free trial?"
2. "If you had to describe this tool to a founder friend in one sentence, how would you?"
3. "What did you expect to find that you didn't?"

**Minute 17-20**: Close loop. "We're planning updates over the next 4 weeks. If anything comes up, here's my calendar link." Invite to small private Slack of beta users.

**Post-call**: log observations into PostHog as `onboarding_call_insight { user_id, insights_json }`

---

## 7. Kill criteria & fallback plan

If at end of Week 1:
- **< 10 signups** → Channel mix is broken. Pivot to Channel D (paid LinkedIn + content) for Week 2. Extend Sprint C by 2 weeks.
- **< 5 signups AND < 20 touchpoints** → outreach is not shipping. Dedicate 2 days straight to outbound-only. Consider hiring part-time outbound helper for Phase 13.
- **0 signups AND LinkedIn reply rate < 5%** → messaging is wrong. Iterate copy with 3 variants. A/B test 15 each.

If at end of Week 2:
- **< 15 active users** → extend beta window 2 more weeks. Do NOT run Sean Ellis survey yet (survey requires ≥ 15 Day-14 users for statistical meaning).
- **15-20 active AND Sean Ellis returns 25-40%** → borderline launch decision. Consider 1 more sprint of P0 deepening.
- **≥ 20 active AND Sean Ellis ≥ 30%** → full launch gate (per iteration_plan §2.3).

---

## 8. Qualitative capture (beyond survey)

Every call, every email reply, every beta user Slack message goes into a running doc:

**Path**: `docs/research/phases/12_ux_review/beta_qualitative.md`

**Format**:
```
## 2026-06-XX | P-beta-XX (NAME, company)

- Call / Email / Slack (choose)
- Surprise: ...
- Frustration: ...
- What they'd pay more for: ...
- Quote (verbatim, with permission): "..."
- Actionable insight: ...
- Sean Ellis guess (pre-survey): Very / Somewhat / Not
```

This doc feeds into Sprint C synthesis and next ADR.

---

## 9. Post-Sprint C hand-off

After Sprint C exit decision:

**If launch-gate passes**:
- Export all beta users → convert to paying (with 3-month grandfather) → seed Phase 13
- Write launch announcement thread (Twitter + LinkedIn + IH + HN)
- Public pricing page live
- Waitlist → self-serve signup

**If launch-gate fails**:
- Write ADR-011 with pivot direction
- Email all beta users with transparent update: "Here's what we learned, here's what we're doing next"
- Keep beta access open (don't sunset product)
- Plan next sprint cycle

**In either case**:
- Log all Sprint C learnings in `thought_log.md`
- Update `CHECKPOINT.md` with Phase 12/13 transition state
- Schedule 2-day founder retrospective on Sprint C process

---

## 10. Checklist for kickoff day (Jun 2, 2026)

- [ ] Sales Navigator subscription active
- [ ] Airtable / Google Sheet CRM populated with 50+ lead candidates from YC directory
- [ ] All 4 DM templates personalized for first batch
- [ ] Indie Hackers post drafted, ready for Monday 9am publish
- [ ] Hacker News account warmed up (no karma-farming, just legitimate)
- [ ] Landing page + pricing page live
- [ ] Waitlist form accepting signups
- [ ] PostHog tracking signup + activation events
- [ ] Loom account ready for onboarding call recording
- [ ] Beta users private Slack workspace created
- [ ] Grandfathering policy written into ToS (3-month free → $20/mo)
- [ ] Founder's calendar has 10 hrs/week blocked for outbound + calls
