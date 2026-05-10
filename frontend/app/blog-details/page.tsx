import Layout from "@/components/layout/Layout";

import BlogDetailClient from "@/components/sections/blog-details/BlogDetailClient";
import Section2 from "@/components/sections/blog-details/Section2";


export default function Blog_details() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2}>
                <BlogDetailClient />
                <Section2 />
            </Layout>
        </>
    );
}
