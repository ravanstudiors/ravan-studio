-- AlterTable
ALTER TABLE "Project" ADD COLUMN "introduction" TEXT;
ALTER TABLE "Project" ADD COLUMN "challengeApproach" TEXT;
ALTER TABLE "Project" ADD COLUMN "solution" TEXT;
ALTER TABLE "Project" ADD COLUMN "outcome" TEXT;
ALTER TABLE "Project" ADD COLUMN "image2Url" TEXT;
ALTER TABLE "Project" ADD COLUMN "image3Url" TEXT;
ALTER TABLE "Project" ADD COLUMN "image4Url" TEXT;
ALTER TABLE "Project" ADD COLUMN "image5Url" TEXT;

UPDATE "Project" SET "introduction" = "description" WHERE "description" IS NOT NULL AND "introduction" IS NULL;

ALTER TABLE "Project" DROP COLUMN "description";
