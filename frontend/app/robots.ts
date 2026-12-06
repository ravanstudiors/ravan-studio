import type { MetadataRoute } from "next";

import { TEAM_MEMBERS } from "@/lib/teamMembers";

export default function robots(): MetadataRoute.Robots {
  // Personal portfolios are served from this site (public/<slug>); list the indexable ones explicitly.
  const portfolios = TEAM_MEMBERS.filter((m) => m.portfolio && m.portfolioInSitemap !== false).map((m) => `${m.portfolio}`);
  return {
    rules: {
      userAgent: "*",
      allow: ["/", ...portfolios.map((p) => `${p}/`)],
    },
    sitemap: ["https://ravan.studio/sitemap.xml", "https://ravan.studio/teams-sitemap.xml"],
  };
}
