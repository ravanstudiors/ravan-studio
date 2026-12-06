import { SITE_BASE_URL, XML_RESPONSE_HEADERS, buildUrlsetXml } from "@/lib/sitemapXml";

export const revalidate = 86400;

// Each service is a static route (app/services/<slug>/page.tsx), not CMS
// content, so — same as team-sitemap — there is no real "last modified" to
// report. Keep this list in sync with app/services/*.
const SERVICE_SLUGS = [
  "wordpress-solutions",
  "website-enhancements-integrations",
  "web-application-development",
  "seo-optimization",
  "graphic-design",
  "ecommerce-solutions",
  "backend-system-development",
];

export async function GET() {
  const xml = buildUrlsetXml(
    SERVICE_SLUGS.map((slug) => ({
      loc: `${SITE_BASE_URL}/services/${slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }))
  );

  return new Response(xml, { headers: XML_RESPONSE_HEADERS });
}
