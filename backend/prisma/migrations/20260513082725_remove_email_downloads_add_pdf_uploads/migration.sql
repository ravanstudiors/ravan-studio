/*
  Warnings:

  - You are about to drop the `ResourceDownload` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `downloadUrl` on the `Resource` table. All the data in the column will be lost.
  - You are about to drop the column `externalUrl` on the `Resource` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "ResourceDownload_resourceSlug_idx";

-- DropIndex
DROP INDEX "ResourceDownload_email_idx";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "ResourceDownload";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "SavedEmailDownload" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "resourceName" TEXT NOT NULL,
    "resourceSlug" TEXT NOT NULL,
    "downloadedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Resource" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "assetType" TEXT NOT NULL DEFAULT 'ARTICLE',
    "tags" TEXT NOT NULL DEFAULT '[]',
    "authorName" TEXT NOT NULL,
    "authorRole" TEXT,
    "authorAvatarUrl" TEXT,
    "coverImageUrl" TEXT,
    "pdfFileName" TEXT,
    "readTimeMinutes" INTEGER NOT NULL DEFAULT 5,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "publishedAt" DATETIME,
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "difficulty" TEXT,
    "audience" TEXT,
    "keyTakeaways" TEXT,
    "versionLabel" TEXT,
    "prerequisites" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Resource" ("assetType", "audience", "authorAvatarUrl", "authorName", "authorRole", "category", "content", "coverImageUrl", "createdAt", "difficulty", "excerpt", "featured", "id", "keyTakeaways", "prerequisites", "publishedAt", "readTimeMinutes", "seoDescription", "seoTitle", "slug", "status", "tags", "title", "updatedAt", "versionLabel") SELECT "assetType", "audience", "authorAvatarUrl", "authorName", "authorRole", "category", "content", "coverImageUrl", "createdAt", "difficulty", "excerpt", "featured", "id", "keyTakeaways", "prerequisites", "publishedAt", "readTimeMinutes", "seoDescription", "seoTitle", "slug", "status", "tags", "title", "updatedAt", "versionLabel" FROM "Resource";
DROP TABLE "Resource";
ALTER TABLE "new_Resource" RENAME TO "Resource";
CREATE UNIQUE INDEX "Resource_slug_key" ON "Resource"("slug");
CREATE INDEX "Resource_status_idx" ON "Resource"("status");
CREATE INDEX "Resource_slug_idx" ON "Resource"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "SavedEmailDownload_email_idx" ON "SavedEmailDownload"("email");

-- CreateIndex
CREATE INDEX "SavedEmailDownload_downloadedAt_idx" ON "SavedEmailDownload"("downloadedAt");
