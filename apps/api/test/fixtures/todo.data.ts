import type { MilestoneSeed, ReqSeed, EdgeSeed } from './helpers.js';

/**
 * Todo App MVP — second seed project.
 *
 * Demonstrates depth in classic productivity domain:
 * Core CRUD → Organization → Reminders → Sync/Offline → Collaboration →
 * Integrations → UX → Pro tier.
 *
 * No requirement is locked here — illustrates a project mid-flight.
 */

export const todoMilestones: MilestoneSeed[] = [
  { key: 'v1', name: 'v1 Core CRUD', description: 'Create / read / update / delete tasks', hardCap: 10 },
  { key: 'v2', name: 'v2 Organization', description: 'Lists, tags, priorities, due dates, sub-tasks', hardCap: 10 },
  { key: 'v3', name: 'v3 Reminders & Notifications', description: 'Time + location reminders, snooze, digest', hardCap: 10 },
  { key: 'v4', name: 'v4 Sync & Offline', description: 'Cloud sync, offline queue, version history', hardCap: 10 },
  { key: 'v5', name: 'v5 Collaboration', description: 'Shared lists, assign, comments, mentions', hardCap: 10 },
  { key: 'v6', name: 'v6 Integrations', description: 'Calendar, Slack, GitHub, voice, browser ext', hardCap: 10 },
  { key: 'v7', name: 'v7 UX Polish', description: 'Themes, keyboard, gestures, a11y', hardCap: 10 },
  { key: 'v8', name: 'v8 Pro Features', description: 'Attachments, custom fields, time tracking, stats', hardCap: 10 },
];

