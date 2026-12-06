export type TeamMemberProfile = {
    slug: string;
    linkPost: string;
    img: string;
    name: string;
    position: string;
    email: string;
    linkedin: string;
    /** Path of the member's personal portfolio on ravan.studio (omit until it is live). */
    portfolio?: string;
    /** false when the portfolio is set to noindex, so it is left out of the sitemap. Default true. */
    portfolioInSitemap?: boolean;
    classList: string;
    bio: string;
    /** Longer description shown on the member's detail page. */
    about: string[];
    /** A few pieces of work taken from the member's own portfolio. */
    highlights: { title: string; text: string }[];
    knowsAbout: string[];
};

export const TEAM_MEMBERS: TeamMemberProfile[] = [
    {
        slug: "zabih-bakhtiari",
        linkPost: "/team/zabih-bakhtiari",
        img: "/assets/imgs/pages/aboutpage/img-17.webp",
        name: "Zabih Bakhtiari",
        position: "Lead Digital Marketing & SEO Director",
        email: "zabih@ravan.studio",
        linkedin: "https://www.linkedin.com/in/zabih-bakhtiari/",
        portfolio: "/zabih-bakhtiari",
        classList: "col-lg-3 col-md-6 pt-md-5",
        bio: "Zabih leads SEO and digital marketing at Ravan Studio. He has built 300+ websites for Australian businesses and plans every one around being found on Google and cited in AI answers.",
        about: [
            "Zabih is a full-stack developer and SEO director who co-founded Ravan Studio. For over five years he has led a team of WordPress specialists, building mostly for local businesses such as towing and car removals, tradies, scrap metal recyclers, builders and community groups.",
            "His approach starts with the business as an entity: name, address, services and links that agree everywhere. Then comes a page for every service, suburb and question, with schema on every template. At Ravan Studio he applies the same method to technical SEO, local search and growth strategy.",
        ],
        highlights: [
            { title: "300+ sites built", text: "Local business websites across Australia, from tradie sites to Shopify stores for trade buyers." },
            { title: "Local SEO case study", text: "Six months of local SEO for an Adelaide scrap metal recycler: 80% more clicks and 27 AI mentions." },
            { title: "Built to be cited by AI", text: "Sites structured so they rank in Google and are quoted by AI search, not just indexed." },
        ],
        knowsAbout: ["SEO Strategy", "Technical SEO", "Local SEO", "Digital Marketing", "Google Ads"],
    },
    {
        slug: "setara-bakhtiari",
        linkPost: "/team/setara-bakhtiari",
        img: "/assets/imgs/pages/aboutpage/img-18.webp",
        name: "Setara Bakhtiari",
        position: "Studio Lead",
        email: "setara@ravan.studio",
        linkedin: "https://www.linkedin.com/in/setara-bakhtiari-bba459336/",
        portfolio: "/setara-bakhtiari",
        classList: "col-lg-3 col-md-6",
        bio: "Setara leads the studio's creative direction and delivery. As a co-founder and full-stack developer who also paints, she keeps design and code consistent from first idea to launch.",
        about: [
            "Setara co-founded Ravan Studio to learn how to work as a remote team and to raise the standard of how the studio builds. She works across Python, Django and Next.js, and designs in Illustrator, so she can lead both the creative direction and the build.",
            "Outside client work she has led student-focused projects, including Safe Minds, a mentoring and mental health program selected for an international youth campaign, and Color & Code, a community coding program for female students. She brings the same care for people to how the studio runs.",
        ],
        highlights: [
            { title: "Ravan Flow", text: "Full-stack work on the studio's job management platform for trade businesses." },
            { title: "Ravan Studio website", text: "Built the front end of the studio's own site with Next.js, working remotely through GitHub." },
            { title: "Safe Minds and Color & Code", text: "Led free mentoring for students and co-founded a coding program for girls at Firdowsi High School." },
        ],
        knowsAbout: ["Studio Leadership", "Creative Direction", "Brand Identity", "UI/UX Design"],
    },
    {
        slug: "freshta-nazari",
        linkPost: "/team/freshta-nazari",
        img: "/assets/imgs/pages/aboutpage/img-19.webp",
        name: "Freshta Nazari",
        position: "Frontend Developer",
        email: "freshta@ravan.studio",
        linkedin: "https://www.linkedin.com/in/freshta-nazari-7575a135b/",
        portfolio: "/freshta-nazari",
        classList: "col-lg-3 col-md-6 pt-md-5",
        bio: "Freshta builds the interfaces clients and their customers see. She works in React and Next.js and cares about how a product works, earns trust and fits the people using it.",
        about: [
            "Freshta is a Computer Science student with a data science certificate. She works with JavaScript, TypeScript, React, Next.js and Python, and brings solid engineering habits to front-end work: clean code, testing and maintainable structure.",
            "Alongside her work at Ravan Studio she has built a retrieval-augmented AI pipeline and works on data analysis, building toward AI engineering.",
        ],
        highlights: [
            { title: "Selected projects", text: "StatisLab, Nota, Khurasan Hub and the VoltIQ website, all featured on her portfolio." },
            { title: "AI and data", text: "A hybrid-search RAG pipeline plus data cleaning and analysis, building toward AI engineering." },
            { title: "Full-stack foundations", text: "React, Next.js, Node.js and Supabase, with API design, testing and multi-tenant platform thinking behind the interfaces." },
        ],
        knowsAbout: ["Front-End Development", "React", "Next.js", "Web Performance"],
    },
    {
        slug: "tamana-samim",
        linkPost: "/team/tamana-samim",
        img: "/assets/imgs/pages/aboutpage/img-20.webp",
        name: "Tamana Samim",
        position: "Backend Developer",
        email: "tamana@ravan.studio",
        linkedin: "https://www.linkedin.com/in/tamana-samim-7772372b1/",
        portfolio: "/tamana-samim",
        portfolioInSitemap: false, // her site.json sets robots: index=false
        classList: "col-lg-3 col-md-6",
        bio: "Tamana founded Ravan Studio and builds its backend: the APIs, databases and admin tools behind the studio's website and the products it ships for clients.",
        about: [
            "Tamana takes web products from idea to deployment, covering the front end, the backend and the database. She built the server behind the studio's live website with Node, including an admin dashboard for managing projects, blogs, services and team records.",
            "She also works on larger platforms, such as a job management and finance platform for trade businesses and a scholarship database for students, where reliable data and clean APIs matter most.",
        ],
        highlights: [
            { title: "Ravan Studio backend", text: "The server and admin dashboard behind the studio's live website." },
            { title: "Ravan Flow", text: "A job management and purchasing platform for trade businesses." },
            { title: "Tab Scholar", text: "A scholarship database platform for students." },
        ],
        knowsAbout: ["Backend Development", "APIs", "Databases", "Node.js"],
    },
];

export function getTeamMemberBySlug(slug: string) {
    return TEAM_MEMBERS.find((member) => member.slug === slug);
}
