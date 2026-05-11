import { getBackendBaseUrl } from "@/lib/backendApi";

export type PublishedResourceSummary = {
    slug: string;
    title: string;
    excerpt: string | null;
    category: string | null;
    assetType: string | null;
    readTimeMinutes: number | null;
    featured: boolean;
    tags: string[];
    coverImageUrl: string;
    externalUrl: string | null;
    downloadUrl: string | null;
    publishedAt: string | null;
    seoTitle: string | null;
    seoDescription: string | null;
};

export type PublishedResourceDetail = PublishedResourceSummary & {
    content: string | null;
    authorName: string | null;
    authorRole: string | null;
    authorAvatarUrl: string | null;
    difficulty: string | null;
    audience: string | null;
    keyTakeaways: string | null;
    prerequisites: string | null;
    versionLabel: string | null;
};

export async function fetchPublishedResources(): Promise<PublishedResourceSummary[]> {
    const base = getBackendBaseUrl();
    const res = await fetch(`${base}/api/resources`, { next: { revalidate: 30 } });
    if (!res.ok) return [];
    const data = (await res.json()) as { success?: boolean; resources?: PublishedResourceSummary[] };
    if (!data.success || !Array.isArray(data.resources)) return [];
    return data.resources;
}

export async function fetchPublishedResourceBySlug(slug: string): Promise<PublishedResourceDetail | null> {
    const base = getBackendBaseUrl();
    const enc = encodeURIComponent(slug);
    const res = await fetch(`${base}/api/resources/${enc}`, { next: { revalidate: 30 } });
    if (!res.ok) return null;
    const data = (await res.json()) as { success?: boolean; resource?: PublishedResourceDetail };
    if (!data.success || !data.resource) return null;
    return data.resource;
}
