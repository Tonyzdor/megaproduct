# Creative Net Debate Sessions (Phase 9, Run 1)

7 personas: **CPO** (strategy), **CMO** (positioning), **CTO** (architecture), **UX** (design), **Dev** (engineer), **User** (P01 Alex solo vibe-coder), **Skeptic**.

Debates on 7 topics. В каждом — Opening → Round 1 positions → Round 2 cross-critique → Decision.

---

## Topic A: Primary tagline choice

**Opening (CPO)**: "Нам нужен tagline, который отличает нас от Linear/Jira ('general PM') и от DIY-tools (OpenSpec, Specd — 'individual hacks'). 3 candidates:
1. 'Lock your scope. Your AI assistant honors it.'
2. 'Requirements graph that AI can't violate.'
3. 'Stop vibe-coding chaos. Define what's in, block what's not.'"

### Round 1 positions

**CMO**: "#1 — best. 'Lock' implies control, 'honors it' — respect. Short, active, direct benefit. #2 — 'graph' пугает newbies (H1 50% verdict); 'AI can't violate' звучит confrontational. #3 — слишком negative, 'chaos' уже тренчит как meme."

**CTO**: "#1 — aligns with our strongest signal (H4 80%). Mentions AI explicitly — resonance с target. #2 — 'graph' — premature commit (H1 borderline, adaptive UI). #3 — 'chaos' обобщающий."

**UX**: "#1 — conversational, as if говоришь с пользователем. Passes 5-second test. #2 звучит technical. #3 слишком loud."

**Dev**: "#1. Implies one clear action: 'lock'. Developers love verbs that map to features. #2 'graph' — overclaim, мы adaptive. #3 — doesn't clarify what product does."

**User (P01 Alex)**: "#1 резонирует — я теряю часы because AI не honors scope. #2 'requirements graph' — умный, но я бы не кликнул на сайт с этим заголовком. #3 — cringe-ish, я знаю что vibe-coding chaos, мне нужно решение."

**Skeptic**: "#1 — но 'lock' has negative connotation в coding (lockout, deadlock). Может не fit для разработчиков. Альтернатива: 'Anchor your scope'? Или 'Enforce your scope'? Первый — warmer, второй — closer к H4 language."

**CMO responds к Skeptic**: "Point taken. 'Enforce' — strong но потенциально harsh. 'Lock' — technical, familiar в dev контексте (commit lock, schema lock). 'Anchor' — softer но vague."

### Round 2 cross-critique

- UX says to Skeptic: "Actually в devtools 'lock' is familiar — 'lock file' (package-lock.json), 'lock version'. Not negative."
- CPO synthesizes: "Keep 'Lock your scope. Your AI assistant honors it.' as primary. 'Enforce' как alternate hero-testing later."
- User: "Добавил бы badge 'Free forever for solo projects' на hero — дает trust сразу."

### Decision: **#1 primary**. Test alternative "Enforce your scope..." post-launch.

Secondary tagline (for devtools sub-audience): "AI-native requirements enforcement."

---

## Topic B: Hard cap UX — visible badge vs hidden

**Opening (CPO)**: "Hard cap — наш core differentiator (H6 80%). Должен быть prominent? Или только при approach limit?"

### Round 1

**UX**: "Always-visible badge (e.g., '4/5 locked') в top-right milestone header. Creates salient awareness. Prevents surprise 'blocked' moment. Reduces F14 scope-creep risk."

**CPO**: "Agree — visibility = discipline. Hidden badge — тот же effect как Notion's "unlimited" (users forget, then overload)."

**Dev**: "Badge is trivial. Force trade-off modal — more complex but justified."

**User (P01)**: "Show me where I'm at. 4/5 is motivating — '1 more slot, make it count'. Surprise block = frustration."

**CMO**: "Badge = marketing opportunity. Demo видео показывает '4/5'. Feel like progress bar → gamified."

**CTO**: "Implementation trivial — counter query."

