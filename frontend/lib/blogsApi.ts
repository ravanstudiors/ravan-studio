import { getBackendBaseUrl } from "@/lib/backendApi";

export type BlogListItem = {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    author: string;
    date: string;
    updatedAt?: string;
    img: string;
    avatar: string;
    linkPost: string;
    linkAuthor: string;
    image2?: string | null;
    image3?: string | null;
    image4?: string | null;
};

export type BlogDetailItem = BlogListItem & {
    content: string;
    authorAvatarUrl: string | null;
};

export type BlogsApiResponse = {
    success: boolean;
    blogs: BlogListItem[];
    pagination: {
        currentPage: number;
        totalPages: number;
        pageSize: number;
    };
};

/**
 * TEMP DEV FALLBACK — set to false (or remove usages) once the blog API is connected.
 * Used by /blog featured section and /blog-details Latest News when the API is down.
 */
export const USE_BLOG_FALLBACKS = true;

/** Sample posts for home/blog preview when the live API is unavailable. */
export const FALLBACK_BLOGS: BlogListItem[] = [
    {
        id: "fallback-technical-seo",
        title: "Technical SEO Checks Every New Website Should Pass",
        slug: "technical-seo-checks-new-website",
        excerpt:
            "A launch checklist for crawlability, metadata, schema, internal links, and Core Web Vitals.",
        category: "SEO",
        author: "Ravan Studio",
        date: "May 2026",
        img: "/assets/imgs/pages/homepage/img-79.webp",
        avatar: "/assets/imgs/template/avatar/avatar-1.webp",
        linkPost: "/blog/technical-seo-checks-new-website",
        linkAuthor: "/team",
    },
    {
        id: "fallback-wordpress",
        title: "How to Plan a WordPress Site That Can Rank and Convert",
        slug: "plan-wordpress-site-rank-convert",
        excerpt:
            "Why content structure, page templates, speed, and conversion paths need to be planned together.",
        category: "WordPress",
        author: "Ravan Studio",
        date: "May 2026",
        img: "/assets/imgs/pages/homepage/img-76.webp",
        avatar: "/assets/imgs/template/avatar/avatar-2.webp",
        linkPost: "/blog/plan-wordpress-site-rank-convert",
        linkAuthor: "/team",
    },
    {
        id: "fallback-ecommerce",
        title: "WooCommerce Growth Starts Before the Product Page",
        slug: "woocommerce-growth-before-product-page",
        excerpt:
            "The foundation of a stronger store: navigation, product data, category SEO, and performance.",
        category: "E-Commerce",
        author: "Ravan Studio",
        date: "May 2026",
        img: "/assets/imgs/pages/homepage/img-77.webp",
        avatar: "/assets/imgs/template/avatar/avatar-3.webp",
        linkPost: "/blog/woocommerce-growth-before-product-page",
        linkAuthor: "/team",
    },
    {
        id: "fallback-brand-design",
        title: "Brand Identity That Carries Through Web and Marketing",
        slug: "brand-identity-web-marketing",
        excerpt:
            "How a coherent visual system across site, social, and campaigns makes every touchpoint feel intentional.",
        category: "Design",
        author: "Ravan Studio",
        date: "April 2026",
        img: "/assets/imgs/pages/homepage/img-78-2.webp",
        avatar: "/assets/imgs/template/avatar/avatar-1.webp",
        linkPost: "/blog/brand-identity-web-marketing",
        linkAuthor: "/team",
    },
    {
        id: "fallback-nextjs",
        title: "Why We Build Marketing Sites with Next.js",
        slug: "why-build-marketing-sites-nextjs",
        excerpt:
            "Server rendering, image optimization, and a component model that scales from landing pages to full products.",
        category: "Technology",
        author: "Ravan Studio",
        date: "April 2026",
        img: "/assets/imgs/pages/homepage/img-79.webp",
        avatar: "/assets/imgs/template/avatar/avatar-2.webp",
        linkPost: "/blog/why-build-marketing-sites-nextjs",
        linkAuthor: "/team",
    },
    {
        id: "fallback-content-strategy",
        title: "Content Strategy That Supports SEO and Sales",
        slug: "content-strategy-seo-sales",
        excerpt:
            "Mapping topics to buyer intent so every article earns traffic and moves prospects closer to a decision.",
        category: "Marketing",
        author: "Ravan Studio",
        date: "March 2026",
        img: "/assets/imgs/pages/homepage/img-76.webp",
        avatar: "/assets/imgs/template/avatar/avatar-3.webp",
        linkPost: "/blog/content-strategy-seo-sales",
        linkAuthor: "/team",
    },
    {
        id: "fallback-discovery",
        title: "What a Good Discovery Call Actually Covers",
        slug: "good-discovery-call-covers",
        excerpt:
            "Goals, constraints, audience, timeline, and success metrics — the questions that prevent scope creep later.",
        category: "Business",
        author: "Ravan Studio",
        date: "March 2026",
        img: "/assets/imgs/pages/homepage/img-77.webp",
        avatar: "/assets/imgs/template/avatar/avatar-1.webp",
        linkPost: "/blog/good-discovery-call-covers",
        linkAuthor: "/team",
    },
    {
        id: "fallback-design-systems",
        title: "Design Systems for Teams That Ship Fast",
        slug: "design-systems-teams-ship-fast",
        excerpt:
            "Tokens, reusable components, and documentation that keep new pages consistent without slowing delivery.",
        category: "Development",
        author: "Ravan Studio",
        date: "February 2026",
        img: "/assets/imgs/pages/homepage/img-78-2.webp",
        avatar: "/assets/imgs/template/avatar/avatar-2.webp",
        linkPost: "/blog/design-systems-teams-ship-fast",
        linkAuthor: "/team",
    },
    {
        id: "fallback-local-seo",
        title: "Local SEO Basics for Service Businesses",
        slug: "local-seo-basics-service-businesses",
        excerpt:
            "Google Business Profile, location pages, reviews, and citations that help you show up in your market.",
        category: "SEO",
        author: "Ravan Studio",
        date: "February 2026",
        img: "/assets/imgs/pages/homepage/img-79.webp",
        avatar: "/assets/imgs/template/avatar/avatar-3.webp",
        linkPost: "/blog/local-seo-basics-service-businesses",
        linkAuthor: "/team",
    },
    {
        id: "fallback-ux-audit",
        title: "Five UX Signals That Hurt Conversion on B2B Sites",
        slug: "ux-signals-hurt-conversion-b2b",
        excerpt:
            "Unclear CTAs, weak hierarchy, slow loads, and trust gaps — and how to fix them without a full redesign.",
        category: "Design",
        author: "Ravan Studio",
        date: "January 2026",
        img: "/assets/imgs/pages/homepage/img-76.webp",
        avatar: "/assets/imgs/template/avatar/avatar-1.webp",
        linkPost: "/blog/ux-signals-hurt-conversion-b2b",
        linkAuthor: "/team",
    },
    {
        id: "fallback-analytics",
        title: "Setting Up Analytics You Will Actually Use",
        slug: "setting-up-analytics-you-will-use",
        excerpt:
            "Events, goals, and dashboards tied to real business questions — not vanity metrics.",
        category: "Marketing",
        author: "Ravan Studio",
        date: "January 2026",
        img: "/assets/imgs/pages/homepage/img-77.webp",
        avatar: "/assets/imgs/template/avatar/avatar-2.webp",
        linkPost: "/blog/setting-up-analytics-you-will-use",
        linkAuthor: "/team",
    },
    {
        id: "fallback-maintenance",
        title: "Website Maintenance: What to Plan For After Launch",
        slug: "website-maintenance-after-launch",
        excerpt:
            "Updates, backups, monitoring, and content refreshes so your site stays secure and performant.",
        category: "Business",
        author: "Ravan Studio",
        date: "December 2025",
        img: "/assets/imgs/pages/homepage/img-78-2.webp",
        avatar: "/assets/imgs/template/avatar/avatar-3.webp",
        linkPost: "/blog/website-maintenance-after-launch",
        linkAuthor: "/team",
    },
];