export const todoReqs: ReqSeed[] = [
  /* v1 Core CRUD — 12 */
  { key: 'create', title: 'Users can create todos', status: 'review', priority: 'must', milestoneKey: 'v1', tags: ['v1', 'core'] },
  { key: 'complete', title: 'Users can mark todos complete', status: 'review', priority: 'must', milestoneKey: 'v1', tags: ['v1', 'core'] },
  { key: 'delete', title: 'Users can delete todos', status: 'in_progress', priority: 'must', milestoneKey: 'v1', tags: ['v1', 'core'] },
  { key: 'edit', title: 'Edit todo title and description', status: 'review', priority: 'must', milestoneKey: 'v1', tags: ['v1', 'core'] },
  { key: 'persist', title: 'Todos persist across sessions', status: 'draft', priority: 'must', milestoneKey: 'v1', tags: ['v1', 'core', 'storage'] },
  { key: 'reorder', title: 'Reorder todos via drag', status: 'draft', priority: 'should', milestoneKey: 'v1', tags: ['v1'] },
  { key: 'duplicate', title: 'Duplicate a todo', status: 'draft', priority: 'could', milestoneKey: 'v1', tags: ['v1'] },
  { key: 'archive', title: 'Archive completed todos', status: 'in_progress', priority: 'should', milestoneKey: 'v1', tags: ['v1'] },
  { key: 'restore', title: 'Restore archived todos', status: 'draft', priority: 'should', milestoneKey: 'v1', tags: ['v1'] },
  { key: 'softDelete', title: 'Soft-delete with 30-day Trash', status: 'draft', priority: 'should', milestoneKey: 'v1', tags: ['v1'] },
  { key: 'undoDelete', title: 'Undo last delete via toast', status: 'draft', priority: 'should', milestoneKey: 'v1', tags: ['v1'] },
  { key: 'bulkComplete', title: 'Bulk-complete selected todos', status: 'draft', priority: 'could', milestoneKey: 'v1', tags: ['v1'] },

  /* v2 Organization — 13 */
  { key: 'lists', title: 'Lists / folders for todos', status: 'in_progress', priority: 'must', milestoneKey: 'v2', tags: ['v2', 'org'] },
  { key: 'tags', title: 'Tag todos with colored labels', status: 'draft', priority: 'should', milestoneKey: 'v2', tags: ['v2', 'org'] },
  { key: 'priority', title: 'Priority levels (P1/P2/P3/P4)', status: 'draft', priority: 'must', milestoneKey: 'v2', tags: ['v2', 'org'] },
  { key: 'dueDate', title: 'Todos have due dates', status: 'draft', priority: 'must', milestoneKey: 'v2', tags: ['v2', 'org'] },
  { key: 'recurring', title: 'Recurring todos (daily/weekly/custom)', status: 'draft', priority: 'should', milestoneKey: 'v2', tags: ['v2', 'org'] },
  { key: 'subtasks', title: 'Sub-tasks (parent-child)', status: 'draft', priority: 'should', milestoneKey: 'v2', tags: ['v2', 'org'] },
  { key: 'kanban', title: 'Kanban board view', status: 'draft', priority: 'should', milestoneKey: 'v2', tags: ['v2', 'view'] },
  { key: 'calendar', title: 'Calendar view', status: 'draft', priority: 'should', milestoneKey: 'v2', tags: ['v2', 'view'] },
  { key: 'timeline', title: 'Timeline / Gantt view', status: 'draft', priority: 'could', milestoneKey: 'v2', tags: ['v2', 'view'] },
  { key: 'templates', title: 'Reusable list templates', status: 'draft', priority: 'could', milestoneKey: 'v2', tags: ['v2'] },
  { key: 'icons', title: 'Custom emoji icons per list', status: 'draft', priority: 'could', milestoneKey: 'v2', tags: ['v2', 'visual'] },
  { key: 'colorCode', title: 'Color-coded lists', status: 'draft', priority: 'could', milestoneKey: 'v2', tags: ['v2', 'visual'] },
  { key: 'smartLists', title: 'Smart lists (Today, Upcoming, Anytime)', status: 'draft', priority: 'should', milestoneKey: 'v2', tags: ['v2'] },

  /* v3 Reminders & Notifications — 12 */
  { key: 'timeReminder', title: 'Time-based reminders', status: 'draft', priority: 'must', milestoneKey: 'v3', tags: ['v3', 'reminders'] },
  { key: 'locReminder', title: 'Location-based reminders', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3', 'reminders', 'mobile'] },
  { key: 'pushNotif', title: 'Push notifications (iOS/Android/Web)', status: 'draft', priority: 'must', milestoneKey: 'v3', tags: ['v3', 'reminders'] },
  { key: 'emailDigest', title: 'Daily email digest', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3', 'reminders'] },
  { key: 'snooze', title: 'Snooze reminder (15min/1h/tomorrow)', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3', 'reminders'] },
  { key: 'smartSugg', title: 'Smart suggestions ("schedule for morning")', status: 'draft', priority: 'could', milestoneKey: 'v3', tags: ['v3', 'ai', 'reminders'] },
  { key: 'focusMode', title: 'Focus mode hides non-priority todos', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3'] },
  { key: 'dnd', title: 'Do-not-disturb schedule', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3', 'reminders'] },
  { key: 'quietHours', title: 'Quiet hours per device', status: 'draft', priority: 'could', milestoneKey: 'v3', tags: ['v3', 'reminders'] },
  { key: 'badgeCount', title: 'App icon badge count', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3', 'mobile'] },
  { key: 'overdueAlert', title: 'Overdue task escalating alert', status: 'draft', priority: 'should', milestoneKey: 'v3', tags: ['v3'] },
  { key: 'reviewReminder', title: 'Weekly review reminder', status: 'draft', priority: 'could', milestoneKey: 'v3', tags: ['v3'] },

  /* v4 Sync & Offline — 12 */
  { key: 'cloudSync', title: 'Real-time cloud sync across devices', status: 'in_progress', priority: 'must', milestoneKey: 'v4', tags: ['v4', 'sync'] },
  { key: 'conflictRes', title: 'Conflict resolution (LWW + merge UI)', status: 'draft', priority: 'must', milestoneKey: 'v4', tags: ['v4', 'sync'] },
  { key: 'offlineQueue', title: 'Offline mutation queue', status: 'draft', priority: 'must', milestoneKey: 'v4', tags: ['v4', 'offline'] },
  { key: 'multiDevice', title: 'Multi-device live updates', status: 'draft', priority: 'should', milestoneKey: 'v4', tags: ['v4', 'sync'] },
  { key: 'versionHistory', title: 'Version history with restore', status: 'draft', priority: 'could', milestoneKey: 'v4', tags: ['v4'] },
  { key: 'backup', title: 'Manual backup / restore (JSON)', status: 'draft', priority: 'should', milestoneKey: 'v4', tags: ['v4', 'data'] },
  { key: 'exportJson', title: 'Export all todos to JSON', status: 'draft', priority: 'should', milestoneKey: 'v4', tags: ['v4', 'data'] },
  { key: 'importCsv', title: 'Import todos from CSV', status: 'draft', priority: 'should', milestoneKey: 'v4', tags: ['v4', 'data'] },
  { key: 'driveSync', title: 'Google Drive backup sync', status: 'draft', priority: 'could', milestoneKey: 'v4', tags: ['v4', 'integration'] },
  { key: 'e2ee', title: 'End-to-end encrypted sync', status: 'draft', priority: 'could', milestoneKey: 'v4', tags: ['v4', 'security'] },
  { key: 'pushSync', title: 'Push-based sync (no polling)', status: 'draft', priority: 'should', milestoneKey: 'v4', tags: ['v4', 'sync'] },
  { key: 'syncStatus', title: 'Sync status indicator in UI', status: 'draft', priority: 'should', milestoneKey: 'v4', tags: ['v4', 'sync'] },

  /* v5 Collaboration — 12 */
  { key: 'sharedList', title: 'Shared lists with family/team', status: 'draft', priority: 'must', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'assignTask', title: 'Assign task to collaborator', status: 'draft', priority: 'must', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'comments', title: 'Comments per task', status: 'draft', priority: 'should', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'mentions', title: '@-mentions in comments', status: 'draft', priority: 'should', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'activityLog', title: 'Activity log per shared list', status: 'draft', priority: 'should', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'rolePerms', title: 'Role permissions (owner/editor/viewer)', status: 'draft', priority: 'must', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'linkShare', title: 'Public link sharing (read-only)', status: 'draft', priority: 'should', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'publicBoard', title: 'Public board view (no auth)', status: 'draft', priority: 'could', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'emailInvites', title: 'Email invite to shared list', status: 'draft', priority: 'should', milestoneKey: 'v5', tags: ['v5', 'collab'] },
  { key: 'familyPlan', title: 'Family plan billing', status: 'draft', priority: 'should', milestoneKey: 'v5', tags: ['v5', 'gtm'] },
  { key: 'realTimeCursor', title: 'Real-time presence cursors', status: 'draft', priority: 'could', milestoneKey: 'v5', tags: ['v5', 'realtime'] },
  { key: 'reactions', title: 'Emoji reactions on tasks', status: 'draft', priority: 'could', milestoneKey: 'v5', tags: ['v5', 'collab'] },

  /* v6 Integrations — 12 */
  { key: 'gcal', title: 'Google Calendar two-way sync', status: 'draft', priority: 'should', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'iCal', title: 'Apple Calendar (CalDAV) sync', status: 'draft', priority: 'should', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'outlook', title: 'Outlook calendar sync', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'slackInt', title: 'Slack: create todo from message', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'githubIssues', title: 'GitHub issues import as todos', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'emailTask', title: 'Email-to-task forwarding address', status: 'draft', priority: 'should', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'siri', title: 'Siri / Alexa voice add', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'voice'] },
  { key: 'zapier', title: 'Zapier integration', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'ifttt', title: 'IFTTT triggers', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'integration'] },
  { key: 'browserExt', title: 'Browser extension (Chrome/Safari/Firefox)', status: 'draft', priority: 'should', milestoneKey: 'v6', tags: ['v6', 'browser'] },
  { key: 'mobileWidget', title: 'Mobile home-screen widget', status: 'draft', priority: 'should', milestoneKey: 'v6', tags: ['v6', 'mobile'] },
  { key: 'watchApp', title: 'Apple Watch / Wear OS companion', status: 'draft', priority: 'could', milestoneKey: 'v6', tags: ['v6', 'mobile'] },

  /* v7 UX Polish — 12 */
  { key: 'darkMode', title: 'Dark mode toggle', status: 'draft', priority: 'must', milestoneKey: 'v7', tags: ['v7', 'theme'] },
  { key: 'themes', title: 'Custom themes (4 presets + custom)', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'theme'] },
  { key: 'keyboardShortcuts', title: 'Keyboard shortcuts cheatsheet', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'a11y'] },
  { key: 'dragDrop', title: 'Drag-and-drop between lists', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7'] },
  { key: 'swipeGestures', title: 'Swipe gestures (mobile)', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'mobile'] },
  { key: 'haptic', title: 'Haptic feedback on complete', status: 'draft', priority: 'could', milestoneKey: 'v7', tags: ['v7', 'mobile'] },
  { key: 'soundFx', title: 'Optional sound effects', status: 'draft', priority: 'could', milestoneKey: 'v7', tags: ['v7'] },
  { key: 'animations', title: 'Smooth animations (Framer Motion)', status: 'draft', priority: 'could', milestoneKey: 'v7', tags: ['v7'] },
  { key: 'voiceOver', title: 'Full VoiceOver / TalkBack support', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'a11y'] },
  { key: 'fontSize', title: 'Adjustable font size', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'a11y'] },
  { key: 'highContrast', title: 'High-contrast mode', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'a11y'] },
  { key: 'reducedMotion', title: 'Respect prefers-reduced-motion', status: 'draft', priority: 'should', milestoneKey: 'v7', tags: ['v7', 'a11y'] },

  /* v8 Pro Features — 10 */
  { key: 'unlimitedTasks', title: 'Unlimited tasks (Pro tier)', status: 'draft', priority: 'must', milestoneKey: 'v8', tags: ['v8', 'gtm'] },
  { key: 'attachments', title: 'File attachments per task', status: 'draft', priority: 'should', milestoneKey: 'v8', tags: ['v8'] },
  { key: 'advancedFilters', title: 'Advanced filters + saved searches', status: 'draft', priority: 'should', milestoneKey: 'v8', tags: ['v8'] },
  { key: 'customFields', title: 'Custom fields (text/number/select)', status: 'draft', priority: 'could', milestoneKey: 'v8', tags: ['v8'] },
  { key: 'timeTrack', title: 'Time tracking per task', status: 'draft', priority: 'should', milestoneKey: 'v8', tags: ['v8', 'productivity'] },
  { key: 'pomodoro', title: 'Pomodoro timer integration', status: 'draft', priority: 'could', milestoneKey: 'v8', tags: ['v8', 'productivity'] },
  { key: 'stats', title: 'Productivity statistics dashboard', status: 'draft', priority: 'should', milestoneKey: 'v8', tags: ['v8', 'analytics'] },
  { key: 'goals', title: 'Goals + progress tracking', status: 'draft', priority: 'could', milestoneKey: 'v8', tags: ['v8'] },
  { key: 'streaks', title: 'Streaks for daily habits', status: 'draft', priority: 'could', milestoneKey: 'v8', tags: ['v8'] },
  { key: 'apiAccess', title: 'Public API for Pro users', status: 'draft', priority: 'should', milestoneKey: 'v8', tags: ['v8', 'api'] },

  /* Backlog (no milestone) — 5 */
  { key: 'aiCateg', title: 'AI auto-categorize new tasks', status: 'draft', priority: 'could', tags: ['backlog', 'ai'] },
  { key: 'enterprise', title: 'Enterprise SSO + audit log', status: 'draft', priority: 'could', tags: ['backlog', 'enterprise'] },
  { key: 'gamification', title: 'XP / levels gamification', status: 'draft', priority: 'could', tags: ['backlog'] },
  { key: 'pomodoroBlocks', title: 'Calendar block scheduling', status: 'draft', priority: 'could', tags: ['backlog'] },
  { key: 'naturalLang', title: 'Natural-language quick-add ("buy milk tomorrow 5pm")', status: 'draft', priority: 'could', tags: ['backlog', 'ai'] },

  /* Rejected — 2 */
  { key: 'offlineMode', title: 'Local-only mode (no cloud)', description: 'Rejected: contradicts core sync value proposition. Users who need it use Apple Reminders.', status: 'rejected', priority: 'wont', tags: ['rejected'] },
  { key: 'arMode', title: 'AR todo overlay in physical space', description: 'Rejected: speculative; no validated demand. Revisit after Apple Vision Pro penetration.', status: 'rejected', priority: 'wont', tags: ['rejected', 'ar'] },
];

