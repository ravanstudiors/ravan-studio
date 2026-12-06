import React, { type ReactNode } from "react";
import Link from "next/link";
import type { PortfolioFilterSlug } from "@/lib/portfolioFilters";
import { PORTFOLIO_CATEGORY_LABELS } from "@/lib/portfolioFilters";

const PLUS_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="11"
    viewBox="0 0 12 11"
    fill="none"
  >
    <path
      d="M4.512 10.8V0H6.984V10.8H4.512ZM0 6.6V4.2H11.52V6.6H0Z"
      fill="currentColor"
    />
  </svg>
);

export type PortfolioCard2Props = {
  classList?: string;
  /** Slug used by portfolio filters (Technology → technology, …) */
  filterBucket: PortfolioFilterSlug;
  /** Pill on the thumbnail overlay — typically first CMS tag */
  pillLabel?: string;
  link: string;
  img: string;
  title: string;
  headline: string;
  description: string;
  linkCase: string;
  featuredHtml?: ReactNode;
};

export default function PortfolioCard2({
  classList = "",
  filterBucket,
  pillLabel,
  link,
  img,
  title,
  headline,
  description,
  linkCase,
  featuredHtml,
}: PortfolioCard2Props) {
  const overlay =
    pillLabel?.trim() ||
    PORTFOLIO_CATEGORY_LABELS.find((l) => l.toLowerCase() === filterBucket) ||
    filterBucket;

  return (
    <div
      className={`alt-portfolio-item portfolio-card-v2 card-portfolio mb-50 at-hover-item ${classList}`.trim()}
      data-category={filterBucket}
    >
      <Link
        href={link}
        className="alt-portfolio-thumb mb-15 p-relative fix d-block"
      >
        <img src={img} alt={title} className="w-100 portfolio-card-v2__image" />
        <span className="alt-portfolio-btn">
          <div className="content changeless">
            <span className="portfolio-card-v2__pill bg-transparent text-uppercase border px-3 py-2 rounded-pill common-white fz-font-label">
              {overlay}
            </span>
            <h4 className="portfolio-card-v2__headline fw-500 text-white mb-0 mt-15">
              {headline}
            </h4>
            <p className="portfolio-card-v2__description text-white fz-font-md mb-0 mt-10 text-truncate-3 des">
              {description}
            </p>
          </div>
        </span>
        {featuredHtml}
      </Link>
      <div className="alt-portfolio-content d-flex justify-content-between">
        <h5 className="alt-portfolio-title portfolio-card-v2__title mb-0 fw-600">
          <Link href={link} className="common-underline">
            {title}
          </Link>
        </h5>
        <Link
          href={linkCase}
          className="alt-portfolio-plus portfolio-card-v2__case-link d-flex align-items-center gap-2"
        >
          <span className="fz-font-label text-uppercase fw-600">View case</span>
          {PLUS_SVG}
        </Link>
      </div>
      <style jsx>{`
        :global(.portfolio-card-v2) {
          max-width: none;
          height: 100%;
        }

        :global(.portfolio-card-v2 .alt-portfolio-thumb) {
          position: relative !important;
          width: 100%;
          overflow: hidden;
          display: block !important;
          background: var(--at-neutral-100);
        }

        :global(.portfolio-card-v2 .alt-portfolio-thumb::before) {
          height: 70%;
          background: linear-gradient(
            180deg,
            rgba(15, 15, 15, 0) 0%,
            rgba(15, 15, 15, 0.78) 74%,
            rgba(15, 15, 15, 0.9) 100%
          );
        }

        :global(.portfolio-card-v2 .alt-portfolio-thumb) {
          aspect-ratio: 3 / 2;
          background: #f2f2f2;
        }

        :global([data-bs-theme="dark"] .portfolio-card-v2 .alt-portfolio-thumb) {
          background: #141414;
        }

        :global(.portfolio-card-v2 .alt-portfolio-thumb img) {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
        }

        :global(.portfolio-card-v2 .alt-portfolio-btn) {
          left: 18px;
          right: 18px;
          bottom: 18px;
          transform: translateY(18%);
        }

        :global(.portfolio-card-v2:hover .alt-portfolio-btn) {
          transform: translateY(0);
        }

        :global(.portfolio-card-v2 .alt-portfolio-btn .content) {
          max-width: min(26rem, 94%);
        }

        :global(.portfolio-card-v2__pill) {
          border-color: rgba(255, 255, 255, 0.55) !important;
          font-size: 0.62rem;
          line-height: 1;
        }

        :global(.portfolio-card-v2__headline) {
          display: -webkit-box;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          font-size: 0.85rem;
          line-height: 1.12;
          letter-spacing: 0;
          text-shadow: 0 2px 16px rgba(0, 0, 0, 0.3);
        }

        :global(.portfolio-card-v2__description) {
          max-width: 24rem;
          padding-right: 0 !important;
          font-size: 0.72rem !important;
          display: -webkit-box;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          max-height: calc(2 * 1.4em);
          line-height: 1.4;
          color: rgba(255, 255, 255, 0.86) !important;
        }

        :global(.portfolio-card-v2 .alt-portfolio-content) {
          gap: 1rem;
          align-items: center;
          min-height: 56px;
          border: 1px solid rgba(var(--at-common-black-rgb), 0.08);
          background: var(--at-neutral-0);
        }

        :global(.portfolio-card-v2__title) {
          min-width: 0;
          font-size: clamp(0.95rem, 1vw, 1.05rem);
          line-height: 1.22;
          letter-spacing: 0;
        }

        :global(.portfolio-card-v2__title a),
        :global(.portfolio-card-v2__case-link) {
          color: var(--at-neutral-950) !important;
        }

        :global(.portfolio-card-v2__case-link) {
          flex: 0 0 auto;
          white-space: nowrap;
          text-decoration: none;
        }

        :global(.portfolio-card-v2__case-link span) {
          color: var(--at-neutral-900) !important;
        }

        :global(
            [data-bs-theme="dark"] .portfolio-card-v2 .alt-portfolio-content
          ) {
          border-color: rgba(255, 255, 255, 0.1);
          background: var(--at-neutral-100);
        }

        :global([data-bs-theme="dark"] .portfolio-card-v2__title a),
        :global([data-bs-theme="dark"] .portfolio-card-v2__case-link),
        :global([data-bs-theme="dark"] .portfolio-card-v2__case-link span) {
          color: var(--at-neutral-950) !important;
        }

        @media (max-width: 575.98px) {
          :global(.portfolio-card-v2 .alt-portfolio-content) {
            align-items: flex-start;
            flex-direction: column;
          }

          :global(.portfolio-card-v2__headline) {
            -webkit-line-clamp: 2;
          }
        }
      `}</style>
    </div>
  );
}
