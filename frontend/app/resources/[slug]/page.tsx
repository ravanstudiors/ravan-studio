import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Layout from "@/components/layout/Layout";

import ResourceComingSoon from "@/components/sections/home-1/Section15";
import ResourceDetailMarketing from "@/components/sections/resources/ResourceDetail";
import { fetchPublishedResourceBySlug } from "@/lib/resourcesApi";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = await fetchPublishedResourceBySlug(slug);
  if (!resource) {
    return { title: "Resource not found" };
  }
  const title = resource.seoTitle?.trim() || resource.title;
  const description =
    resource.seoDescription?.trim() || resource.excerpt?.trim() || undefined;
  return {
    title,
    description,
    alternates: {
      canonical: `/resources/${resource.slug}`,
    },
    openGraph: {
      title,
      description,
      images: resource.coverImageUrl
        ? [{ url: resource.coverImageUrl }]
        : undefined,
    },
  };
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const resource = await fetchPublishedResourceBySlug(slug);
  if (!resource) notFound();

  return (
    <Layout headerStyle={2} footerStyle={2}>
      <ResourceDetailMarketing resource={resource} />
      <ResourceComingSoon />
    </Layout>
  );
}