export const todoEdges: EdgeSeed[] = [
  /* v1 core dependencies */
  { fromKey: 'edit', toKey: 'create', type: 'depends_on' },
  { fromKey: 'persist', toKey: 'create', type: 'depends_on' },
  { fromKey: 'reorder', toKey: 'persist', type: 'depends_on' },
  { fromKey: 'archive', toKey: 'complete', type: 'depends_on' },
  { fromKey: 'restore', toKey: 'archive', type: 'depends_on' },
  { fromKey: 'softDelete', toKey: 'delete', type: 'refines' },
  { fromKey: 'undoDelete', toKey: 'softDelete', type: 'depends_on' },

  /* v2 organization */
  { fromKey: 'subtasks', toKey: 'create', type: 'depends_on' },
  { fromKey: 'recurring', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'kanban', toKey: 'priority', type: 'relates_to' },
  { fromKey: 'calendar', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'timeline', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'smartLists', toKey: 'priority', type: 'depends_on' },
  { fromKey: 'smartLists', toKey: 'dueDate', type: 'depends_on' },

  /* v3 reminders */
  { fromKey: 'timeReminder', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'pushNotif', toKey: 'timeReminder', type: 'depends_on' },
  { fromKey: 'snooze', toKey: 'pushNotif', type: 'depends_on' },
  { fromKey: 'emailDigest', toKey: 'persist', type: 'depends_on' },
  { fromKey: 'overdueAlert', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'badgeCount', toKey: 'pushNotif', type: 'depends_on' },
  { fromKey: 'dnd', toKey: 'pushNotif', type: 'relates_to' },
  { fromKey: 'quietHours', toKey: 'dnd', type: 'refines' },

  /* v4 sync */
  { fromKey: 'multiDevice', toKey: 'cloudSync', type: 'depends_on' },
  { fromKey: 'conflictRes', toKey: 'multiDevice', type: 'depends_on' },
  { fromKey: 'offlineQueue', toKey: 'cloudSync', type: 'depends_on' },
  { fromKey: 'pushSync', toKey: 'cloudSync', type: 'refines' },
  { fromKey: 'syncStatus', toKey: 'cloudSync', type: 'depends_on' },
  { fromKey: 'driveSync', toKey: 'backup', type: 'depends_on' },
  { fromKey: 'e2ee', toKey: 'cloudSync', type: 'depends_on' },

  /* v5 collab */
  { fromKey: 'assignTask', toKey: 'sharedList', type: 'depends_on' },
  { fromKey: 'comments', toKey: 'sharedList', type: 'depends_on' },
  { fromKey: 'mentions', toKey: 'comments', type: 'depends_on' },
  { fromKey: 'activityLog', toKey: 'sharedList', type: 'depends_on' },
  { fromKey: 'rolePerms', toKey: 'sharedList', type: 'depends_on' },
  { fromKey: 'emailInvites', toKey: 'sharedList', type: 'depends_on' },
  { fromKey: 'realTimeCursor', toKey: 'multiDevice', type: 'depends_on' },
  { fromKey: 'familyPlan', toKey: 'sharedList', type: 'depends_on' },
  { fromKey: 'linkShare', toKey: 'rolePerms', type: 'depends_on' },
  { fromKey: 'publicBoard', toKey: 'linkShare', type: 'refines' },

  /* v6 integrations */
  { fromKey: 'gcal', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'iCal', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'outlook', toKey: 'dueDate', type: 'depends_on' },
  { fromKey: 'siri', toKey: 'create', type: 'depends_on' },
  { fromKey: 'browserExt', toKey: 'create', type: 'depends_on' },
  { fromKey: 'emailTask', toKey: 'create', type: 'depends_on' },
  { fromKey: 'mobileWidget', toKey: 'create', type: 'depends_on' },
  { fromKey: 'watchApp', toKey: 'mobileWidget', type: 'relates_to' },
  { fromKey: 'githubIssues', toKey: 'create', type: 'depends_on' },

  /* v7 UX */
  { fromKey: 'themes', toKey: 'darkMode', type: 'refines' },
  { fromKey: 'highContrast', toKey: 'themes', type: 'relates_to' },
  { fromKey: 'voiceOver', toKey: 'create', type: 'relates_to' },

  /* v8 pro */
  { fromKey: 'advancedFilters', toKey: 'tags', type: 'depends_on' },
  { fromKey: 'customFields', toKey: 'create', type: 'depends_on' },
  { fromKey: 'timeTrack', toKey: 'create', type: 'depends_on' },
  { fromKey: 'pomodoro', toKey: 'timeTrack', type: 'refines' },
  { fromKey: 'stats', toKey: 'timeTrack', type: 'depends_on' },
  { fromKey: 'streaks', toKey: 'recurring', type: 'depends_on' },

  /* Cross-milestone */
  { fromKey: 'aiCateg', toKey: 'tags', type: 'depends_on' },
  { fromKey: 'naturalLang', toKey: 'create', type: 'refines' },
  { fromKey: 'offlineMode', toKey: 'cloudSync', type: 'conflicts_with' },
];