**Skeptic**: "Badge может create 'cap-filling' anti-behaviour — users feel compelled заполнять 5/5. Need to communicate 'this is not a goal, it's a ceiling'. Maybe 'up to 5' rather than '0/5 → 1/5 → ...'. Default 3?"

### Round 2

- UX responds: "Skeptic good — phrasing 'X/5' implies target. Alternative: '1 of 5 max'."
- CPO: "default cap 3 — smaller forces more discipline. 5 — too lenient maybe?"
- Dev: "3 — simpler to demo. Easy to remember."
- User: "3 feels right for indie project milestone. 5 — для team."

### Decision:
- **Visible badge, phrasing: "2 of 3 max (can change)"**
- **Default cap 3** (was 5).
- **Force trade-off modal** при attempt exceed: "You're at 3/3. To add, remove one:"
- "(can change)" hint — user understands value configurability.

---

## Topic C: AiSuggestion default status

**Opening (CPO)**: "MCP-agent proposes new requirements. Default status: pending (requires explicit accept) or draft (user explicitly promotes)?"

### Round 1

**Dev**: "Pending default — creates notification badge. User must handle, cannot ignore. Matches F14 scope-creep mitigation."

**UX**: "Agree — pending is visible. Draft is silent → reqs accumulate unseen."

**User (P01)**: "If I go to MCP-integrated session, 5 suggestions → pending. I see badge, open review, accept 2 reject 3. Good flow."

**CPO**: "Pending aligns с hard cap — even if agent proposes, it doesn't count toward cap until accepted."

**Skeptic**: "Issue: if I have 20 pending suggestions, review fatigue → I just click 'accept all'. Defeats purpose."

**UX responds**: "Batch-review UI: card swipe (keep/skip/reject), like Tinder. Engaging. tworeqs had это — Review Mode."

**CMO**: "Pending + badge + review UI = teachable habit. Fits 'protection' messaging."

### Round 2

- CTO: "Pending creates state explosion (20+ pending reqs если heavy MCP usage). Need TTL? Auto-archive if не reviewed в week?"
- Dev: "Yes, auto-archive to rejected после 14 days if ignored."
- Skeptic approves: "Auto-archive prevents badge spam."

### Decision:
- **Default MCP-proposed status**: pending
- **Batch-review UI**: swipe card mode
- **Auto-archive**: после 14 days pending → status rejected (recovery 30 days as usual)
- Badge в nav: "5 suggestions pending"

---

## Topic D: Onboarding flow

**Opening (CMO)**: "Demo project immediately vs guided questionnaire first?"

### Round 1

**UX**: "Demo project. 'Try it in 10 seconds' > 'Answer 7 questions'. P03 (junior) bounces from questionnaires."

**User (P01)**: "Demo. I want to click around, see graph/list, feel. Questions can come after я invested emotionally."

**CPO**: "Both. Demo first (2 min) → 'Want to start your project? Here's a 30-sec setup'."

**Dev**: "Demo project = static seeded Project record + 7 sample reqs + 3 edges. Easy."

**CMO**: "Demo can be highlight reel — 'look, scope locked → hook blocks unauthorized change'. 30-sec video tour."

**CTO**: "Sample project cycle concerns: do we seed into user's DB or use read-only mock? Read-only mock safer."

**Skeptic**: "Demo mode is great for visitors but для paying users — do we auto-create first project с template? Cold-start problem."

### Round 2

- CPO: "After demo, CTA: 'Start from scratch' or 'Copy this demo as your first project'. Gives both paths."
- UX: "Template library в v2. For MVP, single demo = sample todo-app project."

### Decision:
- **MVP onboarding flow**:
  1. Landing page → "Try demo (no signup)" button
  2. 10-sec animated tour: add req → lock milestone → generate hook → graph view
  3. CTA: "Use for your project" → signup → option "Start blank" / "Start from this demo"
  4. If blank: empty project + hint "Add first requirement"
  5. If demo-clone: full sample project в их account

---

## Topic E: Hook-config gen — beta or hide?

**Opening (CMO)**: "H4 80% strongest signal. Should hook-gen be hero feature или advanced?"

