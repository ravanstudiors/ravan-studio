import Layout from "@/components/layout/Layout";

import type { PortfolioCard3Props } from "@/components/cards/PortfolioCard3";
import Section1 from "@/components/sections/home-2/Section1";
import Section4_H4 from "@/components/sections/home-4/Section4";
import Section12_H3 from "@/components/sections/home-3/Section12";
import Section8_H3 from "@/components/sections/home-3/Section8";
import { fetchPublishedResources } from "@/lib/resourcesApi";

export default async function ResourcesPage() {
    const resources = await fetchPublishedResources();

    let resourceCards: PortfolioCard3Props[] | undefined;
    if (resources.length > 0) {
        resourceCards = resources.map((r) => {
            const chips = (r.tags?.length ? r.tags : ["Resource"]).slice(0, 8);
            const categoryLine = r.category?.trim() || "General";

            return {
                classList: "col-lg-6",
                category: r.category ?? "",
                link: `/resources/${r.slug}`,
                img: r.coverImageUrl,
                title: r.title,
                metricHeadline: categoryLine,
                metricPrefix: "",
                metricValue: "0",
                metricLabel: r.assetType?.replace(/_/g, " ") || "Guide",
                footerLinkLabel: "View case",
                tags: chips,
            };
        });
    }

    return (
        <Layout headerStyle={2} footerStyle={2}>
            <Section1 />
            <Section4_H4 resourceCards={resourceCards} viewAllHref="/resources" />
            <Section12_H3 />
            <Section8_H3 />
        </Layout>
    );
}
