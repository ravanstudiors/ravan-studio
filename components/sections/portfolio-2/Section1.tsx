"use client";

import PortfolioCard2 from "@/components/cards/PortfolioCard2";
import PortfolioFilterSort, { type FilterValue } from "@/components/sections/portfolio-1/PortfolioFilterSort";

type PortfolioItem = {
    classList: string;
    category: FilterValue;
    link: string;
    linkCase: string;
    img: string;
    headline: string;
    description: string;
    title: string;
    featuredHtml?: React.ReactNode;
};

const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    classList: "col-lg-6",
    category: "design",
    link: "/portfolio-details-1",
    linkCase: "#",
    img: "/assets/imgs/pages/homepage/img-11.png",
    headline: "Complete school management in one dashboard",
    description:
      "A WordPress school management plugin built for admissions, attendance, certificates, analytics, and institution-wide operational control.",
    title: "EduManage Pro",
    featuredHtml: (
      <span className="alt-portfolio-tag bg-theme-primary px-3 py-2 rounded-pill p-absolute top-0 end-0 m-4 fz-10 fw-600 text-white">
        FEATURED CASE
      </span>
    ),
  },
  {
    classList: "col-lg-6",
    category: "photography",
    link: "/portfolio-details-1",
    linkCase: "#",
    img: "/assets/imgs/pages/homepage/img-12.png",
    headline: "Academic and financial management unified",
    description:
      "A scalable LMS platform combining course management, grading, enrollment tracking, fee management, and financial oversight.",
    title: "Learning Management System",
  },
  {
    classList: "col-lg-6",
    category: "marketing",
    link: "/portfolio-details-1",
    linkCase: "#",
    img: "/assets/imgs/pages/homepage/img-14.png",
    headline: "No-code statistical analysis platform",
    description:
      "A guided analytics platform for preprocessing datasets, running statistical tests, generating visualizations, and exporting PDF reports.",
    title: "StatisLab",
  },
  {
    classList: "col-lg-6",
    category: "marketing",
    link: "/portfolio-details-1",
    linkCase: "#",
    img: "/assets/imgs/pages/homepage/img-16.png",
    headline: "Real-time AI tool comparisons",
    description:
      "A Next.js application that compares AI tools using live data, dynamic tables, AI-generated analysis, and intelligent caching.",
    title: "AIComparison.ai",
  },
  {
    classList: "col-lg-6",
    category: "photography",
    link: "/portfolio-details-1",
    linkCase: "#",
    img: "/assets/imgs/pages/homepage/schemapro.png",
    headline: "Advanced schema markup management",
    description:
      "A JSON-LD schema management tool with real-time validation, smart templates, bulk import/export, and SEO-focused workflows.",
    title: "Schema Code Pro",
  },
];

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function Section1() {
    return (
      <section className="sec-1-portfolio-2 overflow-hidden pt-150 pb-110 border-bottom-100">
        <div className="container pb-60">
          <div className="row align-items-end">
            <div className="col-xxl-8 mx-auto text-center">
              <h1 className="fz-ds-1 fw-500">Projects That Prove the Point.</h1>
              <p className="fz-font-lg neutral-900">
                A curated selection of web applications, e-commerce stores,
                brand identities, and SEO campaigns — each one a demonstration
                of what happens when development, design, and strategy work as
                one.
              </p>
            </div>
          </div>
        </div>
        <div className="container">
          <PortfolioFilterSort
            items={PORTFOLIO_DATA}
            filterColumnClassName="col-lg-8 mx-auto"
            filterFlexClassName="justify-content-center"
            leadingColumnClassName="col-2"
          >
            {(visibleItems, { hasMore, onLoadMore }) => (
              <div className="row">
                {visibleItems.map((item, idx) => (
                  <PortfolioCard2
                    key={`${item.title}-${idx}`}
                    classList={item.classList}
                    category={item.category}
                    link={item.link}
                    linkCase={item.linkCase}
                    img={item.img}
                    headline={item.headline}
                    description={item.description}
                    title={item.title}
                    featuredHtml={item.featuredHtml}
                  />
                ))}
                {hasMore && (
                  <div className="col-12 text-center">
                    <button
                      type="button"
                      className="at-btn"
                      onClick={onLoadMore}
                    >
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
        </div>
      </section>
    );
}
