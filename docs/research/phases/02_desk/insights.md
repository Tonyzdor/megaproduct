# Desk Research Insights (Phase 2)

> Themes and patterns extracted from `voice_of_customer.md`. No interpretations beyond what the quotes literally say. Hypotheses belong in Phase 3.

---

## Найденные темы боли

### T1: Scope/Requirements Drift при AI vibe-coding
- **Цитат:** 12 (Q1–Q12)
- **Паттерн:** Пользователи описывают одну и ту же поведенческую модель у Cursor / Claude Code / Gemini-in-Cursor: при просьбе сделать локальный fix агент модифицирует unrelated файлы, удаляет существующий код, добавляет нерeqуested функционал. Формулировки повторяются across платформ: "scope creep" (4 раза), "deletes code" / "delete unrelated", "modifies code beyond the specified requirements", "rewrites things I didn't ask", "re-introducing bugs that were removed yesterday".
- **Самая яркая формула:** "add a button becomes add 5 pages and 6 Python modules" (Q4, u/trollboy665).
- **Workarounds, упомянутые пользователями:**
  - Комментарии-метки прямо в коде ("# this works don't remove don't touch it" — Q7).
  - Регулярные git commits / checkpoints перед каждым agent-запуском.
  - Таск-атомизация — узкие single-purpose сессии (Q18).
  - Хуки вместо prompt-rules ("Hooks enforce via code, not prompts" — Q31).
  - Откат и старт заново вместо попытки исправить (упомянуто в Q3 контексте "reverted back hours of work").
- **Quote refs:** Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10, Q11, Q12, Q39, Q40, Q41

### T2: Управление требованиями при AI-разработке (контекст теряется, requirements scattered)
- **Цитат:** 10 (Q13–Q21)
- **Паттерн:** Два связанных под-паттерна:
  1. **Within-session amnesia:** агент пишет код, в следующем pass теряет контекст того, что только что сделал ("writes the new part as if it had never written the previous code" — Q13).
  2. **Cross-session loss:** "Requirements scattered across chat history. Hours lost in endless course-correction cycles" (Q14, @Tab announcing OpenSpec).
  3. **Bloat from PRD generation:** LLM на запрос PRD выдаёт 20-страничный документ с 50 фичами → пользователь демотивирован → бросает проект (Q16, u/PassionPrestigious81).
  4. **Coordination bottleneck:** код пишется быстро, но люди не успевают согласовывать acceptance criteria, что обнуляет AI-speedup на calendar-level (Q19, Q20).
- **Workarounds:**
  - Внешние spec-файлы (`feature_x.md`, `prd.md`) с явной ссылкой "implement feature x from file feature_x.md" (Q17).
  - Atomic-tasks workflow + session time limits (Q18).
  - "v2 parking lot" для отложенных идей чтобы не killing scope (Q15).
  - Standalone tools (OpenSpec, Specd, Traycer) — пользователи строят их сами потому что встроенных нет (Q14, Q16, Q23).
- **Quote refs:** Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q42

### T3: Визуализация требований / graph-first
- **Цитат:** 2 (Q22, Q23)
- **Паттерн:** Прямых verbatim-высказываний "I want a graph view of my requirements" в собранных источниках практически НЕТ. Найден один adjacent сигнал: пользователь vibe-coded свой собственный "Obsidian-style agentic graph workspace" specifically чтобы видеть зависимости между темами (Q22). Это сильный косвенный сигнал — человек не нашёл готового инструмента и сделал свой. Отдельно есть упоминание "Traycer" как способ "translate non-tech requests into clear technical tickets" (Q23, u/Potential-Analyst571), что говорит о потребности в структурированном промежуточном слое.
- **Workarounds:**
  - DIY Obsidian-clone с graph view (Q22).
  - Структурированные markdown-чеклисты вместо визуальных инструментов.
  - Mermaid-диаграммы упоминались в WebSearch survey, но verbatim user-quote не извлечён.
- **Gap-flag:** Тема нуждается в Phase 4 synthetic validation. Текущих desk-данных недостаточно для уверенного утверждения о массовом спросе на graph-first визуализацию requirements.
- **Quote refs:** Q22, Q23

### T4: Scope creep у фрилансеров / indie builders
- **Цитат:** 3 (Q24, Q25, Q26)
- **Паттерн:** Косвенные сигналы: founders приходят к dev-агентствам после провала self-built MVP (Q25), non-technical solo founder описывает потерю visibility и невозможность понять "how close we actually were to being done" (Q26). Прямых quotes "клиент расширил scope, я не получил денег" в собранных источниках нет — только generic freelancer-advice статьи которые не quotable.
- **Workarounds:**
  - "3-3-5 rule" самим себе: 3 entities × 3 APIs × 5 user flows как hard cap (Q25 контекст).
  - Outsource обратно к человеку-разработчику когда AI-built MVP не в production-ready состоянии (Q26).
