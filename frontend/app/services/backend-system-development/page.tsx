import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-2";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-2";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-2";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-2";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-2";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-2";
import Section6 from "@/components/sections/services-detail-pages/faq/service-2";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "Backend & System Development | Ravan Studio",
  description:
    "Admin dashboards, authentication systems, CRUD platforms, and backend APIs — built for clarity, security, and maintainability. Ravan Studio.",
  alternates: {
    canonical: "https://ravan.studio/services/backend-system-development",
  },
  openGraph: {
    title: "Backend & System Development — Ravan Studio",
    description:
      "The systems your business runs on: APIs, dashboards, auth flows, and data platforms — built clean, documented, and handover-ready.",
    url: "https://ravan.studio/services/backend-system-development",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/backend-system-development-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Backend & System Development — Ravan Studio",
    description:
      "The systems your business runs on: APIs, dashboards, auth flows, and data platforms — built clean, documented, and handover-ready.",
    images: ["https://ravan.studio/images/backend-system-development-og.jpg"],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ravan.studio/services/backend-system-development/#webpage",
    url: "https://ravan.studio/services/backend-system-development",
    name: "Backend & System Development | Ravan Studio",
    description:
      "Admin dashboards, authentication systems, CRUD platforms, and backend APIs — built for clarity, security, and maintainability. Ravan Studio.",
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
          name: "Backend & System Development",
          item: "https://ravan.studio/services/backend-system-development",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://ravan.studio/services/backend-system-development/#service",
    name: "Backend & System Development",
    serviceType: "Software Development",
    description:
      "Admin dashboards, authentication systems, CRUD platforms, and backend APIs — built for clarity, security, and maintainability. Ravan Studio.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/backend-system-development",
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
