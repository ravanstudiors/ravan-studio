-- CreateTable
CREATE TABLE "Resource" (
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
    "featured" INTEGER NOT NULL DEFAULT 0,
    "difficulty" TEXT,
    "audience" TEXT,
    "keyTakeaways" TEXT,
    "versionLabel" TEXT,
    "prerequisites" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

CREATE UNIQUE INDEX "Resource_slug_key" ON "Resource"("slug");
CREATE INDEX "Resource_status_idx" ON "Resource"("status");
CREATE INDEX "Resource_slug_idx" ON "Resource"("slug");
