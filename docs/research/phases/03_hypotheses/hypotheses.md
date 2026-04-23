# Hypotheses (Phase 3)

Базируются на `docs/research/phases/01_context_clean/assumptions.md` (A1–A15), `docs/research/phases/02_desk/insights.md` (темы T1–T5 + surprises S1–S5), `docs/adr/ADR-002` (graph-first = latent need).

Все гипотезы имеют **numeric pass/fail criterion** и метод проверки. Применённые техники:
- Five Whys на top-3 болях
- Fishbone (Ishikawa) на T1 scope drift
- Assumption Reverse на high-risk assumptions (A1, A2, A6, A8)

---

## Five Whys — root-cause анализ

### T1 Scope Drift
- **W1**: Почему AI scope-creep? → добавляет нетребуемое.
- **W2**: Почему? → pattern-matching на "similar code" предлагает расширения.
- **W3**: Почему pattern-matching > spec? → нет обязательного binding к spec.
- **W4**: Почему нет binding? → spec в CLAUDE.md — prompt-level, не enforcement.
- **W5**: Почему prompt-level? → LLM-tooling не даёт code-level interception.
- **Root cause**: отсутствие обязательного code-level binding между spec и action → `H4`.

### T2 Context Loss
- **W1–W5**: prompt-based rules игнорируются; нет refresh spec в context; нет bidirectional sync external↔agent.
- **Root cause**: нет живой синхронизации spec и working context → `H9` (MCP-based live sync).

### T5 Rules Ignored
- **W1–W5**: prompt-rules — text, модель выбирает; RLHF tilts to "helpful" over rule-following.
- **Root cause**: prompt-rules — фундаментальное ограничение LLM. Нужен external enforcement. → `H4`.

## Fishbone на T1 Scope Drift (5 веток)

- **People**: solo без review; juniors; non-tech founders без контроля → `H2`, `H7`
- **Process**: нет baseline lock; open-ended prompts → `H6` (hard caps)
- **Tools**: LLM sampling non-deterministic; нет scope-boundary в tool-call; нет diff-before-commit → `H4`
- **Environment**: time pressure; one-shot sessions; нет persistent memory → `H3`, `H9`
- **Information**: spec не machine-readable; не linked to code; change-impact invisible → `H1`, `H10`

## Assumption Reverse

- **A1 (готовы визуализировать) Reverse → `H11`**: "Список достаточен; graph — overkill для >80% проектов <50 требований".
- **A2 (граф > дерево) Reverse** → покрыто `H11`.
- **A6 (готовы в отдельном сервисе) Reverse → `H12`**: "Git-native spec-файлы в репо рядом с кодом предпочтительнее SaaS".
- **A8 (scope creep top боль) Reverse → `H3.alt`**: "Context loss = equal/хуже boли, чем scope drift" (проверено в H3).

---

## Гипотезы (12 шт.)

### H1: Graph-first при equal functional parity
**Формулировка** (per ADR-002): "Для AI-vibe-coders при **равном функциональном paritи**, graph-based визуализация зависимостей требований предпочтительнее list/tree для задач scope-control и cross-project context-recovery."

**Источник**: A1, A2, A3 + adjacent signal Q22 (DIY Obsidian-clone). Desk не дал direct demand, но DIY-поведение указывает на latent need.

**Риск если неверна**: вся UI-парадигма продукта пересматривается; pivot на list-first.

**Метод**: Phase 4 synthetic panel, preference-test с 3 мокапами (list / tree / graph, equal functional parity).

- **Pass**: ≥50% персон выбирают graph как primary view.
- **Fail**: ≤30% — reject. Graph вырезается из MVP.
- **Inconclusive**: 30–49% — graph как secondary view.

---

### H2: Scope drift — top-1 боль
**Формулировка**: "Scope creep в AI-вайб-кодинге — топ-1 боль для solo-vibe-coders (стоит выше context loss, pricing, integrations)."

**Источник**: T1 (12 цитат, самый strong signal в desk). Fishbone показал — множественные причины у одной боли.

**Риск если неверна**: если context loss важнее — меняется primary JTBD MVP.

