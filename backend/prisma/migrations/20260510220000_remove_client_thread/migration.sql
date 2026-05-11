-- Drop inbound email threads (direct email / forwarding feature removed)
DROP INDEX IF EXISTS "ClientThread_archived_idx";
DROP INDEX IF EXISTS "ClientThread_deleted_idx";
DROP TABLE IF EXISTS "ClientThread";
