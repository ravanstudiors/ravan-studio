import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/about-1/Section1";
import Section2 from "@/components/sections/home-2/Section9";
import Section9_H3 from "@/components/sections/home-3/Section9";
import Section9_H2 from "@/components/sections/home-2/Section9";
import Section7_H3 from "@/components/sections/home-3/Section7";
import Section7_H1 from "@/components/sections/home-1/Section7";
import Section8_H3 from "@/components/sections/home-3/Section8";
import Section14_H1 from "@/components/sections/home-1/Section14";
// import Section15_H1 from "@/components/sections/home-1/Section15";

import Section3 from "@/components/sections/home-4/Section3";

export default function About_1() {
    return (
      <>
        <Layout headerStyle={2} footerStyle={2}>
          {/* Hero */}
          <Section1 />

          {/* Why Ravan Exists? */}
          <Section7_H1 />

          {/* What we build and scale */}\
          {/* <Section15_H1/> */}
          {/* <Section7_H3 /> */}

          {/* Our Process */}
          <Section14_H1 />

          {/* Team */}
          <Section9_H3 />

          {/* Social Proof numbers */}
          <Section9_H2 />
          {/* <Section6 classList="bg-neutral-50" /> */}

          {/* Why choose us? */}
          <Section7_H3 />
          {/* <Section7_H1 /> */}

          {/* CTA */}
          <Section8_H3 />
        </Layout>
      </>
    );
}
