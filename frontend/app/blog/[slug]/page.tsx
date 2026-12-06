import Layout from "@/components/layout/Layout";
import BlogDetailContent from "@/components/sections/blog-details/BlogDetailContent";
import Section2 from "@/components/sections/blog-details/Section2";
import { fetchBlogBySlug } from "@/lib/blogsApi";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(decodeURIComponent(slug));

  if (!blog) {
    return { title: "Post not found" };
  }

  const description =
    blog.excerpt?.replace(/<[^>]+>/g, "").trim() ||
    `${blog.title} — an article from Ravan Studio.`;

  return {
    title: `${blog.title} | Blog | Ravan Studio`,
    description,
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      title: blog.title,
      description,
      type: "article",
      images: blog.img ? [{ url: blog.img }] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(decodeURIComponent(slug));
  if (!blog) {
    notFound();
  }

  return (
    <Layout headerStyle={2} footerStyle={2}>
      <BlogDetailContent blog={blog} />
      <Section2 />
    </Layout>
  );
}
