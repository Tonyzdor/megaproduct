-- A.9: merge 'active' into 'in_progress' (Phase 12.7 task-based UX study § H-TB-4).
-- 4/6 personas conflated the two statuses; ADR-010 §D chose canonical lifecycle.
-- One-way data door: any Requirement historically in 'active' becomes 'in_progress'.

UPDATE "Requirement" SET status = 'in_progress' WHERE status = 'active';

ALTER TABLE "Requirement" DROP CONSTRAINT IF EXISTS "Requirement_status_check";
ALTER TABLE "Requirement" ADD CONSTRAINT "Requirement_status_check"
  CHECK (status IN ('draft','in_progress','review','accepted','rejected','archived'));