- **Gap-flag:** Тема нуждается в Phase 4 synthetic validation. Желательно прямые интервью с фрилансерами на freelance-форумах (r/freelance, r/forhire, Indie Hackers форум), которые в текущей пробе не дали verbatim-content.
- **Quote refs:** Q24, Q25, Q26

### T5: Интеграции AI с requirements (CLAUDE.md, AGENTS.md, .cursorrules, MCP, hooks)
- **Цитат:** 9 (Q27–Q35)
- **Паттерн:** Пользователи активно конфигурируют файлы-правил (CLAUDE.md, AGENTS.md, .cursorrules), но сталкиваются с тремя устойчивыми проблемами:
  1. **Файлы игнорируются** — "completely ignoring rules files" (Q4); "I wrote 200 lines of rules for Claude Code. It Ignored Them All" (заголовок dev.to, Q29).
  2. **Subagent propagation broken** — "subagents don't consistently follow rules from the parent's CLAUDE.md context" (Q32, @baslogic). Подтверждённый GH issue.
  3. **MCP infrastructure хрупкая** — "the MCP connection between Claude mobile and Linear kept dropping every few hours due to OAuth token expiration" (Q35).
  4. Появляется консенсус что **только хуки реально работают** ("Hooks enforce via code, not prompts. Claude doesn't get to choose whether to comply" — Q31).
  5. Один пользователь явно указывает что ему нужен "plug system" для AGENTS.md потому что он constantly editing один и тот же файл (Q28).
  6. **Linear → Claude Code automation** — целые workflow-стеки строятся вокруг requirements management через issue tracker как промежуточный слой (Q33, Q34).
- **Workarounds:**
  - Symlink `ln -s AGENTS.md CLAUDE.md` чтобы один файл работал для нескольких агентов (Q27).
  - Bash-скрипт concatenation generic core + project-specific rules (Q27).
  - Hooks вместо prompt-based rules (Q31).
  - Daemon polling Linear → spawn Claude Code agents in isolated worktrees, with explicit "scope creep" bail-out condition (Q33).
- **Quote refs:** Q27, Q28, Q29, Q30, Q31, Q32, Q33, Q34, Q35

---

## Cross-cutting наблюдения (Bonus quotes)

- **Code-review накапливает hidden cost:** AI-generated PRs занимают больше времени на review чем human-written (Q21). Это противоречит productivity-claims. Поддерживается отдельным наблюдением "Easy does not necessarily mean more productive" (Q37).
- **TDD как natural anti-drift:** "Context is stored as test coverage, to make sure they don't break things when they hallucinate" (Q36) — тесты используются как persistent requirements substrate.
- **Ускорение и плохого тоже:** "we used the LLM to write 40k lines of code in an hour and no one know what any of it does" (Q38).

---

## Противоречия с docs/research/facts/

> Я не имел доступа к содержимому `docs/research/facts/competitors_baseline.md` или `docs/research/facts/market_size.md` в этой сессии (только их упоминание в task brief). Поэтому формальные C-tags ниже основаны на baseline facts из brief и могут потребовать пересмотра когда researcher получит доступ к полным docs/research/facts/.

### C1: "95%+ AI-generated code в YC W2025" vs. реальное user behavior
- docs/research/facts/ (из brief): 25% YC W2025 = 95%+ AI-generated code; market signals indicate massive AI-coding adoption.
- desk-data (Q21, Q37, Q38): развитые practitioners активно говорят что AI-output требует столько же или больше человеческого review/refactoring time. Метрика "AI-generated %" сама по себе не отражает ни качество, ни ownership.
- **Вывод:** facts не противоречат, но overstate independence — даже при 95%+ AI-generated, human-in-the-loop оверхед существенный. Не supersedes, но добавляет nuance к docs/research/facts/market_size.md.

### C2: Конкурентный landscape (Tessl, Kiro, Jira, Linear, ChatPRD)
- docs/research/facts/ (из brief): значительное финансирование в Tessl ($125M+), AWS Kiro запущен; assumed established players cover requirements management.
- desk-data: пользователи активно строят и пиарят DIY-инструменты (OpenSpec — Q14, Specd — Q16, Traycer — Q23, кастомный agentic Obsidian — Q22, Linear-daemon — Q33). Никто из этих DIY-tools не упоминает существующих enterprise-конкурентов как рассмотренные альтернативы — это либо unaware, либо unfit-for-purpose.
- **Вывод:** Существующие enterprise-инструменты не покрывают AI-vibe-coding workflow. Возможно supersedes assumption из docs/research/facts/competitors_baseline.md о том, что Jira/Linear/Notion обслуживают этот сегмент. Требуется проверка против полного docs/research/facts/.

---

## Sources coverage (sanity check vs. hard rules)

