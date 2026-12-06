# SEO Tracking-Parameter Fix — Change Log & Rollback Guide

> **Purpose:** Documents every change made to fix canonical/tracking-parameter SEO issues (`fbclid`, `utm_*`, etc.). Use this file to reverse the solution if needed.

**Started:** 2026-06-19  
**Issue:** URLs with tracking params (e.g. `?fbclid=...`) stay indexable while canonical points to the clean URL.

---

## How to roll back everything

Run these steps in order (or cherry-pick individual changes from the sections below):

1. Delete new files listed in [New files](#new-files)
2. Revert modified files listed in [Modified files](#modified-files) using git or the “Before” snippets below
3. Redeploy / restart dev server

```bash
# Full rollback via git (if committed only these changes)
git checkout -- app/layout.tsx app/contact/page.tsx app/portfolio-details/[slug]/page.tsx app/resources/[slug]/page.tsx
git rm middleware.ts lib/trackingQueryParams.ts app/robots.ts app/sitemap.ts
# Optional: remove this log file
git rm SEO-ROLLBACK.md
```

---

## New files

| File | Purpose |
|------|---------|
| `middleware.ts` | 308-redirects URLs with tracking query params to clean URLs |
| `lib/trackingQueryParams.ts` | Shared list of tracking param names/prefixes |
| `app/robots.ts` | Allows crawlers; points to sitemap |
| `app/sitemap.ts` | Dynamic sitemap for static + portfolio/resource/team routes |
| `SEO-ROLLBACK.md` | This file |

---

## Modified files

| File | Change |
|------|--------|
| `app/layout.tsx` | Added `metadataBase: https://ravan.studio` |
| `app/contact/page.tsx` | Added page metadata + canonical |
| `app/portfolio-details/[slug]/page.tsx` | Added `generateMetadata` with canonical |
| `app/resources/[slug]/page.tsx` | Added `alternates.canonical` to existing metadata |

---

## Change log (chronological)

### 1. `lib/trackingQueryParams.ts` — **ADDED**

Shared helper that identifies and removes tracking query params (`fbclid`, `gclid`, `utm_*`, etc.) while keeping functional params (e.g. pagination).

**Rollback:** Delete `lib/trackingQueryParams.ts`

---

### 2. `middleware.ts` — **ADDED**

308-redirects any request whose URL contains tracking params to the same path without them.

**Rollback:** Delete `middleware.ts`

**Behavior after deploy:**
- `https://ravan.studio/?fbclid=abc` → `https://ravan.studio/` (308)
- `https://ravan.studio/blog?utm_source=fb` → `https://ravan.studio/blog` (308)
- `https://ravan.studio/blog?page=2` → unchanged (no redirect)

---

### 3. `app/layout.tsx` — **MODIFIED**

**Before:**
```ts
export const metadata: Metadata = {
  title: "Ravan Studio | Web Development $ Digital Marketing Agency",
  description: "...",
};
```

**After:**
```ts
export const metadata: Metadata = {
  metadataBase: new URL("https://ravan.studio"),
  title: "Ravan Studio | Web Development $ Digital Marketing Agency",
  description: "...",
};
```

**Rollback:** Remove the `metadataBase` line.

---

### 4. `app/contact/page.tsx` — **MODIFIED**

**Before:** No metadata export.

**After:** Added `Metadata` with title, description, `alternates.canonical: "/contact"`, and robots index/follow.

**Rollback:** Remove the `Metadata` import and entire `export const metadata` block; restore original imports-only file.

---

### 5. `app/portfolio-details/[slug]/page.tsx` — **MODIFIED**

**Before:** No `generateMetadata`.

**After:** Added `generateMetadata` returning title, description, canonical `/portfolio-details/{slug}`, and Open Graph image.

**Rollback:** Remove `generateMetadata` function and `Metadata` import; restore original imports.

---

### 6. `app/resources/[slug]/page.tsx` — **MODIFIED**

**Before:** `generateMetadata` without canonical.

**After:** Added `alternates.canonical: `/resources/${resource.slug}``.

**Rollback:** Remove the `alternates` block from the metadata return object.

---

### 7. `app/robots.ts` — **ADDED**

Serves `/robots.txt` allowing all crawlers and referencing `https://ravan.studio/sitemap.xml`.

**Rollback:** Delete `app/robots.ts`

---

### 8. `app/sitemap.ts` — **ADDED, then REPLACED (2026-08-07)**

Originally a single dynamic sitemap at `/sitemap.xml` for static routes, portfolio projects, resources, and team members, wrapped in try/catch so build succeeds when the backend is offline. It never included blog posts — a gap that went unnoticed until a live check found published posts missing from search results.

Replaced by a sitemap **index** — the same split-by-type structure WordPress/Rank Math use, chosen because it also reports indexing coverage per content type in Search Console instead of one lumped number:

| File | Contents |
|------|----------|
| `lib/sitemapXml.ts` | Shared `<urlset>` / `<sitemapindex>` XML builders |
| `app/sitemap.xml/route.ts` | The index — lists the six files below |
| `app/post-sitemap.xml/route.ts` | Blog posts (previously missing entirely) |
| `app/projects-sitemap.xml/route.ts` | Portfolio projects |
| `app/resources-sitemap.xml/route.ts` | Resources |
| `app/services-sitemap.xml/route.ts` | The 7 static service pages |
| `app/teams-sitemap.xml/route.ts` | Team profiles |
| `app/page-sitemap.xml/route.ts` | Remaining static pages (home, about, contact, faqs, index pages) |
| `public/sitemap.xsl` | Renders any of the above as a readable table when a person opens the link in a browser — crawlers read the raw XML underneath unaffected |

Each entry's `lastmod` is the content's real `updatedAt` from the backend (added to the `/api/projects`, `/api/blogs`, `/api/resources` responses to support this) — previously every entry, including ones with real timestamps available, used the build's `now()`.

**Known limitation:** browsers have started deprecating `XSLTProcessor`/`xml-stylesheet` support (Chrome logs a removal warning as of this change). The XML sitemaps themselves are unaffected — search engines never go through a browser's XSLT engine — but the pretty table view in `sitemap.xsl` will eventually stop rendering in-browser and need to become a real HTML page instead.

**Rollback:** Delete `lib/sitemapXml.ts`, `public/sitemap.xsl`, and the seven `app/*sitemap.xml/route.ts` folders. Restoring the old single-file version means recreating `app/sitemap.ts` from git history — the version in this rollback log above.

---

### 10. Blog URLs: `/blog-details?slug=X` → `/blog/X` (2026-08-07)

Every other detail page (`/portfolio-details/[slug]`, `/resources/[slug]`) was already a real path-based route; blog posts were the one exception, still living at the flat `/blog-details` page reading `?slug=` from `useSearchParams()`. That also meant blog posts never got a `generateMetadata`/canonical tag at all (`app/blog-details/page.tsx` had none) — this fixes both problems in the same move.

**New:** `app/blog/[slug]/page.tsx` (server component: `generateMetadata` + `notFound()` on a missing slug, mirroring `portfolio-details`), `components/sections/blog-details/BlogDetailContent.tsx` (the rendering, now a plain server component — no client-side fetch/loading state, no fallback-preview post; a missing/unreachable post is a real 404).

**Removed:** `app/blog-details/page.tsx`, `components/sections/blog-details/BlogDetailClient.tsx`.

**Redirect:** old links still work — `middleware.ts` 308s `/blog-details?slug=X` straight to `/blog/X` (built in middleware rather than as a `next.config.mjs` redirect: a config-level `has`-based redirect forwards the rest of the query string onto the destination, landing on `/blog/X?slug=X` — a stray param on what should be the clean canonical URL, the exact class of problem this whole rollback log exists to fix).

**Also updated to match:** `app/post-sitemap.xml/route.ts`, `lib/blogsApi.ts` (fallback data), `components/sections/archive-1/Section1.tsx` (fallback default) — plus, on the backend, every place that builds a public blog link (`/api/blogs` `linkPost`, `lib/sitemap.js`, `lib/seoOverview.js`, `lib/dashboardMetrics.js`, and the blog form's canonical-URL auto-fill).

**Rollback:** Restore `app/blog-details/page.tsx` and `BlogDetailClient.tsx` from git history, delete `app/blog/[slug]/`, `BlogDetailContent.tsx`, and the `/blog-details` block in `middleware.ts`, then revert the "also updated" files above.

---

## Verification checklist

After deploy, confirm:

- [ ] `https://ravan.studio/?fbclid=test` redirects to `https://ravan.studio/` (308)
- [ ] Homepage canonical in HTML is `https://ravan.studio/`
- [ ] `/robots.txt` loads and references sitemap
- [ ] `/sitemap.xml` lists main pages
- [ ] SEO audit tool on clean URL shows URL = canonical (no “Canonicalised” warning)
- [ ] `/blog-details?slug=<any-real-slug>` redirects (308) to `/blog/<slug>` with no leftover query string
- [ ] A blog post page's canonical tag reads `/blog/<slug>`, not `/blog-details?slug=<slug>`

**Local build:** `npx next build` completed successfully after these changes (2026-08-07). Next.js 16 may log a deprecation notice about `middleware` → `proxy`; behavior is unchanged for now.
