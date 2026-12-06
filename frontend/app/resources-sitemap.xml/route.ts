import { fetchPublishedResources } from "@/lib/resourcesApi";
import { SITE_BASE_URL, XML_RESPONSE_HEADERS, buildUrlsetXml } from "@/lib/sitemapXml";

export const revalidate = 1800;

export async function GET() {
  let resources: Awaited<ReturnType<typeof fetchPublishedResources>> = [];
  try {
    resources = await fetchPublishedResources();
  } catch {
    // Backend may be offline — ship an empty (but valid) sitemap rather than 500.
  }

  const xml = buildUrlsetXml(
    resources.map((resource) => ({
      loc: `${SITE_BASE_URL}/resources/${encodeURIComponent(resource.slug)}`,
      lastModified: resource.updatedAt || resource.publishedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    }))
  );

  return new Response(xml, { headers: XML_RESPONSE_HEADERS });
}
