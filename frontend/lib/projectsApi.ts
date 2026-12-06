import { getBackendBaseUrl } from "@/lib/backendApi";
import { inferPortfolioFilterSlug } from "@/lib/portfolioFilters";

export type { PortfolioFilterSlug } from "@/lib/portfolioFilters";

export type PublicPortfolioListItem = {
    slug: string;
    title: string;
    category: string;
    description: string;
    featured: boolean;
    tags: string[];
    img: string;
    updatedAt?: string;
};

/** Sample projects for home/portfolio preview when the live API is unavailable. */
export const FALLBACK_PORTFOLIO_PROJECTS: PublicPortfolioListItem[] = [
    {
        slug: "seo-ready-wordpress-build",
        title: "SEO-Ready WordPress Build",
        category: "Development",
        description:
            "A fast, mobile-first WordPress site planned around service pages, metadata, and conversion paths.",
        featured: true,
        tags: ["WordPress", "SEO", "Web Development"],
        img: "/assets/imgs/pages/homepage/img-74.webp",
    },
    {
        slug: "woocommerce-growth-store",
        title: "WooCommerce Growth Store",
        category: "Business",
        description:
            "A WooCommerce storefront structured for speed, product discovery, and measurable sales growth.",
        featured: true,
        tags: ["WooCommerce", "E-Commerce", "CRO"],
        img: "/assets/imgs/pages/servicespage/images/img-148.webp",
    },
    {
        slug: "brand-identity-system",
        title: "Brand Identity System",
        category: "Design",
        description:
            "A practical visual identity system covering logo, UI direction, web graphics, and campaign assets.",
        featured: false,
        tags: ["Brand Identity", "UI/UX", "Design"],
        img: "/assets/imgs/pages/servicespage/images/img-138.webp",
    },
    {
        slug: "holistic-seo-campaign",
        title: "Holistic SEO Campaign",
        category: "Marketing",
        description:
            "A semantic SEO program built on technical foundations, topical content hubs, and entity authority.",
        featured: true,
        tags: ["SEO", "Content Strategy", "Analytics"],
        img: "/assets/imgs/pages/servicespage/images/img-5.webp",
    },
    {
        slug: "saas-admin-dashboard",
        title: "SaaS Admin Dashboard",
        category: "Technology",
        description:
            "A full-stack admin dashboard with role-based access, reporting views, and a scalable API layer.",
        featured: false,
        tags: ["React", "Node.js", "Dashboard"],
        img: "/assets/imgs/pages/aboutpage/img-11.webp",
    },
    {
        slug: "custom-web-application",
        title: "Custom Web Application",
        category: "Development",
        description:
            "A bespoke web application with authentication, CRUD workflows, and a design system aligned to the brand.",
        featured: false,
        tags: ["Next.js", "TypeScript", "Product Design"],
        img: "/assets/imgs/pages/servicespage/images/img-142.webp",
    },
];

export type PublicPortfolioProjectDetail = PublicPortfolioListItem & {
    projectUrl: string;
    clientName: string;
    projectYear: string;
    technology: string;
    duration: string;
    introduction: string;
    challengeApproach: string;
    solution: string;
    outcome: string;
    imageUrl: string;
    image2: string | null;
    image3: string | null;
    image4: string | null;
    image5: string | null;
    image6: string | null;
};

/** Map CMS category → grid filter slug (Technology … Marketing). */
export const inferPortfolioFilter = inferPortfolioFilterSlug;

export type RelatedProjectCard = {
    slug: string;
    img: string;
    alt: string;
    tag: string;
    title: string;
    description: string;
    projectName: string;
    contentMt15: boolean;
};

export function listItemsToRelatedCards(items: PublicPortfolioListItem[]): RelatedProjectCard[] {
    return items.slice(0, 12).map((p, idx) => ({
        slug: p.slug,
        img: p.img,
        alt: p.title,
        tag: p.category,
        title: p.description || `${p.title} — case overview`,
        description: p.description || "Explore strategy, build, and outcomes for this project.",
        projectName: p.title,
        contentMt15: idx % 3 !== 2,
    }));
}

export async function fetchPortfolioProjects(): Promise<PublicPortfolioListItem[]> {
    const base = getBackendBaseUrl();
    const res = await fetch(`${base}/api/projects`, { next: { revalidate: 30 } });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data.success || !Array.isArray(data.projects)) return [];
    return data.projects as PublicPortfolioListItem[];
}

export async function fetchPortfolioProject(slug: string): Promise<PublicPortfolioProjectDetail | null> {
    const base = getBackendBaseUrl();
    const enc = encodeURIComponent(slug);
    const res = await fetch(`${base}/api/projects/${enc}`, { next: { revalidate: 30 } });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.success || !data.project) return null;
    return data.project as PublicPortfolioProjectDetail;
}
