import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/services-detail-pages/hero-sections/service-1";
import ImageSlider from "@/components/sections/services-detail-pages/image-sliders/service-1";
import Section2 from "@/components/sections/services-detail-pages/what-we-offer/service-1";
import Section3 from "@/components/sections/services-detail-pages/what-you-get/service-1";
import Section4 from "@/components/sections/services-detail-pages/why-ravan/service-1";
import Section5 from "@/components/sections/services-detail-pages/how-we-work/service-1";
import Section6 from "@/components/sections/services-detail-pages/faq/service-1";
import Section8_H3 from "@/components/sections/home-3/Section8";

export default function Services_details() {
    return (
      <>
        <Layout headerStyle={2} footerStyle={2}>
          {/* Hero */}
          <Section1 />
          {/* image slider of the hero */}
          <ImageSlider />

          {/* What we offer */}
          <Section2/>

          {/* What you get */}
          <Section3 />

          {/* Why Ravan Studio */}
          <Section4 />

          {/* How we work */}
          <Section5 />

          {/* FAQ */}
          <Section6 />
          

          {/* Pre footer: CTA */}
           <Section8_H3/>
        </Layout>
      </>
    );
}
