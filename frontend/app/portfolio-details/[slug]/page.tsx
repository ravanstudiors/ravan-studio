import Layout from "@/components/layout/Layout";
import PortfolioDetailSection from "@/components/portfolio/PortfolioDetailSection";
import Section2 from "@/components/sections/portfolio-details-1/Section2";
import {
  fetchPortfolioProject,
  fetchPortfolioProjects,
  listItemsToRelatedCards,
} from "@/lib/projectsApi";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchPortfolioProject(decodeURIComponent(slug));

  if (!project) {
    return { title: "Project not found" };
  }

  const description =
    project.description?.trim() ||
    project.introduction?.trim() ||
    `${project.title} — a Ravan Studio portfolio project.`;

  return {
    title: `${project.title} | Portfolio | Ravan Studio`,
    description,
    alternates: {
      canonical: `/portfolio-details/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description,
      images: project.imageUrl ? [{ url: project.imageUrl }] : undefined,
    },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await fetchPortfolioProject(decodeURIComponent(slug));
  if (!project) {
    notFound();
  }

  const all = await fetchPortfolioProjects();
  const related = listItemsToRelatedCards(
    all.filter((p) => p.slug !== project.slug)
  ).slice(0, 3);

  return (
    <Layout headerStyle={2} footerStyle={2}>
      <PortfolioDetailSection project={project} />
      <Section2 related={related} />
    </Layout>
  );
}
