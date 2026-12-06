import Layout from "@/components/layout/Layout";
import type { Metadata } from "next";
import Script from "next/script";

import Section1_H3 from "@/components/sections/home-3/Section1";
import Section4_H3 from "@/components/sections/home-3/Section4";
import Section3 from "@/components/sections/about-3/Section5";
import Section11_H1 from "@/components/sections/home-1/Section11";
import Section8_H3 from "@/components/sections/home-3/Section8";

// Metadata for Services page SEO
export const metadata: Metadata = {
  title: "Studio Services — Web Development, Design & SEO | Ravan Studio",
  description:
    "Ravan Studio offers 7 digital services: web application development, backend systems, e-commerce, WordPress, website integrations, graphic design, and SEO. One studio. Full spectrum.",
  alternates: {
    canonical: "https://ravan.studio/services",
  },
  openGraph: {
    title: "Ravan Studio Services — Web Development, Design & SEO",
    description:
      "7 service categories. 27 capabilities. Web apps, backend systems, e-commerce, WordPress, integrations, graphic design, and SEO — all from one studio.",
    url: "https://ravan.studio/services",
    images: [
      {
        url: "https://ravan.studio/images/services-og.jpg",
        width: 1200,
        height: 630,
        alt: "Ravan Studio — Full Service Web Development, Design and SEO Studio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravan Studio Services — Web Development, Design & SEO",
    description:
      "7 service categories. 27 capabilities. Web apps, backend systems, e-commerce, WordPress, integrations, graphic design, and SEO — all from one studio.",
    images: ["https://ravan.studio/images/services-og.jpg"],
  },
};

export default function Services() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2}>
        {/* Hero */}
        <Section1_H3 />

        {/* Services List */}
        <Section4_H3 />

        {/* Images — hidden on mobile (Bootstrap: d-none d-md-block) */}
        <div className="d-none d-md-block">
          <Section3 />
        </div>
        {/* FAQ */}
        <Section11_H1 classList="border-top-100" />

        {/* CTA */}
        <Section8_H3 />
      </Layout>

      {/* Schema Block 1 — CollectionPage */}
      <Script
        id="collectionpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://ravan.studio/services/#webpage",
            url: "https://ravan.studio/services",
            name: "Studio Services — Ravan Studio | Web Development, Design & SEO",
            description:
              "Ravan Studio offers 7 service categories: web application development, backend systems, e-commerce, website integrations, WordPress, graphic design, and SEO.",
            isPartOf: { "@id": "https://ravan.studio/#website" },
            about: { "@id": "https://ravan.studio/#organization" },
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
              ],
            },
            inLanguage: "en-US",
          }),
        }}
      />

      {/* Schema Block 2 — ItemList (All 7 Services) */}
      <Script
        id="services-itemlist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Ravan Studio Services",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                item: {
                  "@type": "Service",
                  "@id":
                    "https://ravan.studio/services/web-application-development",
                  name: "Web Application Development",
                  serviceType: "Web Development",
                  description:
                    "Full-stack web development, company websites, portfolio websites, and custom web applications.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "ListItem",
                position: 2,
                item: {
                  "@type": "Service",
                  "@id":
                    "https://ravan.studio/services/backend-system-development",
                  name: "Backend & System Development",
                  serviceType: "Software Development",
                  description:
                    "Admin dashboards, authentication systems, CRUD-based systems, and backend & API development.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "ListItem",
                position: 3,
                item: {
                  "@type": "Service",
                  "@id": "https://ravan.studio/services/ecommerce-solutions",
                  name: "E-Commerce Solutions",
                  serviceType: "E-Commerce Development",
                  description:
                    "E-commerce websites and WooCommerce development.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "ListItem",
                position: 4,
                item: {
                  "@type": "Service",
                  "@id":
                    "https://ravan.studio/services/website-enhancements-integrations",
                  name: "Website Enhancements & Integrations",
                  serviceType: "Web Integration",
                  description:
                    "Website automation, email integrations, and AI chatbot integration.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "ListItem",
                position: 5,
                item: {
                  "@type": "Service",
                  "@id": "https://ravan.studio/services/wordpress-solutions",
                  name: "WordPress Solutions",
                  serviceType: "WordPress Development",
                  description:
                    "WordPress website development and custom WordPress plugin development.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "ListItem",
                position: 6,
                item: {
                  "@type": "Service",
                  "@id": "https://ravan.studio/services/graphic-design",
                  name: "Graphic Design",
                  serviceType: "Graphic Design",
                  description:
                    "UI/UX design, web graphics, logo design, brand identity, social media graphics, and marketing & promotional design.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "ListItem",
                position: 7,
                item: {
                  "@type": "Service",
                  "@id": "https://ravan.studio/services/seo-optimization",
                  name: "SEO & Optimization",
                  serviceType: "Search Engine Optimization",
                  description:
                    "Search engine optimization to build organic visibility, topical authority, and sustainable rankings.",
                  provider: { "@id": "https://ravan.studio/#organization" },
                  areaServed: "Worldwide",
                },
              },
            ],
          }),
        }}
      />

      {/* Schema Block 3 — FAQPage */}
      <Script
        id="faqpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What web development services does Ravan Studio offer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ravan Studio offers full-stack web development, company websites, portfolio websites, custom web applications, backend and API development, admin dashboards, and authentication systems.",
                },
              },
              {
                "@type": "Question",
                name: "Does Ravan Studio do WooCommerce development?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Our E-Commerce Solutions service includes dedicated WooCommerce development — from store setup and product catalogue architecture to payment integration and checkout optimisation.",
                },
              },
              {
                "@type": "Question",
                name: "Can Ravan Studio build a custom WordPress plugin?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Under WordPress Solutions we build both WordPress websites and custom WordPress plugins tailored to your specific business requirements.",
                },
              },
              {
                "@type": "Question",
                name: "Does Ravan Studio offer AI chatbot integration?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. AI chatbot integration is part of our Website Enhancements & Integrations service, alongside website automation and email platform integrations.",
                },
              },
              {
                "@type": "Question",
                name: "What does Ravan Studio's graphic design service include?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our graphic design service covers UI/UX design, web graphics, logo design, full brand identity systems, social media graphics, and marketing and promotional design.",
                },
              },
              {
                "@type": "Question",
                name: "Does Ravan Studio provide SEO services?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Our SEO & Optimization service builds organic search visibility through semantic content architecture, technical SEO, and entity-based optimization strategies that compound over time.",
                },
              },
              {
                "@type": "Question",
                name: "Does Ravan Studio work on projects of all sizes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. We work with early-stage startups building their first web product and with established businesses scaling their digital presence. Every engagement starts with a discovery session regardless of project size.",
                },
              },
            ],
          }),
        }}
      />
    </>
  );
}
