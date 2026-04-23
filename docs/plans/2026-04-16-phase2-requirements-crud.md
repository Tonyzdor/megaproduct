# Phase 2: Requirements CRUD + List View

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** Full CRUD API for requirements + projects + milestones, and the List View frontend — the first usable screen.

**Architecture:** RESTful API routes in Fastify, Prisma queries, React frontend with TanStack Query for data fetching, zustand for UI state.

**Tech Stack:** Fastify 5, Prisma 6, React 19, TanStack Query 5, zustand 5, Tailwind CSS 4.

---

### Task 1: Projects CRUD API

**Files:**
- Create: `apps/api/src/routes/projects.ts`
- Modify: `apps/api/src/app.ts`

Endpoints:
- `GET /api/projects` — list user's projects
- `POST /api/projects` — create project
- `GET /api/projects/:id` — get project with milestones + requirement counts
- `PATCH /api/projects/:id` — update project
- `DELETE /api/projects/:id` — delete project

All routes require auth (read JWT cookie, verify user). Add auth middleware helper.

### Task 2: Requirements CRUD API

**Files:**
- Create: `apps/api/src/routes/requirements.ts`
- Modify: `apps/api/src/app.ts`

Endpoints:
- `GET /api/projects/:projectId/requirements` — list requirements (with filters: status, milestone, search)
- `POST /api/projects/:projectId/requirements` — create requirement
- `GET /api/projects/:projectId/requirements/:id` — get single with edges + versions
- `PATCH /api/projects/:projectId/requirements/:id` — update (creates version)
- `DELETE /api/projects/:projectId/requirements/:id` — delete (cascades edges)

### Task 3: Milestones + Edges API

**Files:**
- Create: `apps/api/src/routes/milestones.ts`
- Create: `apps/api/src/routes/edges.ts`
- Modify: `apps/api/src/app.ts`

Milestones: CRUD + lock/unlock + hard-cap enforcement
Edges: CRUD + cycle detection on depends_on

### Task 4: Frontend — Project list + creation

**Files:**
- Create: `apps/web/src/pages/Projects.tsx`
- Create: `apps/web/src/components/CreateProjectModal.tsx`
- Modify: `apps/web/src/App.tsx` (add route)
- Modify: `apps/web/src/pages/Dashboard.tsx` (redirect to /projects)

### Task 5: Frontend — Requirement List View (three-panel)

**Files:**
- Create: `apps/web/src/pages/ProjectDetail.tsx`
- Create: `apps/web/src/components/RequirementList.tsx`
- Create: `apps/web/src/components/RequirementDetail.tsx`
- Create: `apps/web/src/components/MilestoneHeader.tsx`
- Modify: `apps/web/src/App.tsx` (add route)

Three-panel layout per UX spec: left tree + center detail + right context (placeholder for graph in Phase 4).

### Task 6: API tests

**Files:**
- Create: `apps/api/test/projects.test.ts`
- Create: `apps/api/test/requirements.test.ts`
- Create: `apps/api/test/helpers.ts` (test user creation helper)

### Task 7: Frontend tests + commit

**Files:**
- Create: `apps/web/test/App.test.tsx`

---

## Phase 2 delivers:
- Full CRUD for Projects, Requirements, Milestones, Edges
- Auth-protected API routes
- Three-panel List View UI
- Requirement filtering + search
- Version history on edits
- API tests
