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
    knowsAbout: string[];
};

export const TEAM_MEMBERS: TeamMemberProfile[] = [
    {
        slug: "zabih-bakhtiari",
        linkPost: "/team/zabih-bakhtiari",
        img: "/assets/imgs/pages/aboutpage/img-17.webp",
        name: "Zabih Bakhtiari",
        position: "Co-Founder",
        email: "zabih@ravan.studio",
        linkedin: "https://www.linkedin.com/in/zabih-bakhtiari/",
        portfolio: "/zabih-bakhtiari",
        classList: "col-lg-3 col-md-6 pt-md-5",
        bio: "Zabih leads full-stack web development, WordPress builds, front-end systems, and technical execution for Ravan Studio.",
        knowsAbout: ["Full-Stack Web Development", "Front-End Development", "WordPress Development", "Technical SEO"],
    },
    {
        slug: "setara-bakhtiari",
        linkPost: "/team/setara-bakhtiari",
        img: "/assets/imgs/pages/aboutpage/img-18.webp",
        name: "Setara Bakhtiari",
        position: "Co-Founder",
        email: "setara@ravan.studio",
        linkedin: "https://www.linkedin.com/in/setara-bakhtiari-bba459336/",
        portfolio: "/setara-bakhtiari",
        classList: "col-lg-3 col-md-6",
        bio: "Setara shapes the studio's visual direction, brand systems, and creative quality across client work.",
        knowsAbout: ["Creative Direction", "Brand Identity", "UI/UX Design", "Visual Systems"],
    },
    {
        slug: "freshta-nazari",
        linkPost: "/team/freshta-nazari",
        img: "/assets/imgs/pages/aboutpage/img-19.webp",
        name: "Freshta Nazari",
        position: "Co-Founder",
        email: "freshta@ravan.studio",
        linkedin: "https://www.linkedin.com/in/freshta-nazari-7575a135b/",
        portfolio: "/freshta-nazari",
        classList: "col-lg-3 col-md-6 pt-md-5",
        bio: "Freshta leads content strategy, editorial structure, and SEO-focused messaging for client projects.",
        knowsAbout: ["Content Strategy", "Semantic SEO", "Content Architecture", "Editorial Planning"],
    },
    {
        slug: "tamana-samim",
        linkPost: "/team/tamana-samim",
        img: "/assets/imgs/pages/aboutpage/img-20.webp",
        name: "Tamana Samim",
        position: "Co-Founder",
        email: "tamana@ravan.studio",
        linkedin: "https://www.linkedin.com/in/tamana-samim-7772372b1/",
        portfolio: "/tamana-samim",
        portfolioInSitemap: false, // her site.json sets robots: index=false
        classList: "col-lg-3 col-md-6",
        bio: "Tamana leads performance marketing, funnel strategy, paid campaigns, and growth measurement.",
        knowsAbout: ["Performance Marketing", "Paid Search", "Paid Social", "CRO", "Funnel Strategy"],
    },
];

export function getTeamMemberBySlug(slug: string) {
    return TEAM_MEMBERS.find((member) => member.slug === slug);
}
