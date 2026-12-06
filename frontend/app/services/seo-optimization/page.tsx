import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-7";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-7";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-7";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-7";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-7";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-7";
import Section6 from "@/components/sections/services-detail-pages/faq/service-7";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "SEO & Search Engine Optimization | Ravan Studio",
  description:
    "Ravan Studio builds search visibility through semantic SEO, technical audits, and entity-based content strategy. Rankings that compound — not campaigns that expire.",
  alternates: {
    canonical: "https://ravan.studio/services/seo-optimization",
  },
  openGraph: {
    title: "SEO & Optimization — Ravan Studio",
    description:
      "Organic visibility built on topical authority and technical SEO infrastructure — not keyword lists. Search rankings that compound month after month.",
    url: "https://ravan.studio/services/seo-optimization",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/seo-optimization-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO & Optimization — Ravan Studio",
    description:
      "Organic visibility built on topical authority and technical SEO infrastructure — not keyword lists. Search rankings that compound month after month.",
    images: ["https://ravan.studio/images/seo-optimization-og.jpg"],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ravan.studio/services/seo-optimization/#webpage",
    url: "https://ravan.studio/services/seo-optimization",
    name: "SEO & Optimization | Ravan Studio",
    description:
      "Ravan Studio builds search visibility through semantic SEO, technical audits, and entity-based content strategy. Rankings that compound — not campaigns that expire.",
    isPartOf: { "@id": "https://ravan.studio/#website" },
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
          name: "Services",
          item: "https://ravan.studio/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "SEO & Optimization",
          item: "https://ravan.studio/services/seo-optimization",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://ravan.studio/services/seo-optimization/#service",
    name: "SEO & Optimization",
    serviceType: "Search Engine Optimization",
    description:
      "Ravan Studio builds search visibility through semantic SEO, technical audits, and entity-based content strategy. Rankings that compound — not campaigns that expire.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/seo-optimization",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Layout headerStyle={2} footerStyle={2}>
        {/* Hero */}
        <Section1 />
        {/* image slider of the hero */}
        <ImageSlider />

        {/* What we offer */}
        <Section2 />

        {/* What you get */}
        <Section3 />

        {/* Why Ravan Studio */}
        <Section4 />

        {/* How we work */}
        <Section5 />

        {/* FAQ */}
        <Section6 />

        {/* CTA */}
        <Section8_H3 />
      </Layout>
    </>
  );
}