export function getFallbackCategories(): string[] {
    return [...new Set(FALLBACK_BLOGS.map((blog) => blog.category))].sort();
}

export function getPaginatedFallbackBlogs(
    page: number = 1,
    pageSize: number = 9,
    category?: string
): { blogs: BlogListItem[]; totalPages: number } {
    const filtered = category
        ? FALLBACK_BLOGS.filter(
              (blog) => blog.category.toLowerCase() === category.toLowerCase()
          )
        : FALLBACK_BLOGS;

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
        blogs: filtered.slice(start, start + pageSize),
        totalPages,
    };
}

function buildBlogsListUrl(page: number, pageSize: number, category?: string): string {
    const params = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
    });

    if (category && category !== "all") {
        params.append("category", category);
    }

    const qs = params.toString();

    if (typeof window !== "undefined") {
        return `/api/blogs?${qs}`;
    }

    return `${getBackendBaseUrl()}/api/blogs?${qs}`;
}

export async function fetchBlogs(
    page: number = 1,
    pageSize: number = 3,
    category?: string
): Promise<BlogListItem[]> {
    try {
        const url = buildBlogsListUrl(page, pageSize, category);
        const res = await fetch(
            url,
            typeof window !== "undefined"
                ? { credentials: "same-origin" }
                : { next: { revalidate: 30 } }
        );

        if (!res.ok) {
            return [];
        }

        const data: BlogsApiResponse = await res.json();
        if (!data.success || !Array.isArray(data.blogs)) {
            return [];
        }

        return data.blogs;
    } catch {
        return [];
    }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogDetailItem | null> {
    try {
        const base = getBackendBaseUrl();
        const enc = encodeURIComponent(slug);
        const res = await fetch(`${base}/api/blogs/${enc}`, {
            next: { revalidate: 30 }
        });

        if (!res.ok) {
            console.error(`Blog detail API returned ${res.status}`);
            return null;
        }

        const data = await res.json();
        if (!data.success || !data.blog) {
            console.error('Invalid blog detail API response');
            return null;
        }

        return data.blog as BlogDetailItem;
    } catch (error) {
        console.error('Failed to fetch blog detail:', error);
        return null;
    }
}
