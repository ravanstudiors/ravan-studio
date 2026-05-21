-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Blog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "tags" TEXT NOT NULL DEFAULT '[]',
    "authorName" TEXT NOT NULL,
    "authorAvatarUrl" TEXT,
    "coverImageUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "readTimeMinutes" INTEGER NOT NULL DEFAULT 5,
    "publishedAt" DATETIME,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "image2Url" TEXT,
    "image3Url" TEXT,
    "image4Url" TEXT
);
INSERT INTO "new_Blog" ("authorAvatarUrl", "authorName", "category", "content", "coverImageUrl", "createdAt", "excerpt", "id", "image2Url", "image3Url", "image4Url", "publishedAt", "readTimeMinutes", "slug", "status", "tags", "title", "updatedAt") SELECT "authorAvatarUrl", "authorName", "category", "content", "coverImageUrl", "createdAt", "excerpt", "id", "image2Url", "image3Url", "image4Url", "publishedAt", "readTimeMinutes", "slug", "status", "tags", "title", "updatedAt" FROM "Blog";
DROP TABLE "Blog";
ALTER TABLE "new_Blog" RENAME TO "Blog";
CREATE UNIQUE INDEX "Blog_slug_key" ON "Blog"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
