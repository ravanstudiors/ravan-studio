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
};

export type PublicPortfolioProjectDetail = PublicPortfolioListItem & {
    projectUrl: string;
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
