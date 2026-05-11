"use client";

import Image from "next/image";
import Link from "next/link";
import PortfolioCard3 from "@/components/cards/PortfolioCard3";
import OdometerCounter from "@/components/elements/OdometerCounter";
import PortfolioFilterSort from "@/components/sections/portfolio-1/PortfolioFilterSort";
import type { PortfolioFilterSlug } from "@/lib/portfolioFilters";
import { usePublicProjects } from "@/hooks/usePublicProjects";
import { inferPortfolioFilter, type PublicPortfolioListItem } from "@/lib/projectsApi";

type PortfolioItem = {
    classList: string;
    category: PortfolioFilterSlug;
    link: string;
    img: string;
    title: string;
    metricPrefix: string;
    metricValue: string;
    metricLabel: string;
    tags: string[];
};

const AVATARS = [
    "/assets/imgs/template/avatar/avatar-10.webp",
    "/assets/imgs/template/avatar/avatar-11.webp",
    "/assets/imgs/template/avatar/avatar-12.webp",
    "/assets/imgs/template/avatar/avatar-13.webp",
];

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

function detailLink(slug: string) {
    return `/portfolio-details-1/${encodeURIComponent(slug)}`;
}

function mapOthers(others: PublicPortfolioListItem[]): PortfolioItem[] {
    return others.map((p) => ({
        classList: "col-lg-6",
        category: inferPortfolioFilter(p.category),
        link: detailLink(p.slug),
        img: p.img,
        title: p.title,
        metricPrefix: "+",
        metricValue: String(Math.min(72, 12 + (p.tags.length || 1) * 7)),
        metricLabel: "Focus areas",
        tags: p.tags.length ? p.tags.slice(0, 4) : [p.category.toUpperCase()],
    }));
}

export default function Section1() {
    const { projects, loading, error } = usePublicProjects();
    const featured = projects.find((p) => p.featured) || projects[0];
    const others = featured ? projects.filter((p) => p.slug !== featured.slug) : [];
    const gridItems = mapOthers(others);

    return (
        <section className="sec-1-portfolio-3 overflow-hidden pt-150 pb-110 border-bottom-100">
            <div className="container pb-60">
                <div className="row g-4 align-items-end">
                    <div className="col-xxl-8 col-lg-7">
                        <h1 className="fz-ds-1 fw-500">What We&apos;ve Built</h1>
                        <p className="fz-font-lg neutral-900 mb-0">
                            A thoughtful selection of work shaped by simplicity and meaningful outcomes.
                        </p>
                    </div>
                    <div className="col-xxl-3 col-lg-5 ms-lg-auto">
                        <div className="sec-2-home-5__avatars-row d-flex justify-content-lg-end gap-2">
                            {AVATARS.map((src, i) => (
                                <div key={i} className="sec-2-home-5__avatar-sm at-offcanvas-gallery-img">
                                    <Image className="img-cover" src={src} alt="" width={48} height={48} />
                                </div>
                            ))}
                        </div>
                        <h6 className="fw-500 fz-font-lg text-lg-end mt-3 mb-0">Portfolio synced from CMS</h6>
                    </div>
                    <div className="col-12">
                        <div className="border-bottom-100 pb-30" />
                    </div>
                </div>
            </div>
            <div className="container">
                {loading ? (
                    <p className="text-center py-80 fz-font-lg neutral-900 mb-0">Loading projects...</p>
                ) : null}
                {!loading && (error || !featured) ? (
                    <p className="text-center py-80 fz-font-lg neutral-900 mb-0">
                        {error || "Publish at least one Live project in the admin to populate this grid."}
                    </p>
                ) : null}
                {!loading && featured ? (
                <PortfolioFilterSort items={gridItems}>
                    {(visibleItems, { hasMore, onLoadMore }) => (
                        <div className="row align-items-center g-4">
                            <div className="col-12">
                                <div className="card_case__studies-list card_case__studies">
                                    <div className="card_case__studies-card">
                                        <div className="card_case__studies-left">
                                            <span className="card_case__studies-featured-tag">Featured case</span>
                                            <h4 className="card_case__studies-title">
                                                <Link href={detailLink(featured.slug)}>
                                                    {featured.title}
                                                </Link>
                                            </h4>
                                            <p className="card_case__studies-desc">
                                                {featured.description || featured.category}
                                            </p>
                                            <div className="card_case__studies-metrics">
                                                <div className="card_case__studies-metric">
                                                    <h4 className="card_case__studies-metric-value mb-0">
                                                        <OdometerCounter count={Math.min(90, featured.tags.length * 12 || 42)} prefix="+" suffix="%" />
                                                    </h4>
                                                    <span className="card_case__studies-metric-label">
                                                        Delivery clarity
                                                    </span>
                                                </div>
                                                <div className="card_case__studies-metric-divider" />
                                                <div className="card_case__studies-metric">
                                                    <h4 className="card_case__studies-metric-value mb-0">
                                                        <OdometerCounter count={Math.min(40, featured.title.length + 12)} prefix="-" suffix="%" />
                                                    </h4>
                                                    <span className="card_case__studies-metric-label">
                                                        Iteration friction
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-end justify-content-between mt-auto">
                                                <div className="card_case__studies-tags">
                                                    {(featured.tags.length ? featured.tags : [featured.category]).map((tag) => (
                                                        <Link key={tag} href="#" className="card_case__studies-tag">
                                                            {tag}
                                                        </Link>
                                                    ))}
                                                </div>
                                                <Link href={detailLink(featured.slug)} className="card_case__studies-link text-white">
                                                    <span className="text-white text-nowrap">View case</span>
                                                    {PLUS_ICON}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="card_case__studies-right">
                                            <div className="card_case__studies-thumb anim-zoomin">
                                                <Link href={detailLink(featured.slug)}>
                                                    <Image src={featured.img} alt={featured.title} width={800} height={500} className="img-cover" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {visibleItems.map((item, idx) => (
                                <PortfolioCard3
                                    key={`${item.title}-${idx}`}
                                    classList={item.classList}
                                    category={item.category}
                                    link={item.link}
                                    img={item.img}
                                    title={item.title}
                                    metricPrefix={item.metricPrefix}
                                    metricValue={item.metricValue}
                                    metricLabel={item.metricLabel}
                                    tags={item.tags}
                                />
                            ))}
                            {hasMore && (
                                <div className="col-12 text-center pt-40">
                                    <button type="button" className="at-btn" onClick={onLoadMore}>
                                        <span>
                                            <span className="text-1">LOAD MORE PROJECTS</span>
                                            <span className="text-2">LOAD MORE PROJECTS</span>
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
                </PortfolioFilterSort>
                ) : null}
            </div>
        </section>
    );
}