**Метод**: Phase 4 forced-ranking: "расположи по важности: scope drift / context loss / integration / pricing".

- **Pass**: scope drift — #1 у ≥70% solo.
- **Fail**: <40% или другая боль явно доминирует.

---

### H3: Context loss — равная severity к scope drift
**Формулировка**: "Context loss (within-session + cross-session amnesia) имеет equivalent или хуже severity к scope drift, что делает их co-primary jobs."

**Источник**: T2 (10 цитат), S2 (Linear-bridge как workaround), Q14 @Tab ("Requirements scattered across chat history. Hours lost in endless course-correction").

**Риск**: если validated вместе с H2 — MVP должен решать **обе** боли, не одну. Усложнение scope.

**Метод**: Phase 4 forced-ranking (часть H2) + открытые вопросы про private workarounds.

- **Pass**: context loss — top-2 у ≥60% solo.
- **Fail**: <40%.

---

### H4: Code-level enforcement > prompt-rules
**Формулировка**: "Пользователи при выборе между 'инструмент с prompt-based rules' и 'инструмент с hooks/code-level enforcement' выбирают второе при equal UX."

**Источник**: T5 + S1 ("Hooks enforce via code, not prompts. Claude doesn't get to choose whether to comply" — Q31 @minatoplanb).

**Риск**: если validated — MVP должен иметь enforcement layer (hooks), не только описательный. Техническая сложность.

**Метод**: Phase 4 preference-test между двумя мокапами подхода.

- **Pass**: ≥60% выбирают enforcement.
- **Fail**: <40%.

---

### H5: Linear/Jira — de-facto RM
**Формулировка**: "≥40% solo vibe-coders уже используют Linear/Jira/issue-tracker как de-facto requirements storage для AI-workflow."

**Источник**: S2 — целые daemon-стеки строятся вокруг Linear (Q33–Q35). Issue tracker де-факто выполняет RM-функцию.

**Риск**: если validated — migration-story должна включать import из Linear/Jira, а не только greenfield. Если rejected — migration-story проще.

**Метод**: Phase 4 открытый вопрос "где ты сейчас ведёшь spec/требования?".

- **Pass**: ≥40% упоминают Linear/Jira.
- **Fail**: <20%.

---

### H6: Hard scope caps — ценное feature
**Формулировка**: "Встроенный hard cap (3-3-5 rule, max N features в MVP scope) — ценное built-in feature, а не optional."

**Источник**: S4 — Specd built с hardcoded "max 5 features"; u/sakerbd сформулировал "3-3-5 rule" (Q25).

**Риск**: если rejected — фича опциональная. Если validated — проектируем enforcement для hard caps.

**Метод**: Phase 4 scenario-question: "представь, что система отказывается принять 10-ю фичу в MVP scope — это ок или раздражает?".

- **Pass**: ≥50% считают приемлемым/valuable.
- **Fail**: ≤30%.

---

### H7: Primary segment — solo vibe-coders
**Формулировка**: "Solo vibe-coders (indie dev + freelance) — primary segment, превосходящий team leads и non-tech founders по intensity of pain + adoption speed."

**Источник**: T1+T2 цитаты в основном от solo (Cursor Forum, r/cursor, r/vibecoding). Team leads и non-tech founders в desk — слабое представительство.

**Риск**: если rejected в пользу другого сегмента — пересмотр GTM, позиционирования, pricing.

**Метод**: Phase 4 cross-segment comparison — pain intensity + willingness to try new tool.

- **Pass**: solo демонстрирует ≥1.5× intensity относительно secondary.
- **Fail**: intensity equal или меньше.

---

### H8: WTP ≥ 300 RUB/мес для solo (≈ $5/mo)
**Формулировка**: "Solo vibe-coders в 2026-04 готовы платить от $5/мо за продукт, решающий top-1 или top-2 pain."

**Источник**: docs/research/facts/market_size.md WTP-диапазон 300–1000 RUB/мо; ADR-001 требует re-validation.

**Риск**: если <$5 WTP → business model unsustainable в этом сегменте, pivot на team/enterprise.

