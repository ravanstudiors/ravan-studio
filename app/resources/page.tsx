import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/home-2/Section1";
import Section4_H4 from "@/components/sections/home-4/Section4";
import Section12_H3 from "@/components/sections/home-3/Section12";
import Section8_H3 from "@/components/sections/home-3/Section8";

export default function Home_2() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section1 />
                <Section4_H4/>
                <Section12_H3/>
                <Section8_H3/>
            </Layout>
        </>
    );
}
