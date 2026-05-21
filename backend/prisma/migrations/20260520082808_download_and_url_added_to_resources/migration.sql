/*
  Warnings:

  - You are about to drop the column `image4Url` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the column `image5Url` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the column `image6Url` on the `Project` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Resource" ADD COLUMN "downloadUrl" TEXT;
ALTER TABLE "Resource" ADD COLUMN "externalUrl" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Project" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'IN_PROGRESS',
    "imageUrl" TEXT,
    "accentTone" TEXT DEFAULT 'secondary',
    "tags" TEXT NOT NULL DEFAULT '[]',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "introduction" TEXT,
    "challengeApproach" TEXT,
    "solution" TEXT,
    "outcome" TEXT,
    "image2Url" TEXT,
    "image3Url" TEXT,
    "projectUrl" TEXT
);
INSERT INTO "new_Project" ("accentTone", "category", "challengeApproach", "createdAt", "featured", "id", "image2Url", "image3Url", "imageUrl", "introduction", "outcome", "projectUrl", "slug", "solution", "status", "tags", "title", "updatedAt") SELECT "accentTone", "category", "challengeApproach", "createdAt", "featured", "id", "image2Url", "image3Url", "imageUrl", "introduction", "outcome", "projectUrl", "slug", "solution", "status", "tags", "title", "updatedAt" FROM "Project";
DROP TABLE "Project";
ALTER TABLE "new_Project" RENAME TO "Project";
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
