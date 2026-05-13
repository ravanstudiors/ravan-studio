/*
  Warnings:

  - You are about to alter the column `featured` on the `Resource` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Boolean`.

*/
-- CreateTable
CREATE TABLE "ResourceDownload" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "resourceTitle" TEXT NOT NULL,
    "resourceSlug" TEXT NOT NULL,
    "downloadedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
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
    "readTimeMinutes" INTEGER NOT NULL DEFAULT 5,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "publishedAt" DATETIME,
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "externalUrl" TEXT,
    "downloadUrl" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "difficulty" TEXT,
    "audience" TEXT,
    "keyTakeaways" TEXT,
    "versionLabel" TEXT,
    "prerequisites" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Resource" ("assetType", "audience", "authorAvatarUrl", "authorName", "authorRole", "category", "content", "coverImageUrl", "createdAt", "difficulty", "downloadUrl", "excerpt", "externalUrl", "featured", "id", "keyTakeaways", "prerequisites", "publishedAt", "readTimeMinutes", "seoDescription", "seoTitle", "slug", "status", "tags", "title", "updatedAt", "versionLabel") SELECT "assetType", "audience", "authorAvatarUrl", "authorName", "authorRole", "category", "content", "coverImageUrl", "createdAt", "difficulty", "downloadUrl", "excerpt", "externalUrl", "featured", "id", "keyTakeaways", "prerequisites", "publishedAt", "readTimeMinutes", "seoDescription", "seoTitle", "slug", "status", "tags", "title", "updatedAt", "versionLabel" FROM "Resource";
DROP TABLE "Resource";
ALTER TABLE "new_Resource" RENAME TO "Resource";
CREATE UNIQUE INDEX "Resource_slug_key" ON "Resource"("slug");
CREATE INDEX "Resource_status_idx" ON "Resource"("status");
CREATE INDEX "Resource_slug_idx" ON "Resource"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "ResourceDownload_email_idx" ON "ResourceDownload"("email");

-- CreateIndex
CREATE INDEX "ResourceDownload_resourceSlug_idx" ON "ResourceDownload"("resourceSlug");
