import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-6";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-6";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-6";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-6";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-6";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-6";
import Section6 from "@/components/sections/services-detail-pages/faq/service-6";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "Graphic Design, Logo Design & Brand Identity | Ravan Studio",
  description:
    "Logo design, full brand identity systems, UI/UX design, web graphics, social media graphics, and marketing design — all from Ravan Studio.",
  alternates: {
    canonical: "https://ravan.studio/services/graphic-design",
  },
  openGraph: {
    title: "Graphic Design — Ravan Studio",
    description:
      "Visual systems that work from a 16px favicon to a full-page ad. Logo, brand identity, UI/UX, and social media graphics — one coherent visual language.",
    url: "https://ravan.studio/services/graphic-design",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/graphic-design-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Graphic Design — Ravan Studio",
    description:
      "Visual systems that work from a 16px favicon to a full-page ad. Logo, brand identity, UI/UX, and social media graphics — one coherent visual language.",
    images: ["https://ravan.studio/images/graphic-design-og.jpg"],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ravan.studio/services/graphic-design/#webpage",
    url: "https://ravan.studio/services/graphic-design",
    name: "Graphic Design | Ravan Studio",
    description:
      "Logo design, full brand identity systems, UI/UX design, web graphics, social media graphics, and marketing design — all from Ravan Studio.",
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
          name: "Graphic Design",
          item: "https://ravan.studio/services/graphic-design",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://ravan.studio/services/graphic-design/#service",
    name: "Graphic Design",
    serviceType: "Graphic Design",
    description:
      "Logo design, full brand identity systems, UI/UX design, web graphics, social media graphics, and marketing design — all from Ravan Studio.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/graphic-design",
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
