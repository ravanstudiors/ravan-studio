import Layout from "@/components/layout/Layout";
import type { Metadata } from "next";
import Script from "next/script";

// Metadata for homepage SEO
export const metadata: Metadata = {
  title: "Ravan Studio | Web Development, Design & SEO Studio",
  description:
    "Ravan Studio builds web applications, e-commerce stores, WordPress sites, and brand identities - then grows them through SEO. One studio. Everything flows.",
  alternates: {
    canonical: "https://ravan.studio",
  },
  openGraph: {
    title: "Ravan Studio | Web Development, Design & SEO Studio",
    description:
      "From full-stack web apps to WooCommerce stores, brand identities, and SEO that compounds - Ravan Studio builds and grows your digital presence.",
    url: "https://ravan.studio",
    images: [
      {
        url: "https://ravan.studio/images/og-homepage.jpg",
        width: 1200,
        height: 630,
        alt: "Ravan Studio - Web Development, Design and SEO Studio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravan Studio | Web Development, Design & SEO Studio",
    description:
      "From full-stack web apps to WooCommerce stores, brand identities, and SEO that compounds - Ravan Studio builds and grows your digital presence.",
    images: ["https://ravan.studio/images/og-homepage.jpg"],
  },
};

// Sections 1, 2, 3, and 5 from Home-2
import Section1_H2 from "@/components/sections/home-2/Section1";
import Section2_H2 from "@/components/sections/home-2/Section2";
import Section1_H4 from "@/components/sections/home-4/Section1";
import HeroDark from "@/components/sections/home-4/HeroDark";
import HeroGrowup from "@/components/sections/home-4/HeroGrowup";

// Trial redesign: set to false to go back to the previous hero + header.
const USE_DARK_HERO = false;
// Growup-style light gradient hero trial (set false to go back).
const USE_GROWUP_HERO = true;

// Sections 4 and 6 from Home-1 as requested
import Section4_H1 from "@/components/sections/home-1/Section4";

// Remaining sections for layout stability (Placeholders for next steps)
import Section3 from "@/components/sections/home-4/Section3";
import Section6 from "@/components/sections/home-1/Section6";
import Section7 from "@/components/sections/home-1/Section7";
import Section9_H3 from "@/components/sections/home-3/Section9";
import Section9_H2 from "@/components/sections/home-2/Section9";
import Section14_H1 from "@/components/sections/home-1/Section14";
import Section16_H1 from "@/components/sections/home-1/Section16";
import Section13_H1 from "@/components/sections/home-1/Section13";
import Section2_H4 from "@/components/sections/home-4/Section2";
import Section5_H1 from "@/components/sections/home-1/Section5";
import Section8_H3 from "@/components/sections/home-3/Section8";

export default function Home() {
  return (
    <>
      {/* The Layout component must be updated to reflect the new Navigation Menu */}
      <Layout headerStyle={4} hideHeader={USE_DARK_HERO || USE_GROWUP_HERO} footerStyle={2}>
        {/* Hero Section */}
        {USE_GROWUP_HERO ? <HeroGrowup /> : USE_DARK_HERO ? <HeroDark /> : <Section1_H4 />}

        {/* Services */}
        <Section2_H4 />

        {/* Social Proof numbers */}
        <Section9_H2 />

        {/* Why Ravan?*/}
        <Section7 />

        {/* Projects */}
        <Section5_H1 />

        {/*Our process */}
        <Section14_H1 />

        {/* Testimonials */}
        {/* commented out the testimonial as we dont have any currently */}
        {/* <Section16_H1 /> */}

        {/* Blog */}
        <Section13_H1 />

        {/* Team */}
        <Section9_H3 />

        {/* Pre footer: CTA */}
        <Section8_H3 />
      </Layout>

      {/* Schema Block 1 — Organization */}
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Organization", "ProfessionalService"],
            "@id": "https://ravan.studio/#organization",
            name: "Ravan Studio",
            url: "https://ravan.studio",
            logo: {
              "@type": "ImageObject",
              url: "https://ravan.studio/assets/imgs/logo.webp",
              width: 512,
              height: 512,
            },
            description:
              "Ravan Studio is a web development, design, and SEO studio offering full-stack web apps, backend systems, e-commerce, WordPress, brand identity, and search optimization.",
            slogan: "We Build. We Flow. We Grow.",
            foundingDate: "2024",
            areaServed: "Worldwide",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Karachi",
              addressCountry: "PK",
            },
            knowsAbout: [
              "Full-Stack Web Development",
              "Custom Web Applications",
              "Company Websites",
              "Portfolio Websites",
              "Admin Dashboards",
              "Authentication Systems",
              "CRUD Systems",
              "Backend Development",
              "API Development",
              "E-Commerce Development",
              "WooCommerce Development",
              "Website Automation",
              "Email Integrations",
              "AI Chatbot Integration",
              "WordPress Development",
              "Custom WordPress Plugin Development",
              "UI/UX Design",
              "Logo Design",
              "Brand Identity",
              "Web Graphics",
              "Social Media Graphics",
              "Marketing Design",
              "Search Engine Optimization",
            ],
            member: [
              { "@id": "https://ravan.studio/team/zabih-bakhtiari/#person" },
              { "@id": "https://ravan.studio/team/setara-bakhtiari/#person" },
              { "@id": "https://ravan.studio/team/freshta-nazari/#person" },
              { "@id": "https://ravan.studio/team/tamana-samim/#person" },
            ],
            contactPoint: {
              "@type": "ContactPoint",
              email: "info@ravan.studio",
              contactType: "customer service",
              availableLanguage: ["English", "Persian"],
            },
            sameAs: [
              "https://www.linkedin.com/company/ravan-studio/",
              "https://x.com/Ravan_Studio",
              "https://www.facebook.com/ravanstudio26/",
              "https://www.instagram.com/ravanstudio.rs",
            ],
          }),
        }}
      />

      {/* Schema Block 2 — WebSite */}
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://ravan.studio/#website",
            url: "https://ravan.studio",
            name: "Ravan Studio",
            description: "Web Development, Graphic Design & SEO Studio",
            publisher: { "@id": "https://ravan.studio/#organization" },
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate:
                  "https://ravan.studio/search?q={search_term_string}",
              },
              "query-input": "required name=search_term_string",
            },
            inLanguage: "en-US",
          }),
        }}
      />

      {/* Schema Block 3 — WebPage */}
      <Script
        id="webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://ravan.studio/#webpage",
            url: "https://ravan.studio",
            name: "Ravan Studio | Web Development, Design & SEO Studio",
            description:
              "Ravan Studio builds web applications, e-commerce stores, WordPress sites, and brand identities - then grows them through SEO. One studio. Everything flows.",
            isPartOf: { "@id": "https://ravan.studio/#website" },
            about: { "@id": "https://ravan.studio/#organization" },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: "https://ravan.studio/images/og.jpg",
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
              ],
            },
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "h2", ".hero-sub"],
            },
            inLanguage: "en-US",
            datePublished: "2025-01-01",
            dateModified: "2026-05-27",
          }),
        }}
      />

      {/* Schema Block 4 — ItemList (All 7 Services) */}
      <Script
        id="services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Ravan Studio Services",
            description:
              "Full-spectrum digital services: web development, backend systems, e-commerce, WordPress, graphic design, and SEO.",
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
                    "Admin dashboards, authentication systems, CRUD systems, and backend API development.",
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
                    "UI/UX design, web graphics, logo design, brand identity, social media graphics, and marketing design.",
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
    </>
  );
}