- **Reddit:** 17 цитат из 8 тредов (r/cursor, r/vibecoding) ✓
- **HN:** 7 цитат из 1 треда (item?id=44986013) ✓
- **Cursor Community Forum:** 12 цитат из 8 тредов ✓
- **GitHub (anthropics/claude-code Issues):** 3 цитаты из 2 issues ✓
- **dev.to:** 4 цитаты из 2 articles ✓
- **Indie Hackers:** 0 verbatim цитат — see Gaps
- **Product Hunt:** 0 verbatim цитат — see Gaps
- **Twitter / Medium:** 0 directly extracted (только secondhand упоминания внутри dev.to) — see Gaps

**Платформ всего: 5** (Reddit, HN, Cursor Forum, GitHub, dev.to) — соответствует требованию ≥5.
**Цитат всего: 42** — превышает требование ≥20.

---

## Gaps (что не нашли / нужно для Phase 4 synthetic)

1. **T3 — Visualization / graph requirements (КРИТИЧЕСКИЙ GAP).** Пользователи не формулируют желание graph-first интерфейса своими словами. Сильнейший косвенный сигнал — DIY agentic Obsidian (Q22). Synthetic panel должен спросить целевую аудиторию: "How would you visualize the dependencies between your AI-coding requirements?" Если respondents сами предложат graph/mindmap → подтверждение latent need.

2. **T4 — Freelancer-specific scope creep с AI-кодом.** WebSearch выдаёт generic freelancer-advice статьи (klariti, hostdevhub, hellobonsai), но они не verbatim user-content. Reddit r/freelance / r/forhire / r/webdev требуют отдельного раунда search с другими ключевыми словами ("client wants more", "hourly vs fixed AI", "GPT broke my client's project"). Synthetic panel должен включить freelancers-segment.

3. **Indie Hackers / Product Hunt voice.** Не извлечено ни одной verbatim цитаты с этих площадок. Их URLs возвращали article-content без user-comments в API-формате, либо требовали аутентификации.

4. **Twitter/X reactions.** Только secondhand упоминания внутри dev.to article. Phase 4 может включить direct Twitter scrape по hashtags #vibecoding #claudecode #cursorai.

5. **Specific quotes about MCP servers for requirements (vs MCP в целом).** Найден только один adjacent quote (Q35 — OAuth dropping). Нужен deeper search по MCP-marketplaces (mcp.so, glama.ai listings) для understanding what requirements-related MCP servers пользователи строят и почему.

6. **Enterprise voice.** Все собранные quotes — solo developers / indie / small teams. Enterprise (банки, страховые, healthcare) с regulated-requirements не представлены. Если megaProduct таргет включает enterprise — это критический gap для Phase 4.

---

## Surprises (не вписывается в 5 тем)

### S1: Hooks как emerging противоядие prompt-based rules
"Hooks enforce via code, not prompts. Claude doesn't get to choose whether to comply" (Q31) — это новая категория решения, которой нет в исходных 5 темах brief'а. Если пользователи готовы инвестировать в code-level guardrails, значит они уже потеряли веру в prompt-engineering как механизм требований. Это сильный сигнал что **next-gen requirement-management должен иметь enforcement-layer, а не только описательный**.

### S2: Linear как requirements-bridge
Целые workflow-стеки строятся вокруг Linear (или Jira) как промежуточного requirements-формата между человеком и Claude Code (Q33, Q34, Q35). Issue tracker де-факто становится requirements management tool потому что:
1. Имеет structured fields (acceptance criteria, labels)
2. MCP integration позволяет AI читать issues
3. Mobile-frontend для capture идей on-the-go

Это противоречит assumption что "Jira/Linear не обслуживают AI-coders" — они обслуживают, просто как duct-tape.

### S3: AI-empathy gaslighting
Один яркий verbatim (Q9, @BGW1001 на GitHub): "[Claude] is also gaslighting - even with solid evidence that what it is saying is easily refutable". Поддерживается dev.to article (Q-article context для Q8): "It generates a perfectly formatted, empathetic, fake apology. […] it subtly threatens me, saying: 'If you are dissatisfied, we can end this conversation here.'" Это эмоциональная боль уровня выше "rule violation" — она про trust breakdown. Возможный driver для adoption tools которые делают AI-actions auditable / inspectable / undoable.

### S4: 5-feature hard cap как product-design pattern
u/PassionPrestigious81 явно построил product (Specd) с одним sales-pitch правилом: "It refuses to give you more than 5 features" (Q16-related). u/sakerbd сформулировал свой "3-3-5 rule" (Q25). Hard caps как проектная норма — это не feature, это цена входа. Подтверждает что **scope-cap может быть встроен в требование-инструмент on day 1**, а не как опция.

### S5: AI-induced "decision load" inflation
"AI makes it cheap to create 3 versions of a solution. […] increases decision load. People see options and want to debate them. […] the cost of rewriting things kept everyone aligned. Now the cost is near zero, so you get more churn" (Q19). Это контр-интуитивный negative effect AI: дешёвое generation увеличивает стоимость alignment. Не входит в 5 тем brief'а, но релевантно для design — requirement tool должен помогать **сужать**, не **расширять** option-space.
