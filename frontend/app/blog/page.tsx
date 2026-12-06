import Layout from "@/components/layout/Layout";
import type { Metadata } from "next";
import Script from "next/script";

import Section1 from "@/components/sections/archive-1/Section1";
import Section2 from "@/components/sections/archive-1/Section2";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "Insights & Articles — Web Development, Design & SEO | Ravan Studio",
  description:
    "Articles and insights from Ravan Studio on web development, SEO strategy, design systems, and digital growth. Written by the team building the work.",
  alternates: {
    canonical: "https://ravan.studio/blog",
  },
  openGraph: {
    title: "Ravan Studio Insights — Articles on Web Dev, Design & SEO",
    description:
      "Practical articles on web development, semantic SEO, brand design, and digital strategy — from the team that builds and grows digital products every day.",
    url: "https://ravan.studio/blog",
    images: [
      {
        url: "https://ravan.studio/images/blog-og.jpg",
        width: 1200,
        height: 630,
        alt: "Ravan Studio Insights",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravan Studio Insights — Articles on Web Dev, Design & SEO",
    description:
      "Practical articles on web development, semantic SEO, brand design, and digital strategy — from the team that builds and grows digital products every day.",
    images: ["https://ravan.studio/images/blog-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Archive_1() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2}>
        <Section1 />
        <Section2 />
        <Section8_H3 />
      </Layout>

      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": "https://ravan.studio/blog/#webpage",
            url: "https://ravan.studio/blog",
            name: "Insights & Articles — Ravan Studio",
            description:
              "Articles and insights from Ravan Studio on web development, SEO strategy, design systems, and digital growth.",
            isPartOf: { "@id": "https://ravan.studio/#website" },
            publisher: { "@id": "https://ravan.studio/#organization" },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://ravan.studio",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Blog",
                  item: "https://ravan.studio/blog",
                },
              ],
            },
            inLanguage: "en-US",
          }),
        }}
      />
    </>
  );
}
