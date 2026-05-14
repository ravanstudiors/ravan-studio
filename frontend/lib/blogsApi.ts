import { getBackendBaseUrl } from "@/lib/backendApi";

export type BlogListItem = {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    author: string;
    date: string;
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

export async function fetchBlogs(
    page: number = 1,
    pageSize: number = 3,
    category?: string
): Promise<BlogListItem[]> {
    try {
        const base = getBackendBaseUrl();
        const params = new URLSearchParams({
            page: String(page),
            pageSize: String(pageSize),
        });

        if (category && category !== 'all') {
            params.append('category', category);
        }

        const res = await fetch(`${base}/api/blogs?${params.toString()}`, {
            next: { revalidate: 30 }
        });

        if (!res.ok) {
            console.error(`Blog API returned ${res.status}`);
            return [];
        }

        const data: BlogsApiResponse = await res.json();
        if (!data.success || !Array.isArray(data.blogs)) {
            console.error('Invalid blog API response structure');
            return [];
        }

        return data.blogs;
    } catch (error) {
        console.error('Failed to fetch blogs:', error);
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
