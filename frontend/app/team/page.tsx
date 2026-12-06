import Layout from "@/components/layout/Layout";
import type { Metadata } from "next";

import Section1 from "@/components/sections/services-1/Section1";
import Section2 from "@/components/sections/home-3/Section9";

export const metadata: Metadata = {
  title: "Our Team — The People Behind the Studio | Ravan Studio",
  description:
    "Meet the Ravan Studio team: the strategic lead, creative director, SEO architect, and performance marketer who build your project directly.",
  alternates: {
    canonical: "https://ravan.studio/team",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Team() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2}>
        <Section1 />
        <Section2 />
      </Layout>
    </>
  );
}
