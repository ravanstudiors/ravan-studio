import { fetchPortfolioProjects } from "@/lib/projectsApi";
import { SITE_BASE_URL, XML_RESPONSE_HEADERS, buildUrlsetXml } from "@/lib/sitemapXml";

export const revalidate = 1800;

export async function GET() {
  let projects: Awaited<ReturnType<typeof fetchPortfolioProjects>> = [];
  try {
    projects = await fetchPortfolioProjects();
  } catch {
    // Backend may be offline — ship an empty (but valid) sitemap rather than 500.
  }

  const xml = buildUrlsetXml(
    projects.map((project) => ({
      loc: `${SITE_BASE_URL}/portfolio-details/${encodeURIComponent(project.slug)}`,
      lastModified: project.updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  return new Response(xml, { headers: XML_RESPONSE_HEADERS });
}
