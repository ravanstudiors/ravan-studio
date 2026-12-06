import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/portfolio-2/Section1";
import ServicesSection from "@/components/sections/home-3/Section4";
import Section2 from "@/components/sections/about-3/Section7";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Portfolio — Web Development & Design Projects | Ravan Studio",
  description:
    "Explore Ravan Studio's portfolio of web applications, e-commerce stores, WordPress sites, and brand identity projects. Real work. Real results.",
  alternates: {
    canonical: "https://ravan.studio/portfolio",
  },
  openGraph: {
    title: "Ravan Studio Portfolio — Projects That Prove the Point",
    description:
      "Web applications, e-commerce builds, brand identities, and SEO campaigns — a curated selection of what happens when development, design, and strategy work as one.",
    url: "https://ravan.studio/portfolio",
    images: [
      {
        url: "https://ravan.studio/images/portfolio-og.jpg",
        width: 1200,
        height: 630,
        alt: "Ravan Studio Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravan Studio Portfolio — Projects That Prove the Point",
    description:
      "Web applications, e-commerce builds, brand identities, and SEO campaigns — a curated selection of what happens when development, design, and strategy work as one.",
    images: ["https://ravan.studio/images/portfolio-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Portfolio2Page() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2}>
        <Section1 />
        <ServicesSection />
        <Section2 />
      </Layout>

      <Script
        id="portfolio-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://ravan.studio/portfolio/#webpage",
            url: "https://ravan.studio/portfolio",
            name: "Portfolio — Web Development & Design Projects | Ravan Studio",
            description:
              "Explore Ravan Studio's portfolio of web applications, e-commerce stores, WordPress sites, and brand identity projects. Real work. Real results.",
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
                  name: "Portfolio",
                  item: "https://ravan.studio/portfolio",
                },
              ],
            },
            inLanguage: "en-US",
          }),
        }}
      />
    </>
  );
}
