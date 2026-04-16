-- Step 1: Normalize any legacy status values to canonical
UPDATE "Requirement" SET status = 'active' WHERE status IN ('pending', 'todo');
UPDATE "Requirement" SET status = 'archived' WHERE status IN ('deferred', 'cancelled', 'deprecated');
UPDATE "Requirement" SET status = 'review' WHERE status IN ('in_review', 'needs_review', 'proposed_by_ai');
UPDATE "Requirement" SET status = 'accepted' WHERE status = 'done';
UPDATE "Requirement" SET status = 'draft' WHERE status NOT IN (
  'draft','active','in_progress','review','accepted','rejected','archived'
);

-- Step 2: Index for hard cap queries and future filters
CREATE INDEX IF NOT EXISTS "Requirement_status_milestoneId_idx"
  ON "Requirement"(status, "milestoneId");

-- Step 3: CHECK constraint (DB-level enforcement even beyond Zod)
ALTER TABLE "Requirement"
  ADD CONSTRAINT "Requirement_status_check"
  CHECK (status IN ('draft','active','in_progress','review','accepted','rejected','archived'));
