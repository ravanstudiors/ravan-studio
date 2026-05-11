"use client";

import { useCallback, useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import SwiperDynamic from "@/components/shared/SwiperDynamic";
import type { PublicPortfolioProjectDetail } from "@/lib/projectsApi";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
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

const CHEVRON_LEFT = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M14 18L8 12L14 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CHEVRON_RIGHT = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M10 18L16 12L10 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const FALLBACK_PROJECT_IMG =
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80";

/** Unique ordered gallery URLs from all CMS image slots (cover + optional extras). */
function buildGallerySlides(project: PublicPortfolioProjectDetail): { src: string; alt: string }[] {
    const candidates = [
        project.imageUrl,
        project.image2,
        project.image3,
        project.image4,
        project.image5,
        project.image6,
    ].filter((u): u is string => typeof u === "string" && u.trim().length > 0);

    const seen = new Set<string>();
    const unique = candidates.filter((u) => {
        if (seen.has(u)) return false;
        seen.add(u);
        return true;
    });

    const slides = unique.length ? unique : [project.imageUrl?.trim() || FALLBACK_PROJECT_IMG];

    return slides.map((src, index) => ({ src, alt: `${project.title} — gallery ${index + 1}` }));
}

export default function PortfolioDetailSection({ project }: { project: PublicPortfolioProjectDetail }) {
    const portfolioGallerySwiperRef = useRef<any>(null);

    const slides = buildGallerySlides(project);
    const demo = project.projectUrl?.trim();
    const demoHref = demo && /^https?:\/\//i.test(demo) ? demo : null;
    /** Loop needs enough slides for slidesPerView × 2 at the lg breakpoint (slidesPerView = 2). */
    const galleryLoopEnabled = slides.length >= 4;

    const goPrev = useCallback((e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            portfolioGallerySwiperRef.current?.slidePrev();
        },
        [],
    );

    const goNext = useCallback((e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            portfolioGallerySwiperRef.current?.slideNext();
        },
        [],
    );

    const setGallerySwiper = useCallback((swiper: any) => {
        portfolioGallerySwiperRef.current = swiper;
    }, []);

    return (
        <section className="sec-1-portfolio-details-1 pt-150 pb-100">
            <div className="container">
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
            </div>

            {/* Same swiper pattern as components/sections/portfolio-details-2/Section1 (reference demo) + custom arrows */}
            <div className="position-relative portfolio-detail-gallery-wrap mb-60">
                <button
                    type="button"
                    className="portfolio-detail-gallery-arrow portfolio-detail-gallery-arrow--prev"
                    aria-label="Previous project image"
                    onClick={goPrev}
                >
                    {CHEVRON_LEFT}
                </button>
                <button
                    type="button"
                    className="portfolio-detail-gallery-arrow portfolio-detail-gallery-arrow--next"
                    aria-label="Next project image"
                    onClick={goNext}
                >
                    {CHEVRON_RIGHT}
                </button>
                <SwiperDynamic
                    key={`portfolio-gallery-swiper-${project.slug}`}
                    className="swiper about-me-slider-active portfolio-detail-gallery-swiper pt-100 pb-100 at-item-anime-area"
                    slidesPerView={1}
                    spaceBetween={24}
                    loop={galleryLoopEnabled}
                    speed={600}
                    grabCursor={true}
                    breakpoints={{
                        992: { slidesPerView: 2, spaceBetween: 30 },
                    }}
                    onSwiper={setGallerySwiper}
                >
                    {slides.map((slide, index) => (
                        <div key={`${slide.src}-${index}`} className="about-me-slider-thumb at-item-anime marque">
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                width={770}
                                height={560}
                                className="w-100 rounded-4"
                                priority={index === 0}
                            />
                        </div>
                    ))}
                </SwiperDynamic>
            </div>

            <style jsx global>{`
                .portfolio-detail-gallery-wrap {
                    width: 100%;
                }

                /* Overlay controls (demo page has swipe only; arrows sit above slides) */
                .portfolio-detail-gallery-arrow {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    z-index: 20;
                    width: 3rem;
                    height: 3rem;
                    border-radius: 50%;
                    border: 2px solid rgba(255, 255, 255, 0.9);
                    background: rgba(0, 0, 0, 0.45);
                    color: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0;
                    cursor: pointer;
                    transition:
                        background 0.2s ease,
                        color 0.2s ease,
                        transform 0.15s ease;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
                }

                .portfolio-detail-gallery-arrow:hover {
                    background: #ffffff;
                    color: #111111;
                }

                .portfolio-detail-gallery-arrow:active {
                    transform: translateY(-50%) scale(0.96);
                }

                .portfolio-detail-gallery-arrow--prev {
                    left: clamp(0.75rem, 4vw, 2.25rem);
                }

                .portfolio-detail-gallery-arrow--next {
                    right: clamp(0.75rem, 4vw, 2.25rem);
                }

                @media (max-width: 575.98px) {
                    .portfolio-detail-gallery-arrow {
                        width: 2.5rem;
                        height: 2.5rem;
                    }
                    .portfolio-detail-gallery-arrow--prev {
                        left: 0.5rem;
                    }
                    .portfolio-detail-gallery-arrow--next {
                        right: 0.5rem;
                    }
                }
            `}</style>

            <div className="container">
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
            </div>

            <div className="container">
                <div className="row">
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
            </div>

            <div className="container">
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