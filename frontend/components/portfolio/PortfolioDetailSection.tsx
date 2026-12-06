"use client";

import Link from "next/link";
import type { PublicPortfolioProjectDetail } from "@/lib/projectsApi";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

function HtmlSection({ html, className = "fz-font-xl neutral-900 mt-40 portfolio-cms-html" }: { html?: string; className?: string }) {
    if (!html?.trim()) return null;
    return (
        <div className={`${className}`.trim()} dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    );
}

const FALLBACK_PROJECT_IMG =
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80";

export default function PortfolioDetailSection({ project }: { project: PublicPortfolioProjectDetail }) {
    const demo = project.projectUrl?.trim();
    const demoHref = demo && /^https?:\/\//i.test(demo) ? demo : null;
    const metaItems = [
        { label: "Client", value: project.clientName },
        { label: "Year", value: project.projectYear },
        { label: "Technology", value: project.technology },
        { label: "Duration", value: project.duration },
    ].filter((item) => item.value?.trim());

    // Isolate target images from CMS schema slots
    const heroImage = project.imageUrl?.trim() || FALLBACK_PROJECT_IMG;
    const midImage1 = project.image2?.trim();
    const midImage2 = project.image3?.trim();

    return (
        <section className="sec-1-portfolio-details-1 pt-150 pb-100">
            <div className="container">
                {/* Header Section */}
                <div className="row g-3 align-items-end">
                    <div className="col-md-9">
                        <h1 className="fz-ds-1 lh-1 fw-500 d-flex mb-0">{project.title}</h1>
                        <h5 className="fw-600 mb-0">{project.category}</h5>
                    </div>
                    <div className="col-md-3 ms-auto text-md-end">
                        {demoHref ? (
                            <Link href={demoHref} target="_blank" rel="noopener noreferrer" className="border-bottom-900 d-inline-block">
                                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                    <span className="text-uppercase">
                                        <span className="text-1">live project</span>
                                        <span className="text-2">live project</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </span>
                            </Link>
                        ) : (
                            <span className="fz-font-sm neutral-700 d-inline-block mb-10">Live link coming soon</span>
                        )}
                    </div>
                    <div className="col-12">
                        <div className="border-bottom-100 pb-30" />
                    </div>
                </div>

                {metaItems.length > 0 && (
                    <div className="portfolio-detail-meta row g-3 mt-30">
                        {metaItems.map((item) => (
                            <div className="col-6 col-lg-3" key={item.label}>
                                <div className="portfolio-detail-meta__item">
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Introduction Section */}
                <div className="row mt-50 justify-content-center">
                    <div className="col-lg-10">
                        <HtmlSection html={project.introduction} className="fz-font-2xl fw-400 neutral-900 portfolio-cms-html" />
                    </div>
                </div>

                {/* 1. HERO IMAGE - Placed under Introduction (15:8 Landscape Aspect Ratio) */}
                <div className="row py-5">
                    <div className="col-12 text-center">
                        <div className="portfolio-detail-image-frame">
                            <img
                                src={heroImage}
                                className="portfolio-detail-image rounded-4"
                                alt={`${project.title} - Main Preview`}
                            />
                        </div>
                    </div>
                </div>

                {/* Challenge & Approach Section */}
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <HtmlSection html={project.challengeApproach} />
                    </div>
                </div>

                {/* The Solution Section */}
                <div className="row mt-60 justify-content-center">
                    <div className="col-lg-10">
                        <HtmlSection html={project.solution} />
                    </div>
                </div>

                {/* 2 & 3. MIDDLE IMAGES - Kept at col-md-4 and now centered horizontally within the container view */}
                {(midImage1 || midImage2) && (
                    <div className="row mt-60 mb-60 g-4 justify-content-center">
                        {midImage1 && (
                            <div className="col-md-4">
                                <div className="portfolio-detail-image-frame portfolio-detail-image-frame--small">
                                    <img
                                        src={midImage1}
                                        className="portfolio-detail-image rounded-3"
                                        alt={`${project.title} - Grid View 1`}
                                    />
                                </div>
                            </div>
                        )}
                        {midImage2 && (
                            <div className={midImage1 ? "col-md-4" : "col-md-12"}>
                                <div className="portfolio-detail-image-frame portfolio-detail-image-frame--small">
                                    <img
                                        src={midImage2}
                                        className="portfolio-detail-image rounded-3"
                                        alt={`${project.title} - Grid View 2`}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Outcome Section */}
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <HtmlSection html={project.outcome} className="fz-font-xl fw-500 neutral-900 mt-40 portfolio-cms-html" />
                    </div>
                </div>
            </div>
            <style jsx>{`
                :global(.portfolio-detail-meta__item) {
                    height: 100%;
                    border: 1px solid rgba(var(--at-common-black-rgb), 0.08);
                    border-radius: 8px;
                    background: var(--at-neutral-0);
                    padding: 16px 18px;
                }

                :global(.portfolio-detail-meta__item span) {
                    display: block;
                    margin-bottom: 6px;
                    color: var(--at-neutral-700);
                    font-size: 0.72rem;
                    font-weight: 700;
                    letter-spacing: 0;
                    text-transform: uppercase;
                }

                :global(.portfolio-detail-meta__item strong) {
                    display: block;
                    color: var(--at-neutral-950);
                    font-size: clamp(0.95rem, 1vw, 1.08rem);
                    line-height: 1.25;
                    word-break: break-word;
                }

                :global([data-bs-theme="dark"] .portfolio-detail-meta__item) {
                    border-color: rgba(255, 255, 255, 0.1);
                    background: var(--at-neutral-100);
                }

                :global(.portfolio-detail-image-frame) {
                    width: 100%;
                    overflow: hidden;
                    background: var(--at-neutral-100);
                }

                :global(.portfolio-detail-image) {
                    display: block;
                    width: 100%;
                    height: auto;
                    max-width: 100%;
                    object-fit: contain;
                }

                :global(.portfolio-detail-image-frame--small) {
                    background: transparent;
                }
            `}</style>
        </section>
    );
}
