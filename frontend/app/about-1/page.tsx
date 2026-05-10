import Layout from "@/components/layout/Layout";
import type { Metadata } from "next";
import Script from "next/script";

import Section1 from "@/components/sections/about-1/Section1";
import Section9_H3 from "@/components/sections/home-3/Section9";
import Section9_H2 from "@/components/sections/home-2/Section9";
import Section7_H3 from "@/components/sections/home-3/Section7";
import Section7_H1 from "@/components/sections/home-1/Section7";
import Section8_H3 from "@/components/sections/home-3/Section8";
import Section14_H1 from "@/components/sections/home-1/Section14";

// Metadata for About page SEO
export const metadata: Metadata = {
  title: "About Ravan Studio — Web Development, Design & SEO Agency",
  description:
    "Ravan Studio is a web development, design, and SEO agency built on the belief that technology and strategy are the same conversation. Meet the team and see how we work.",
  alternates: {
    canonical: "https://ravan.studio/about",
  },
  openGraph: {
    title: "About Ravan Studio — Where Code Meets Design",
    description:
      "We're a web development, design, and SEO agency. Four people. Seven services. One studio that never loses context between disciplines.",
    url: "https://ravan.studio/about",
    images: [
      {
        url: "https://ravan.studio/images/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "The Ravan Studio team — web development, design, and SEO",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Ravan Studio — Where Code Meets Design",
    description:
      "We're a web development, design, and SEO agency. Four people. Seven services. One studio that never loses context between disciplines.",
    images: ["https://ravan.studio/images/about-og.jpg"],
  },
};

export default function About() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2}>
        {/* Hero */}
        <Section1 />

        {/* Why Ravan Exists? */}
        <Section7_H1 />

        {/* Our Process */}
        <Section14_H1 />

        {/* Team */}
        <Section9_H3 />

        {/* Social Proof numbers */}
        <Section9_H2 />

        {/* Why choose us? */}
        <Section7_H3 />

        {/* CTA */}
        <Section8_H3 />
      </Layout>

      {/* Block 1 — AboutPage */}
      <Script
        id="aboutpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": "https://ravan.studio/about/#webpage",
            url: "https://ravan.studio/about",
            name: "About Ravan Studio — Web Development, Design & SEO Agency",
            description:
              "Learn about Ravan Studio — a web development, design, and SEO agency built on the belief that technology and strategy are the same conversation. Meet the team, understand our philosophy, and see how we work.",
            isPartOf: { "@id": "https://ravan.studio/#website" },
            about: { "@id": "https://ravan.studio/#organization" },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: "https://ravan.studio/images/about-og.jpg",
              width: 1200,
              height: 630,
            },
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
                  name: "About",
                  item: "https://ravan.studio/about",
                },
              ],
            },
            inLanguage: "en-US",
            datePublished: "2025-01-01",
            dateModified: "2025-01-01",
          }),
        }}
      />

      {/* Block 2 — Organization (reinforcement) */}
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://ravan.studio/#organization",
            name: "Ravan Studio",
            url: "https://ravan.studio",
            slogan: "We Build. We Flow. We Grow.",
            foundingDate: "2024",
            description:
              "Ravan Studio is a web development, graphic design, and SEO agency that builds and grows digital products under one roof.",
            logo: {
              "@type": "ImageObject",
              url: "https://ravan.studio/images/logo.png",
              width: 512,
              height: 512,
            },
            member: [
              { "@id": "https://ravan.studio/team/zabih-bakhtiari/#person" },
              { "@id": "https://ravan.studio/team/setara-bakhtiari/#person" },
              { "@id": "https://ravan.studio/team/freshta-nazari/#person" },
              { "@id": "https://ravan.studio/team/tamana-samim/#person" },
            ],
            contactPoint: {
              "@type": "ContactPoint",
              email: "hello@ravan.studio",
              contactType: "customer service",
              availableLanguage: ["English", "Persian"],
            },
            sameAs: ["[ ADD LINKEDIN URL ]", "[ ADD INSTAGRAM URL ]"],
          }),
        }}
      />

      {/* Block 3 — ProfessionalService */}
      <Script
        id="professionalservice-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": "https://ravan.studio/#professionalservice",
            name: "Ravan Studio",
            url: "https://ravan.studio",
            priceRange: "$$",
            areaServed: { "@type": "Place", name: "Worldwide" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Ravan Studio Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Web Application Development",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Backend & System Development",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "E-Commerce Solutions",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Website Enhancements & Integrations",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "WordPress Solutions",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "Graphic Design" },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "SEO & Optimization",
                  },
                },
              ],
            },
            parentOrganization: {
              "@id": "https://ravan.studio/#organization",
            },
          }),
        }}
      />

      {/* Block 4 — FAQPage */}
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
                name: "What does Ravan mean?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ravan (روان) means flowing in Persian — fluid, effortless, and always forward. It defines our standard: software that does not frustrate, design that does not confuse, and SEO that does not plateau.",
                },
              },
              {
                "@type": "Question",
                name: "What services does Ravan Studio offer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ravan Studio offers web application development, backend and system development, e-commerce solutions, website enhancements and integrations, WordPress development, graphic design, and SEO.",
                },
              },
              {
                "@type": "Question",
                name: "Who founded Ravan Studio?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ravan Studio was co-founded by Zabih Bakhtiari and Setara Bakhtiari, with Freshta Nazari leading SEO and content strategy, and Tamana Samim leading performance marketing.",
                },
              },
              {
                "@type": "Question",
                name: "Does Ravan Studio work with international clients?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Ravan Studio serves clients worldwide. We communicate in English and Persian and have delivered projects across multiple industries and countries.",
                },
              },
              {
                "@type": "Question",
                name: "How does Ravan Studio start a new project?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Every engagement begins with a discovery and audit session — we map your objectives, review your existing digital presence, and agree on a strategy before any execution begins.",
                },
              },
            ],
          }),
        }}
      />

      {/* Block 5 — Person: Zabih Bakhtiari */}
      <Script
        id="person-zabih-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://ravan.studio/team/zabih-bakhtiari/#person",
            name: "Zabih Bakhtiari",
            jobTitle: "Co-Founder & Chief Executive Officer",
            url: "https://ravan.studio/team/zabih-bakhtiari",
            image: "https://ravan.studio/images/team/zabih-bakhtiari.jpg",
            worksFor: { "@id": "https://ravan.studio/#organization" },
            knowsAbout: [
              "Business Strategy",
              "Product Development",
              "Digital Marketing",
            ],
            sameAs: ["[ ADD LINKEDIN URL ]", "[ ADD OTHER VERIFIED PROFILE ]"],
          }),
        }}
      />

      {/* Block 6 — Person: Setara Bakhtiari */}
      <Script
        id="person-setara-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://ravan.studio/team/setara-bakhtiari/#person",
            name: "Setara Bakhtiari",
            jobTitle: "Co-Founder & Creative Director",
            url: "https://ravan.studio/team/setara-bakhtiari",
            image: "https://ravan.studio/images/team/setara-bakhtiari.jpg",
            worksFor: { "@id": "https://ravan.studio/#organization" },
            knowsAbout: [
              "UI/UX Design",
              "Brand Identity",
              "Visual Systems",
              "Product Design",
            ],
            sameAs: ["[ ADD LINKEDIN URL ]", "[ ADD OTHER VERIFIED PROFILE ]"],
          }),
        }}
      />

      {/* Block 7 — Person: Freshta Nazari */}
      <Script
        id="person-freshta-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://ravan.studio/team/freshta-nazari/#person",
            name: "Freshta Nazari",
            jobTitle: "Head of SEO & Content Strategy",
            url: "https://ravan.studio/team/freshta-nazari",
            image: "https://ravan.studio/images/team/freshta-nazari.jpg",
            worksFor: { "@id": "https://ravan.studio/#organization" },
            knowsAbout: [
              "Semantic SEO",
              "Content Architecture",
              "Entity Optimization",
              "Technical SEO",
            ],
            sameAs: ["[ ADD LINKEDIN URL ]", "[ ADD OTHER VERIFIED PROFILE ]"],
          }),
        }}
      />

      {/* Block 8 — Person: Tamana Samim */}
      <Script
        id="person-tamana-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://ravan.studio/team/tamana-samim/#person",
            name: "Tamana Samim",
            jobTitle: "Head of Performance Marketing",
            url: "https://ravan.studio/team/tamana-samim",
            image: "https://ravan.studio/images/team/tamana-samim.jpg",
            worksFor: { "@id": "https://ravan.studio/#organization" },
            knowsAbout: [
              "Paid Search",
              "Paid Social",
              "CRO",
              "Attribution Modelling",
              "Funnel Strategy",
            ],
            sameAs: ["[ ADD LINKEDIN URL ]", "[ ADD OTHER VERIFIED PROFILE ]"],
          }),
        }}
      />
    </>
  );
}
