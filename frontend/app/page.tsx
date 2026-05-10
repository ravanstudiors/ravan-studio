import Layout from "@/components/layout/Layout";

// Sections 1, 2, 3, and 5 from Home-2
import Section1_H2 from "@/components/sections/home-2/Section1";
import Section2_H2 from "@/components/sections/home-2/Section2";
import Section1_H4 from "@/components/sections/home-4/Section1";


// Sections 4 and 6 from Home-1 as requested
import Section4_H1 from "@/components/sections/home-1/Section4";


// Remaining sections for layout stability (Placeholders for next steps)
import Section3 from "@/components/sections/home-4/Section3"
import Section6 from "@/components/sections/home-1/Section6"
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
      <Layout headerStyle={4} footerStyle={2}>
        {/* Hero Section */}
        <Section1_H4 />
        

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
        <Section16_H1 />

        {/* Blog */}
        <Section13_H1 />

        {/* Team */}
        <Section9_H3 />

        {/* Pre footer: CTA */}
        <Section8_H3/>
      </Layout>
    </>
  );
}
