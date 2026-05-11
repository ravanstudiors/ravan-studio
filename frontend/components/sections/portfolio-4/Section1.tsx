"use client";

import Image from "next/image";
import Link from "next/link";
import OdometerCounter from "@/components/elements/OdometerCounter";
import PortfolioFilterSort from "@/components/sections/portfolio-1/PortfolioFilterSort";
import type { PortfolioFilterSlug } from "@/lib/portfolioFilters";
import { usePublicProjects } from "@/hooks/usePublicProjects";
import { inferPortfolioFilter, type PublicPortfolioListItem } from "@/lib/projectsApi";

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

type CaseStudyCardItem = {
    category: PortfolioFilterSlug;
    href: string;
    img: string;
    alt: string;
    metricPrefix: string;
    metricValue: number;
    metricSuffix: string;
    metricLabel: string;
    tags: string[];
    title: string;
    linkText: string;
};

const METRIC_PRESETS: Omit<CaseStudyCardItem, "category" | "href" | "img" | "alt" | "tags" | "title">[] = [
    { metricPrefix: "-", metricValue: 35, metricSuffix: "%", metricLabel: "Iteration waste", linkText: "VIEW CASE STUDY" },
    { metricPrefix: "", metricValue: 10, metricSuffix: "×", metricLabel: "Delivery clarity", linkText: "VIEW CASE STUDY" },
    { metricPrefix: "+", metricValue: 45, metricSuffix: "%", metricLabel: "Ship velocity", linkText: "VIEW CASE STUDY" },
];

function mapProjectToCard(p: PublicPortfolioListItem, idx: number): CaseStudyCardItem {
    const preset = METRIC_PRESETS[idx % METRIC_PRESETS.length];
    const tags = (p.tags.length ? p.tags : [p.category]).slice(0, 4).map((t) => t.toUpperCase());
    const href = `/portfolio-details-1/${encodeURIComponent(p.slug)}`;
    return {
        category: inferPortfolioFilter(p.category),
        href,
        img: p.img,
        alt: p.title,
        ...preset,
        metricValue: Math.min(
            preset.metricPrefix === "+" ? 99 : 90,
            preset.metricValue + (p.slug.length % 12)
        ),
        tags,
        title: p.title,
    };
}

function CaseStudyCard({
    href,
    img,
    alt,
    metricPrefix,
    metricValue,
    metricSuffix,
    metricLabel,
    tags,
    title,
    linkText,
}: CaseStudyCardItem) {
    return (
        <div className="card_case__studies-list card_case__studies-list--row mt-30">
            <div className="card_case__studies-card card_case__studies-card--overlay bg-neutral-100">
                <div className="card_case__studies-visual anim-zoomin">
                    <Link href={href}>
                        <Image src={img} alt={alt} width={600} height={400} className="w-100 img-cover" />
                    </Link>
                    <div className="card_case__studies-metric-overlay">
                        <h4 className="card_case__studies-metric-value mb-0">
                            <OdometerCounter count={metricValue} prefix={metricPrefix} suffix={metricSuffix} />
                        </h4>
                        <span className="card_case__studies-metric-label">{metricLabel}</span>
                    </div>
                    <div className="card_case__studies-tags-overlay">
                        {tags.map((tag) => (
                            <Link key={tag} href="#" className="card_case__studies-tag">
                                {tag}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="card_case__studies-footer mt-10 bg-neutral-0">
                    <h5 className="card_case__studies-footer-title neutral-900">
                        <Link href={href}>{title}</Link>
                    </h5>
                    <Link href={href} className="card_case__studies-link neutral-900">
                        <span className="neutral-900"> {linkText}</span>
                        {PLUS_ICON}
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function Section1() {
    const { projects, loading, error } = usePublicProjects();
    const cards: CaseStudyCardItem[] = projects.map(mapProjectToCard);

    return (
        <section className="sec-1-portfolio-4 overflow-hidden pt-150 pb-110 border-bottom-100">
            <div className="container">
                {loading ? <p className="text-center py-80 fz-font-lg neutral-900 mb-0">Loading projects...</p> : null}
                {!loading && (error || !cards.length) ? (
                    <p className="text-center py-80 fz-font-lg neutral-900 mb-0">{error || "No published projects yet."}</p>
                ) : null}
                {!loading && cards.length ? (
                    <PortfolioFilterSort items={cards} showFilterSortBar={false}>
                        {(visibleItems, { hasMore, onLoadMore }) => (
                            <>
                                <div className="row gallery">
                                    <div className="col-12 items">
                                        <div className="sec-head">
                                            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                                                <span className="text-uppercase">
                                                    <span className="text-1">CASE STUDIES</span>
                                                    <span className="text-2">CASE STUDIES</span>
                                                </span>
                                                <i>
                                                    {ARROW_SVG}
                                                    {ARROW_SVG}
                                                </i>
                                            </span>
                                            <h1 className="fz-ds-1 fw-500 lh-1">
                                                Project
                                                <br />
                                                Showcase
                                            </h1>
                                        </div>
                                    </div>
                                    {visibleItems.map((card, idx) => (
                                        <div key={`${card.href}-${idx}`} className="col-lg-6 items">
                                            <CaseStudyCard {...card} />
                                        </div>
                                    ))}
                                </div>
                                {hasMore && (
                                    <div className="row mt-40">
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
                                    </div>
                                )}
                            </>
                        )}
                    </PortfolioFilterSort>
                ) : null}
            </div>
        </section>
    );
}
