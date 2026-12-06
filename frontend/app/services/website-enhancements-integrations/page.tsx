import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-4";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-4";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-4";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-4";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-4";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-4";
import Section6 from "@/components/sections/services-detail-pages/faq/service-4";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "Website Automation, Email & AI Chatbot Integration | Ravan Studio",
  description:
    "Website automation, email platform integrations, and AI chatbot implementation — extend your existing website without rebuilding it. Ravan Studio.",
  alternates: {
    canonical:
      "https://ravan.studio/services/website-enhancements-integrations",
  },
  openGraph: {
    title: "Website Enhancements & Integrations — Ravan Studio",
    description:
      "Automation workflows, email integrations, and AI chatbots added to your existing website. Your site working harder, without a rebuild.",
    url: "https://ravan.studio/services/website-enhancements-integrations",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/website-enhancements-integrations-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Enhancements & Integrations — Ravan Studio",
    description:
      "Automation workflows, email integrations, and AI chatbots added to your existing website. Your site working harder, without a rebuild.",
    images: [
      "https://ravan.studio/images/website-enhancements-integrations-og.jpg",
    ],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id":
      "https://ravan.studio/services/website-enhancements-integrations/#webpage",
    url: "https://ravan.studio/services/website-enhancements-integrations",
    name: "Website Enhancements & Integrations | Ravan Studio",
    description:
      "Website automation, email platform integrations, and AI chatbot implementation — extend your existing website without rebuilding it. Ravan Studio.",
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
          name: "Website Enhancements & Integrations",
          item: "https://ravan.studio/services/website-enhancements-integrations",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id":
      "https://ravan.studio/services/website-enhancements-integrations/#service",
    name: "Website Enhancements & Integrations",
    serviceType: "Web Integration",
    description:
      "Website automation, email platform integrations, and AI chatbot implementation — extend your existing website without rebuilding it. Ravan Studio.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/website-enhancements-integrations",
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
