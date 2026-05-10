import Layout from "@/components/layout/Layout";

import Section1 from "@/components/sections/archive-1/Section1";
import Section2 from "@/components/sections/archive-1/Section2";
import Section8_H3 from "@/components/sections/home-3/Section8";


export default function Archive_1() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section1 />
                <Section2 />
                <Section8_H3/>
            </Layout>
        </>
    );
}
