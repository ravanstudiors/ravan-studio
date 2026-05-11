import Layout from "@/components/layout/Layout";
import PortfolioDetailSection from "@/components/portfolio/PortfolioDetailSection";
import Section2 from "@/components/sections/portfolio-details-1/Section2";
import { fetchPortfolioProject, fetchPortfolioProjects, listItemsToRelatedCards } from "@/lib/projectsApi";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export default async function PortfolioDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const project = await fetchPortfolioProject(decodeURIComponent(slug));
    if (!project) {
        notFound();
    }

    const all = await fetchPortfolioProjects();
    const related = listItemsToRelatedCards(all.filter((p) => p.slug !== project.slug)).slice(0, 3);

    return (
        <Layout headerStyle={2} footerStyle={2}>
            <PortfolioDetailSection project={project} />
            <Section2 related={related} />
        </Layout>
    );
}
