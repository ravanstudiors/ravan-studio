import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-5";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-5";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-5";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-5";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-5";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-5";
import Section6 from "@/components/sections/services-detail-pages/faq/service-5";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "WordPress Development & Custom Plugin Development | Ravan Studio",
  description:
    "Fast, secure, and manageable WordPress websites and custom WordPress plugins. No bloat, no page builders — just clean professional WordPress development.",
  alternates: {
    canonical: "https://ravan.studio/services/wordpress-solutions",
  },
  openGraph: {
    title: "WordPress Solutions — Ravan Studio",
    description:
      "WordPress built to a higher standard. Custom themes, custom plugins, and performance-optimised sites your team can actually manage.",
    url: "https://ravan.studio/services/wordpress-solutions",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/wordpress-solutions-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Solutions — Ravan Studio",
    description:
      "WordPress built to a higher standard. Custom themes, custom plugins, and performance-optimised sites your team can actually manage.",
    images: ["https://ravan.studio/images/wordpress-solutions-og.jpg"],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ravan.studio/services/wordpress-solutions/#webpage",
    url: "https://ravan.studio/services/wordpress-solutions",
    name: "WordPress Solutions | Ravan Studio",
    description:
      "Fast, secure, and manageable WordPress websites and custom WordPress plugins. No bloat, no page builders — just clean professional WordPress development.",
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
          name: "WordPress Solutions",
          item: "https://ravan.studio/services/wordpress-solutions",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://ravan.studio/services/wordpress-solutions/#service",
    name: "WordPress Solutions",
    serviceType: "WordPress Development",
    description:
      "Fast, secure, and manageable WordPress websites and custom WordPress plugins. No bloat, no page builders — just clean professional WordPress development.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/wordpress-solutions",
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
