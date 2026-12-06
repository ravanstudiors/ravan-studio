import { fetchBlogs } from "@/lib/blogsApi";
import { fetchPortfolioProjects } from "@/lib/projectsApi";
import { fetchPublishedResources } from "@/lib/resourcesApi";
import { SITE_BASE_URL, XML_RESPONSE_HEADERS, buildSitemapIndexXml } from "@/lib/sitemapXml";

export const revalidate = 1800;

function mostRecent(dates: Array<string | null | undefined>): string | null {
  const valid = dates.filter(Boolean) as string[];
  if (!valid.length) return null;
  return valid.reduce((latest, current) => (current > latest ? current : latest));
}

export async function GET() {
  // Best-effort — a failed fetch here just means that sub-sitemap's entry
  // in the index has no lastmod, not that the whole index 500s. The
  // sub-sitemap routes make the same defensive fetch independently.
  const [blogs, projects, resources] = await Promise.all([
    fetchBlogs(1, 1000).catch(() => []),
    fetchPortfolioProjects().catch(() => []),
    fetchPublishedResources().catch(() => []),
  ]);

  const xml = buildSitemapIndexXml([
    { loc: `${SITE_BASE_URL}/page-sitemap.xml` },
    { loc: `${SITE_BASE_URL}/post-sitemap.xml`, lastModified: mostRecent(blogs.map((b) => b.updatedAt)) },
    { loc: `${SITE_BASE_URL}/projects-sitemap.xml`, lastModified: mostRecent(projects.map((p) => p.updatedAt)) },
    { loc: `${SITE_BASE_URL}/resources-sitemap.xml`, lastModified: mostRecent(resources.map((r) => r.updatedAt)) },
    { loc: `${SITE_BASE_URL}/services-sitemap.xml` },
    { loc: `${SITE_BASE_URL}/teams-sitemap.xml` },
  ]);

  return new Response(xml, { headers: XML_RESPONSE_HEADERS });
}
