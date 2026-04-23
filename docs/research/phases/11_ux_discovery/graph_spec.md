# Graph View Spec — megaProduct Dog-fooding Example

28 нод, 7 кластеров, ~15 cross-branch dependencies, baseline boundary, drift indicators.

## Node map

### Auth (5 nodes)
| ID | Title | Status | Notes |
|----|-------|--------|-------|
| AUTH-01 | GitHub OAuth | ✅ done | baseline |
| AUTH-02 | Email magic-link | ✅ done | baseline |
| AUTH-03 | Session mgmt | ✅ done | baseline |
| AUTH-04 | Account settings | 🔄 in-prog | baseline |
| AUTH-05 | Account deletion | 🔵 draft | baseline |

### Requirements CRUD (4 nodes)
| REQ-01 | Create req manually | ✅ done | baseline |
| REQ-02 | Import from doc | ✅ done | baseline |
| REQ-03 | Inline edit | ✅ done | baseline |
| REQ-04 | Bulk operations | 🔵 draft | baseline |

### Milestones (3 nodes)
| MILE-01 | Create milestone | ✅ done | baseline |
| MILE-02 | Lock + hard cap | ✅ done | baseline |
| MILE-03 | Force trade-off | 🔄 in-prog | baseline |

### Views (3 nodes)
| VIEW-01 | List view | ✅ done | baseline |
| VIEW-02 | Graph view | 🔄 in-prog | 🟡 added Apr 5 |
| VIEW-03 | Kanban view | 🔵 draft | 🟡 added Apr 10 |

### Hook-gen (3 nodes)
| HOOK-01 | Claude Code hooks | 🔄 in-prog | baseline |
| HOOK-02 | Cursor rules | 🔵 draft | baseline |
| HOOK-03 | Windsurf config | 🔵 draft | 🟡 added Apr 12 |

### Export + MCP (4 nodes)
| EXP-01 | CLAUDE.md export | ✅ done | baseline |
| EXP-02 | Multi-format | 🔄 in-prog | baseline |
| MCP-01 | OAuth connect | 🔴 blocked | baseline (blocked by AUTH bug) |
| MCP-02 | Live sync | 🔵 draft | baseline |

### Guest Link (2 nodes)
| GUEST-01 | Generate link | ✅ done | baseline |
| GUEST-02 | Branded portal | 🔵 draft | 🟡 added Apr 8 |

### AI-proposed (3 nodes — purple)
| AI-01 | Req templates | 💡 proposed | AI-generated |
| AI-02 | Keyboard shortcuts | 💡 proposed | AI-generated |
| AI-03 | Offline mode | 💡 proposed | AI-generated |

### Drift indicator
| DRIFT-01 | Audit trail | 🟡 accepted | added Apr 5 |

**Total: 28 nodes**

## Cross-branch dependencies (dashed arrows)

1. MILE-02 ← depends-on ← REQ-01 (lock needs reqs to exist)
2. HOOK-01 ← depends-on ← MILE-02 (hooks gen from locked scope)
3. HOOK-01 ← depends-on ← EXP-01 (hooks use exported format)
4. MCP-01 ← depends-on ← AUTH-01 (MCP needs OAuth)
5. MCP-02 ← depends-on ← MCP-01 (sync needs connection)
6. VIEW-02 ← depends-on ← REQ-03 (graph needs inline edit)
7. GUEST-01 ← depends-on ← VIEW-01 (guest link renders list)
8. GUEST-02 ← depends-on ← GUEST-01 (branded extends basic)
9. DRIFT-01 ← depends-on ← REQ-03 (audit tracks edits)
10. AI-01 ← relates-to ← REQ-01 (templates for creation)
11. MILE-03 ← depends-on ← MILE-02 (trade-off after lock)
12. MCP-01 ← blocked-by ← AUTH-01 (OAuth bug blocks MCP)

## Baseline boundary

Dashed green rectangle encompassing: AUTH-01..05, REQ-01..04, MILE-01..03, VIEW-01, HOOK-01..02, EXP-01..02, MCP-01..02, GUEST-01 = 18 nodes (original locked scope)

Outside baseline (drift): VIEW-02, VIEW-03, HOOK-03, GUEST-02, DRIFT-01, AI-01..03 = 10 nodes

## Visual encoding

### Node border colors
- ✅ done: green (#059669) solid border
- 🔄 in-progress: purple (#8B5CF6) solid border
- 🔵 draft: blue (#93C5FD) dashed border
- 🔴 blocked: red (#DC2626) solid border + red glow
- 💡 AI-proposed: violet (#A78BFA) dashed border + "💡" icon
- 🟡 drift: yellow (#F59E0B) dashed border + "new" badge

### Edge styles
- parent-of: thick (3px) solid, primary color
- depends-on: 2px dashed, secondary color
- blocks/blocked-by: 2px dashed, red
- relates-to: 1px dotted, grey

### Baseline boundary
- Large dashed rectangle, green (#BBF7D0), label "Locked scope v1 (18 reqs)"

## Legend (top-right corner)
- Status dots + edge types + special badges

## Stats bar (bottom)
- 28 reqs · 10 done · 5 in-progress · 7 draft · 1 blocked · 2 added · 3 AI-proposed
- Scope drift: baseline 18 → current 28 (+56%)
- Critical path: AUTH-01 → MILE-02 → HOOK-01