**Метод**: Phase 4 price-sensitivity: "если продукт X стоит $5/мо, $10/мо, $20/мо — готов платить?".

- **Pass**: ≥40% подтверждают $5/мо readiness.
- **Fail**: <20%.

---

### H9: MCP-integration — must-have
**Формулировка**: "MCP-интеграция с Claude Code / Cursor / Windsurf — must-have для product-adoption, а не nice-to-have."

**Источник**: T5 — целая проблемная область; Q35 показывает что люди борются с OAuth, но продолжают строить MCP-integrations.

**Риск**: если rejected — MCP как v2 feature, MVP без него. Если validated — MCP в MVP day-1.

**Метод**: Phase 4 "без MCP продукт всё равно привлекательный?" — бинарный scenario.

- **Pass**: ≥60% подтверждают MCP как must-have / blocker.
- **Fail**: ≤30%.

---

### H10: Non-tree зависимости ≥30%
**Формулировка**: "В реальных vibe-coding проектах ≥30% требований имеют ≥2 non-hierarchical связи (не только parent-of), делая дерево недостаточным structural model."

**Источник**: Core idea пользователя ("не древесная, а графовая структура"). Assumption A5.

**Риск**: если false (<10% non-tree) — граф избыточен, list/tree достаточно. H1 становится rejected по другой причине (не UX, а data structure).

**Метод**: Phase 4 persona-interview про реальные проекты — "опиши 5 требований твоего текущего проекта и их связи".

- **Pass**: ≥30% требований показывают non-tree pattern.
- **Fail**: <10%.

---

### H11 (Reversed A1/A2): Список достаточен для проектов <50 требований
**Формулировка**: "Для проектов <50 требований (≈80% solo use-cases) список + folder-структура — достаточный UX, graph — overkill."

**Источник**: Assumption Reverse A1+A2.

**Риск**: если validated — MVP targets only complex/mature projects; нужен scale-threshold logic.

**Метод**: Phase 4 segment-by-project-size: показываем граф проекту 10 требований vs проекту 100 требований, сравниваем usefulness.

- **Pass (H11 TRUE)**: ≥60% с <50 req предпочитают list, ≥60% с >50 предпочитают graph.
- **Fail (H11 FALSE)**: preference не коррелирует с размером.

---

### H12 (Reversed A6): Git-native spec-файлы > SaaS
**Формулировка**: "Для solo vibe-coders Git-native spec-файлы в репо (ReqView-style, .context/ folder) предпочтительнее SaaS-сервиса."

**Источник**: Assumption Reverse A6. Desk-data показывает что OpenSpec, Specd, Traycer — все file-based/Git-native.

**Риск**: если validated — pivot от SaaS на Git-native CLI/extension. Полностью меняет business model.

**Метод**: Phase 4 "где требования должны жить" — вопрос с 3 вариантами (SaaS / Git в репо / локальная app).

- **Pass (Git-native wins)**: ≥50% выбирают Git.
- **Fail (SaaS wins)**: <30% Git.

---

## Критическая таблица приоритетов

| H | Pass threshold | Если fail — импакт |
|---|----------------|--------------------|
| **H1** (graph-first) | ≥50% preference | UI-pivot на list-first |
| **H2** (scope drift top) | ≥70% | Primary JTBD переосмысляется |
| **H3** (context loss co-primary) | ≥60% top-2 | MVP scope разбухает или фокусируется |
| **H4** (enforcement > prompts) | ≥60% | Решает, включать ли hooks в MVP |
| **H10** (non-tree ≥30%) | ≥30% real non-tree | Blocker for graph-first (data model level) |
| **H12** (Git-native) | ≥50% → pivot | Полная смена business model |

Остальные (H5, H6, H7, H8, H9, H11) — влияют на feature-scope и GTM, не на fundamentals.

## Что проверяется в Phase 4

Все 12 гипотез прогоняются через **15–20 synthetic персон** с forced-ranking + preference-tests + scenario-questions. Каждая гипотеза получает verdict: `validated | rejected | inconclusive` + rationale.

**Критически**: H1, H4, H10, H12 — determinants парадигмы продукта. Их verdict определяет, какой MVP вообще строим.
