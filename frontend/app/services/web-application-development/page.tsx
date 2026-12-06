import { Metadata } from "next";
import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-1";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-1";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-1";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-1";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-1";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-1";
import Section6 from "@/components/sections/services-detail-pages/faq/service-1";
import Section8_H3 from "@/components/sections/home-3/Section8";

export const metadata: Metadata = {
  title: "Web Application Development | Ravan Studio",
  description:
    "Ravan Studio builds full-stack web applications, company websites, portfolio sites, and custom web products. Mobile-first, SEO-ready, and performance-optimised from day one.",
  alternates: {
    canonical: "https://ravan.studio/services/web-application-development",
  },
  openGraph: {
    title: "Web Application Development — Ravan Studio",
    description:
      "From company websites to fully custom web applications — built full-stack, mobile-first, and performance-optimised. No templates. No shortcuts.",
    url: "https://ravan.studio/services/web-application-development",
    type: "website",
    images: [
      {
        url: "https://ravan.studio/images/web-application-development-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Application Development — Ravan Studio",
    description:
      "From company websites to fully custom web applications — built full-stack, mobile-first, and performance-optimised. No templates. No shortcuts.",
    images: ["https://ravan.studio/images/web-application-development-og.jpg"],
  },
  robots: "index, follow",
};

export default function Services_details() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ravan.studio/services/web-application-development/#webpage",
    url: "https://ravan.studio/services/web-application-development",
    name: "Web Application Development | Ravan Studio",
    description:
      "Ravan Studio builds full-stack web applications, company websites, portfolio sites, and custom web products. Mobile-first, SEO-ready, and performance-optimised from day one.",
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
          name: "Web Application Development",
          item: "https://ravan.studio/services/web-application-development",
        },
      ],
    },
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://ravan.studio/services/web-application-development/#service",
    name: "Web Application Development",
    serviceType: "Web Development",
    description:
      "Ravan Studio builds full-stack web applications, company websites, portfolio sites, and custom web products. Mobile-first, SEO-ready, and performance-optimised from day one.",
    provider: { "@id": "https://ravan.studio/#organization" },
    areaServed: "Worldwide",
    url: "https://ravan.studio/services/web-application-development",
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

        {/* Pre footer: CTA */}
        <Section8_H3 />
      </Layout>
    </>
  );
}
