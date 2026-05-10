# Skills Archive

Discovery skills для **закрытых** фаз (1, 3, 4, 6, 6.5, 8, 9). Helper'ы для Phase 2 (`desk-researcher`) и Phase 5 (`competitor-analyzer`) живут в `.claude/agents/`, не здесь.

Claude Code загружает skills только из `.claude/skills/` — папка `skills-archive/` невидима для loader. Это сделано чтобы skill-каталог отражал текущий этап (Sprint A → B), не накапливал шум от закрытых фаз.

## Что в архиве

| Skill | Phase | Статус |
| --- | --- | --- |
| `context-cleanup` | 1 | done |
| `hypothesis-generation` | 3 | done |
| `persona-generator` | 4 | done |
| `synthetic-interview` | 4 | done |
| `triz-synthesis` | 6 | done |
| `creative-toolkit` | 6 | done |
| `premortem` | 6.5 | done |
| `data-model-design` | 8 | done |
| `creative-net` | 9 | done |

## Восстановление

```
git mv .claude/skills-archive/<name> .claude/skills/<name>
```

Используй когда новая discovery-итерация требует фазу повторно (новый сегмент, новый JTBD цикл, открытие H1 после rejection).
