/**
 * Hand-built XML sitemaps instead of the app/sitemap.ts convention.
 *
 * That convention can only ever emit one flat <urlset> at /sitemap.xml — it
 * has no way to produce a <sitemapindex> pointing at separate per-type
 * sitemaps. Splitting by type (post/page/project/resource/team) is the
 * standard large-site pattern (WordPress + Rank Math does the same) and pays
 * for itself in Search Console: indexing coverage is reported per submitted
 * sitemap, so "22/24 blog posts indexed" is visible on its own instead of
 * buried in one lump total across the whole site.
 */

export const SITE_BASE_URL = "https://ravan.studio";

export type SitemapUrlEntry = {
  loc: string;
  lastModified?: Date | string | null;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
};

export type SitemapIndexEntry = {
  loc: string;
  lastModified?: Date | string | null;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIsoDate(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

/**
 * The stylesheet is what makes /sitemap.xml render as a readable table
 * instead of raw XML when a person (not a crawler) opens the link.
 *
 * Root-relative, not `${SITE_BASE_URL}/sitemap.xsl` — browsers enforce
 * same-origin on xml-stylesheet processing instructions, so an absolute
 * https://ravan.studio href would silently fail to load on any other origin
 * the app is served from (localhost in dev, a staging domain, a preview URL).
 */
const STYLESHEET_PI = `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>`;

export function buildUrlsetXml(entries: SitemapUrlEntry[]): string {
  const body = entries
    .map((entry) => {
      const lastmod = toIsoDate(entry.lastModified);
      const lines = [
        "  <url>",
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
        entry.changeFrequency ? `    <changefreq>${entry.changeFrequency}</changefreq>` : null,
        typeof entry.priority === "number" ? `    <priority>${entry.priority}</priority>` : null,
        "  </url>",
      ];
      return lines.filter(Boolean).join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n${STYLESHEET_PI}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function buildSitemapIndexXml(entries: SitemapIndexEntry[]): string {
  const body = entries
    .map((entry) => {
      const lastmod = toIsoDate(entry.lastModified);
      const lines = [
        "  <sitemap>",
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
        "  </sitemap>",
      ];
      return lines.filter(Boolean).join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n${STYLESHEET_PI}\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

export const XML_RESPONSE_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
};
