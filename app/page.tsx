import Layout from "@/components/layout/Layout";


// Sections 1, 2, 3, and 5 from Home-2
import Section1_H2 from "@/components/sections/home-2/Section1";
import Section2_H2 from "@/components/sections/home-2/Section2";


// Sections 4 and 6 from Home-1 as requested
import Section4_H1 from "@/components/sections/home-1/Section4";


// Remaining sections for layout stability (Placeholders for next steps)
import Section3 from "@/components/sections/home-4/Section3"
import Section6 from "@/components/sections/home-1/Section6"
import Section7 from "@/components/sections/home-2/Section7";
import Section9_H3 from "@/components/sections/home-3/Section9";
import Section9_H2 from "@/components/sections/home-2/Section9";
import Section10 from "@/components/sections/home-2/Section10";
import Section13 from "@/components/sections/home-2/Section13";

export default function Home() {
  return (
    <>
      {/* The Layout component must be updated to reflect the new Navigation Menu */}
      <Layout headerStyle={2} footerStyle={2}>
        {/* Word Sections 1 & 2: Site Title, Tagline & Hero */}
        <Section1_H2 />
        <Section2_H2 />

        {/* The extra space between the hero section and the services */}

        {/* Word Section 3: Services Overview ("Things we offer") */}
        <Section4_H1 />

        {/* Word Section 5: Social Proof (Stats Bar) */}
        <Section9_H2 />

        {/* Word Section 4: Why Ravan ("Why Choose us")  home 2*/}
        <Section10 />

        {/* Word Section 6: Portfolio ("Selected work we are proud of") home 2 */}
        <Section7 />

        {/* Word Section 7: Our Process  home 4 */}
        <Section3 />

        {/* Word Section 7: Our Process */}
        <Section6 />

        {/* Word Section 9: Blog */}
        <Section13 />

        {/* Word Section 7: Our Process */}
        <Section9_H3 />

        {/* Placeholder sections for next update */}
      </Layout>
    </>
  );
}