### Round 1

**CMO**: "Hero. Differentiator vs competitors (Linear, Notion, Tessl, Kiro — no one generates hooks). Tagline aligns."

**CPO**: "Hero на landing page; в onboarding — progressive disclosure. Show after first req locked."

**Dev**: "Beta flag per F2 mitigation — Claude Code API может change. Users see 'beta' in UI, expect some rough edges."

**CTO**: "Beta flag on feature, but hero in messaging. Not contradictory — 'cutting edge'."

**UX**: "'Beta' badge — ok but explain: 'Automatic hook generation is in beta while we refine per-AI-tool compatibility. Works 95% of the time — let us know.'"

**User (P01)**: "Beta доверяется если честно. If it works 95% — ok. If breaks and I waste 2 hours — frustration."

**Skeptic**: "Telemetry + quick-escape: if hook-gen fails, 1-click 'Download CLAUDE.md instead' — graceful fallback. Don't trap users."

### Round 2

- Dev: "Graceful fallback already in P6 multi-export. Hook-gen fail → auto-suggests 'try manual CLAUDE.md sync?'"
- CMO: "Marketing copy: 'Auto-configure hooks for Claude Code, Cursor, Windsurf. (Beta — fallback to manual export if needed.)'"

### Decision:
- **Hero on landing**: hook-gen prominently shown
- **Beta badge** in UI с explanation
- **Graceful fallback**: hook-gen fail → UI suggests manual export
- **Telemetry**: track hook-gen success rate, internal metric

---

## Topic F: Mobile strategy

**Opening (UX)**: "Desktop-only MVP или mobile-capable view?"

### Round 1

**UX**: "MVP desktop-only. Mobile через collapsible outline (Crazy-8 #8) — v2. Force focus."

**CPO**: "Agree. Primary segment does edit on desktop. Mobile — read-only ок, но edit — premature."

**CMO**: "Non-goal explicit в landing: 'Optimized for desktop. Mobile companion coming.' Clear."

**Dev**: "Less work, less to test. Yes desktop-only."

**User (P01)**: "I'd check на mobile sometimes — 'what's my locked scope?'. Read-only mobile would be enough."

**CTO**: "Responsive CSS minimum — site doesn't break on mobile, but no mobile-specific UX."

**Skeptic**: "Non-tech founders (P10) using mobile more. Guest Link viewers likely mobile. At least Guest Link mobile-readable."

### Round 2

- UX pivot: "Agree — Guest Link **must** be mobile-friendly (since external viewers often mobile). Main app — desktop."
- Dev: "Guest Link static render, mobile-friendly. Main app — responsive минимум, не mobile-optimized."

### Decision:
- **Main app**: desktop-optimized, responsive CSS minimum (не break on mobile, но UX не tuned).
- **Guest Link view**: mobile-friendly must-have (external viewers).
- **Non-goal explicit**: "Full mobile app" — v2.

---

## Topic G: Version history UX

**Opening (UX)**: "Show history always (timeline visible) vs opt-in per-req?"

### Round 1

**UX**: "Opt-in icon на req card. Click → modal with history. Always-visible timeline — clutter."

**Dev**: "Append-only storage, render on demand. Opt-in trivial."

**User (P01)**: "I rarely check history. Icon is fine. Don't clutter main view."

**CPO**: "Agree opt-in. History is reference, not primary interaction."

**CMO**: "Audit-trail as selling point — 'full history for compliance'. Opt-in → casual users don't think about it, compliance-ready when needed."

**CTO**: "Opt-in saves render cost на large projects."

**Skeptic**: "Opt-in может hide the value. Badge 'N changes' на card — gives passive awareness."

### Round 2

- UX: "Compromise — icon on card с count badge. 'History (3)' inline. Click opens modal."
- Dev: "Counter query trivial."

### Decision:
- **History access**: small icon on req card with count badge ('↻ 3')
- **Modal**: click → timeline of versions, read-only in MVP
- **Revert**: NOT в MVP (per data-model lifecycle.md)
