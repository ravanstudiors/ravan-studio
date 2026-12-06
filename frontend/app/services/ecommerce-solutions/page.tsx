import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-3";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-3";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-3";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-3";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-3";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-3";
import Section6 from "@/components/sections/services-detail-pages/faq/service-3";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "E-Commerce & WooCommerce Development | Ravan Studio",
  description:
    "Ravan Studio builds e-commerce websites and WooCommerce stores that are fast, mobile-first, and conversion-optimised. Built to sell from day one.",
  alternates: {
    canonical: "https://ravan.studio/services/ecommerce-solutions",
  },
  openGraph: {
    title: "E-Commerce Solutions — Ravan Studio",
    description:
      "Online stores that convert. WooCommerce development, custom e-commerce builds, and checkout optimisation — all built around how your customers actually shop.",
    url: "https://ravan.studio/services/ecommerce-solutions",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/ecommerce-solutions-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Solutions — Ravan Studio",
    description:
      "Online stores that convert. WooCommerce development, custom e-commerce builds, and checkout optimisation — all built around how your customers actually shop.",
    images: ["https://ravan.studio/images/ecommerce-solutions-og.jpg"],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ravan.studio/services/ecommerce-solutions/#webpage",
    url: "https://ravan.studio/services/ecommerce-solutions",
    name: "E-Commerce Solutions | Ravan Studio",
    description:
      "Ravan Studio builds e-commerce websites and WooCommerce stores that are fast, mobile-first, and conversion-optimised. Built to sell from day one.",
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
          name: "E-Commerce Solutions",
          item: "https://ravan.studio/services/ecommerce-solutions",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://ravan.studio/services/ecommerce-solutions/#service",
    name: "E-Commerce Solutions",
    serviceType: "E-Commerce Development",
    description:
      "Ravan Studio builds e-commerce websites and WooCommerce stores that are fast, mobile-first, and conversion-optimised. Built to sell from day one.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/ecommerce-solutions",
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
