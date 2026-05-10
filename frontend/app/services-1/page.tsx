import Layout from "@/components/layout/Layout";

import Section1_H3 from "@/components/sections/home-3/Section1";
import Section2 from "@/components/sections/home-1/Section4";
import Section3 from "@/components/sections/about-3/Section5";
import Section4_H3 from "@/components/sections/home-3/Section4";
import Section11_H1 from "@/components/sections/home-1/Section11";
import Section8_H3 from "@/components/sections/home-3/Section8";


export default function Services_1() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                {/* Hero */}
                <Section1_H3 />

                {/* Services List */}
                <Section4_H3 />

                {/* Images */}
                <Section3 />

                {/* <Section4 className="pt-0" showNoise={false} /> */}


                {/* FAQ */}
                <Section11_H1 classList="border-top-100" />

                {/* CTA */}
                <Section8_H3/>
            </Layout>
        </> 
    );
}
