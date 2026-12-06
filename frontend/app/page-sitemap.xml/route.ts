import { SITE_BASE_URL, XML_RESPONSE_HEADERS, buildUrlsetXml } from "@/lib/sitemapXml";

export const revalidate = 86400;

// Marketing pages that aren't a CMS-driven listing (those get their own
// sitemap: posts, projects, resources) and aren't a service page (services
// get their own too) — the index pages plus the handful of one-off pages.
const STATIC_PAGES: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1.0 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/faqs", priority: 0.5 },
  { path: "/blog", priority: 0.8 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/resources", priority: 0.8 },
  { path: "/services", priority: 0.8 },
  { path: "/team", priority: 0.6 },
];

export async function GET() {
  const xml = buildUrlsetXml(
    STATIC_PAGES.map((page) => ({
      loc: `${SITE_BASE_URL}${page.path}`,
      changeFrequency: page.path === "" ? "weekly" : "monthly",
      priority: page.priority,
    }))
  );

  return new Response(xml, { headers: XML_RESPONSE_HEADERS });
}
