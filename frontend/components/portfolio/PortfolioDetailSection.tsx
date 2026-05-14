"use client";

import Image from "next/image";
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

                {/* Introduction Section */}
                <div className="row mt-50">
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">Introduction</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <HtmlSection html={project.introduction} className="fz-font-2xl fw-400 neutral-900 mt-40 portfolio-cms-html" />
                    </div>
                </div>

                {/* 1. HERO IMAGE - Placed under Introduction (15:8 Landscape Aspect Ratio) */}
                <div className="row py-5">
                    <div className="col-12 text-center">
                        <div style={{ position: 'relative', width: '100%', aspectRatio: '15 / 8', overflow: 'hidden' }}>
                            <Image
                                src={heroImage}
                                className="img-fluid rounded-4"
                                alt={`${project.title} - Main Preview`}
                                fill
                                sizes="100vw"
                                priority
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>

                {/* Challenge & Approach Section */}
                <div className="row">
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">Challenge & Approach</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <HtmlSection html={project.challengeApproach} />
                    </div>
                </div>

                {/* The Solution Section */}
                <div className="row mt-60">
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">The Solution</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <HtmlSection html={project.solution} />
                    </div>
                </div>

                {/* 2 & 3. MIDDLE IMAGES - Kept at col-md-4 and now centered horizontally within the container view */}
                {(midImage1 || midImage2) && (
                    <div className="row mt-60 mb-60 g-4 justify-content-center">
                        {midImage1 && (
                            <div className="col-md-4">
                                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 4', overflow: 'hidden' }}>
                                    <Image
                                        src={midImage1}
                                        className="img-fluid rounded-3"
                                        alt={`${project.title} - Grid View 1`}
                                        fill
                                        sizes="(max-width: 768px) 70vw, 45vw"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                        )}
                        {midImage2 && (
                            <div className={midImage1 ? "col-md-4" : "col-md-12"}>
                                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 4', overflow: 'hidden' }}>
                                    <Image
                                        src={midImage2}
                                        className="img-fluid rounded-3"
                                        alt={`${project.title} - Grid View 2`}
                                        fill
                                        sizes="(max-width: 768px) 70vw, 45vw"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Outcome Section */}
                <div className="row">
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">Outcome</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <HtmlSection html={project.outcome} className="fz-font-xl fw-500 neutral-900 mt-40 portfolio-cms-html" />
                    </div>
                </div>
            </div>
        </section>
    );
}