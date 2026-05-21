"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import ArticleCard1 from "@/components/cards/ArticleCard1";
import Sidebar from "@/components/elements/sidebar";
import { getBackendBaseUrl } from "@/lib/backendApi";

// archive-2 section 1 – The Journal with filter, blog grid (ArticleCard1), load more, sidebar
// GSAP ScrollTrigger: sticky pin for .sidebar_right when viewport >= 992px

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const INITIAL_VISIBLE = 6;
const LOAD_MORE_STEP = 6;

type CategoryFilter = "" | "design" | "photography" | "marketing";

interface BlogPost {
    category: CategoryFilter;
    classList: string;
    linkPost: string;
    linkAuthor: string;
    img: string;
    title: string;
    author: string;
    date: string;
}

type MatchMediaContext = { revert: () => void };

export default function Section1() {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState<CategoryFilter>("");
    const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
    const sectionRef = useRef<HTMLElement | null>(null);
    const matchMediaRef = useRef<MatchMediaContext | null>(null);

    // Fetch blogs from backend
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch(`${getBackendBaseUrl()}/api/blogs?pageSize=100&page=1`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.success && data.blogs && Array.isArray(data.blogs)) {
                        const mappedBlogs: BlogPost[] = data.blogs.map((blog: any) => ({
                            category: (blog.category?.toLowerCase() || "design") as CategoryFilter,
                            classList: "col-lg-6 col-md-6 col-12",
                            linkPost: `/blog-details/${blog.slug}`,
                            linkAuthor: "/team-details",
                            img: blog.coverImageUrl || "/assets/imgs/pages/img-23.webp",
                            title: blog.title,
                            author: blog.authorName,
                            date: blog.publishedAt 
                                ? new Date(blog.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                                : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                        }));
                        setBlogs(mappedBlogs);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch blogs:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    useEffect(() => {
        let mounted = true;
        let rafId: number | null = null;

        const init = async () => {
            const gsap = (await import("gsap")).default;
            const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
            gsap.registerPlugin(ScrollTrigger);
            if (!mounted) return;

            const archiveSection = sectionRef.current;
            if (!archiveSection) return;

            const archiveSidebar = archiveSection.querySelector<HTMLElement>(".sidebar_right");
            const archiveContentCol = archiveSection.querySelector<HTMLElement>(".row.pt-80 .col-lg-8");
            if (!archiveSidebar || !archiveContentCol) return;

            const mm = gsap.matchMedia();
            matchMediaRef.current = mm;

            mm.add("(min-width: 992px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: archiveContentCol,
                        start: "top 50px",
                        end: "bottom bottom",
                        scrub: 1,
                        pin: archiveSidebar,
                        pinSpacing: false,
                        invalidateOnRefresh: true,
                    },
                });
                return () => tl.kill();
            });
        };

        rafId = requestAnimationFrame(() => {
            rafId = null;
            init();
        });

        return () => {
            mounted = false;
            if (rafId !== null) cancelAnimationFrame(rafId);
            matchMediaRef.current?.revert();
            matchMediaRef.current = null;
        };
    }, []);

    // Refresh ScrollTrigger when content height changes (load more / filter)
    useEffect(() => {
        import("gsap/ScrollTrigger").then((mod) => {
            if (typeof mod.default?.refresh === "function") mod.default.refresh();
        });
    }, [visibleCount, activeFilter]);

    const filteredPosts = useMemo(() => {
        if (!activeFilter) return blogs;
        return blogs.filter((post) => post.category === activeFilter);
    }, [blogs, activeFilter]);

    const displayedPosts = useMemo(
        () => filteredPosts.slice(0, visibleCount),
        [filteredPosts, visibleCount]
    );
    const hasMore = visibleCount < filteredPosts.length;

    const handleFilter = (filter: CategoryFilter) => {
        setActiveFilter(filter);
        setVisibleCount(INITIAL_VISIBLE);
    };

    const handleLoadMore = () => {
        setVisibleCount((prev) => Math.min(prev + LOAD_MORE_STEP, filteredPosts.length));
    };

    return (
        <section ref={sectionRef} className="sec-1-archive-2 pt-150 pb-100">
            <div className="container">
                <div className="row g-3 align-items-center">
                    <div className="col-12">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">The Journal</span>
                                <span className="text-2">The Journal</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                    </div>
                    <div className="col-xxl-8 col-xl-7 col-12">
                        <h1 className="fz-ds-1 lh-1 fw-500 mb-lg-0 mb-4">Blog & Resources</h1>
                    </div>
                    <div className="col-xxl-4 col-xl-5 col-12 ms-auto text-lg-end">
                        {!loading && blogs.length > 0 && (
                            <div className="filter-portfolio d-flex flex-wrap align-items-center justify-content-lg-end gap-2">
                                <button
                                    type="button"
                                    className={`at-btn filter-btn btn-sm${activeFilter === "design" ? " active" : ""}`}
                                    data-filter="design"
                                    onClick={() => handleFilter(activeFilter === "design" ? "" : "design")}
                                >
                                    UI / UX Design
                                </button>
                                <button
                                    type="button"
                                    className={`at-btn filter-btn btn-sm${activeFilter === "photography" ? " active" : ""}`}
                                    data-filter="photography"
                                    onClick={() =>
                                        handleFilter(activeFilter === "photography" ? "" : "photography")
                                    }
                                >
                                    Photography
                                </button>
                                <button
                                    type="button"
                                    className={`at-btn filter-btn btn-sm${activeFilter === "marketing" ? " active" : ""}`}
                                    data-filter="marketing"
                                    onClick={() =>
                                        handleFilter(activeFilter === "marketing" ? "" : "marketing")
                                    }
                                >
                                    Digital Marketing
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <div className="row pt-80">
                    <div className="col-lg-8 pb-lg-0 pb-80">
                        {loading ? (
                            <div className="row">
                                <div className="col-12 text-center py-80">
                                    <p className="neutral-500">Loading articles...</p>
                                </div>
                            </div>
                        ) : blogs.length === 0 ? (
                            <div className="row">
                                <div className="col-12 text-center py-80">
                                    <p className="neutral-500">No articles found. Check back soon!</p>
                                </div>
                            </div>
                        ) : (
                            <div className="row">
                                {displayedPosts.map((post, i) => (
                                    <ArticleCard1
                                        key={`${post.category}-${post.img}-${i}`}
                                        classList={post.classList}
                                        category={post.category}
                                        linkPost={post.linkPost}
                                        linkAuthor={post.linkAuthor}
                                        img={post.img}
                                        title={post.title}
                                        author={post.author}
                                        date={post.date}
                                    />
                                ))}
                                {hasMore && (
                                    <div className="col-12 mt-40">
                                        <button
                                            type="button"
                                            className="at-btn"
                                            onClick={handleLoadMore}
                                        >
                                            <span>
                                                <span className="text-1">LOAD MORE POSTS</span>
                                                <span className="text-2">LOAD MORE POSTS</span>
                                            </span>
                                            <i>
                                                {ARROW_SVG}
                                                {ARROW_SVG}
                                            </i>
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    <div className="col-lg-4 ps-lg-5">
                        <Sidebar />
                    </div>
                </div>
            </div>
        </section>
    );
}
