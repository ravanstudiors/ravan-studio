import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/contact-1/Section1";
import Section2 from "@/components/sections/about-2/Section4";
import Section8_H3 from "@/components/sections/home-3/Section8";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Start Your Project | Ravan Studio",
  description:
    "Get in touch with Ravan Studio for web development, design, e-commerce, and SEO. Tell us about your project and we'll respond within one business day.",
  alternates: {
    canonical: "/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Contact1Page() {
  return (
    <Layout headerStyle={2} footerStyle={2}>
      <Section1 />
    </Layout>
  );
}
