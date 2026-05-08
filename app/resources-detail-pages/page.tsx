import Layout from "@/components/layout/Layout";

import Section17_H1 from "@/components/sections/home-1/Section17";
import Section15_H1 from "@/components/sections/home-1/Section15";

export default function Home_2() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <Section17_H1 />
                <Section15_H1/>
            </Layout>
        </>
    );
}
