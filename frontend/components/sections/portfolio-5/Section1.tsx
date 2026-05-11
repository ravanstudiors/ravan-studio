"use client";

import Image from "next/image";
import Link from "next/link";
import { usePublicProjects } from "@/hooks/usePublicProjects";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none">
        <path d="M4.512 10.8V0H6.984V10.8H4.512ZM0 6.6V4.2H11.52V6.6H0Z" fill="currentColor" />
    </svg>
);

function PortfolioThumb({
    href,
    src,
    alt,
    tag,
    title,
    description,
    overlayClass,
    thumbBelowContent,
    width,
    height,
}: {
    href: string;
    src: string;
    alt: string;
    tag: string;
    title: string;
    description: string;
    overlayClass?: string;
    thumbBelowContent?: boolean;
    width: number;
    height: number;
}) {
    return (
        <Link
            href={href}
            className={`alt-portfolio-thumb p-relative fix d-block ${thumbBelowContent ? "" : "mb-15"}`.trim()}
        >
            <span className="w-100 d-block scale-img-from-to" data-value-1="1.5" data-value-2="1">
                <Image className="w-100 img-cover" src={src} alt={alt} width={width} height={height} />
            </span>
            <div className={`alt-portfolio-btn ${overlayClass ?? ""}`.trim()}>
                <div className="content">
                    <span className="bg-transparent text-uppercase border px-3 py-1 rounded-pill text-white fz-font-label">
                        {tag}
                    </span>
                    <h2 className="fw-400 fz-font-3xl text-white mb-0 mt-20">{title}</h2>
                    <p className="text-white fz-font-md mb-0 mt-10 text-truncate-2 des">{description}</p>
                </div>
            </div>
        </Link>
    );
}

function PortfolioItemContent({ href, title }: { href: string; title: string }) {
    return (
        <div className="alt-portfolio-content d-flex justify-content-between align-items-center">
            <h5 className="alt-portfolio-title mb-0">
                <Link href={href} className="common-underline">
                    {title}
                </Link>
            </h5>
            <span className="alt-portfolio-plus neutral-950">{PLUS_SVG}</span>
        </div>
    );
}

function detailHref(slug: string) {
    return `/portfolio-details-1/${encodeURIComponent(slug)}`;
}

export default function Section1() {
    const { projects, loading, error } = usePublicProjects();

    return (
        <section className="sec-1-portfolio-5 overflow-hidden pt-150">
            <div className="container pb-100">
                <div className="row">
                    <div className="col-12">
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
                            <h1 className="fz-ds-1 fw-500 lh-1 d-flex flex-wrap align-items-end">
                                Case Studies /
                                <span className="fz-font-lg fw-500 mb-3">
                                    A thoughtful selection of work shaped by <br className="d-md-block d-none" />{" "}
                                    simplicity and meaningful outcomes.
                                </span>
                            </h1>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-2200">
                <div className="alt-portfolio-area portfolio-area bg-neutral-50 rounded-5 mx-lg-3 mx-2 pt-120 pb-120">
                    <div className="container">
                        {loading ? (
                            <p className="text-center fz-font-lg neutral-900 mb-0">Loading projects...</p>
                        ) : null}
                        {!loading && (error || !projects.length) ? (
                            <p className="text-center fz-font-lg neutral-900 mb-0">{error || "No projects yet."}</p>
                        ) : null}
                        <div className="row justify-content-center g-4">
                            {!loading && projects.length
                                ? projects.map((p, i) => {
                                      const href = detailHref(p.slug);
                                      const desc = p.description || `${p.category} — explore the full case study.`;
                                      const tag = p.tags[0]?.trim() || p.category || "Portfolio";
                                      const thumbBelow = i % 2 === 0;
                                      return (
                                          <div key={p.slug} className="col-xl-4 col-lg-6 col-md-6">
                                              <div
                                                  className={`alt-portfolio-item at-hover-item mb-30 ${
                                                      i % 3 === 1 ? "alt-portfolio-item-2" : ""
                                                  }`.trim()}
                                              >
                                                  {thumbBelow ? (
                                                      <>
                                                          <PortfolioItemContent href={href} title={p.title} />
                                                          <PortfolioThumb
                                                              href={href}
                                                              src={p.img}
                                                              alt={p.title}
                                                              tag={tag}
                                                              title={p.title}
                                                              description={desc}
                                                              thumbBelowContent
                                                              width={400}
                                                              height={500}
                                                          />
                                                      </>
                                                  ) : (
                                                      <>
                                                          <PortfolioThumb
                                                              href={href}
                                                              src={p.img}
                                                              alt={p.title}
                                                              tag={tag}
                                                              title={p.title}
                                                              description={desc}
                                                              width={550}
                                                              height={480}
                                                          />
                                                          <PortfolioItemContent href={href} title={p.title} />
                                                      </>
                                                  )}
                                              </div>
                                          </div>
                                      );
                                  })
                                : null}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
