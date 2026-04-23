# Stimulus Production Notes

## Screens captured

1. `projects.png` — список проектов (3 seed-проекта)
2. `project_detail_list.png` — megaProduct MVP, list view
3. `requirement_detail.png` — раскрытое требование (Milestone lock with pre-gate and cascade)
4. `project_detail_graph.png` — force-directed graph view, detail pane пустой
5. `milestone_lock_kebab.png` — kebab-меню на locked milestone v0 Foundation Fix

## Observed UX issues (для interview notes)

### issue-001: Kebab-меню на milestone chip кликается в клиппер

Родительский контейнер milestone-bar имеет `overflow-x-auto`, что обрезает абсолютно позиционированное дроп-меню. Видно только узкий слайвер. Временно фикшено в скриншоте через inline-стиль (`overflow: visible`).

Фикс: portal через `react-dom/createPortal` или `position: fixed` + ручное позиционирование.

### issue-002: Селектор статуса в requirement_detail показывает "Draft" для accepted требования

`Milestone lock with pre-gate and cascade` в списке помечен как "Accepted", но в detail view селектор показывает "Draft". Расхождение между list и detail.

Может быть race между optimistic update и initial state, либо неправильный mapping при открытии. Требует проверки.

### issue-003: Нижний ряд orphan-нод в graph view

10+ изолированных нод визуально "прилипли" снизу viewport в одну линию. Это требования без edges. Визуально читается плохо — выглядит как footer-дерево или технический debug.

Альтернатива: группа "Unconnected" в отдельном swimlane или отфильтровать по умолчанию.
