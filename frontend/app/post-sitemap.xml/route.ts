import { fetchBlogs } from "@/lib/blogsApi";
import { SITE_BASE_URL, XML_RESPONSE_HEADERS, buildUrlsetXml } from "@/lib/sitemapXml";

export const revalidate = 1800;

export async function GET() {
  let blogs: Awaited<ReturnType<typeof fetchBlogs>> = [];
  try {
    blogs = await fetchBlogs(1, 1000);
  } catch {
    // Backend may be offline at build/request time — an empty post sitemap
    // still beats a 500 on a route search engines poll regularly.
  }

  const xml = buildUrlsetXml(
    blogs.map((post) => ({
      loc: `${SITE_BASE_URL}/blog/${encodeURIComponent(post.slug)}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    }))
  );

  return new Response(xml, { headers: XML_RESPONSE_HEADERS });
}
