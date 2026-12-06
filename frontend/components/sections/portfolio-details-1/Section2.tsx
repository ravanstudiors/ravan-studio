"use client";

import Link from "next/link";
import type { RelatedProjectCard } from "@/lib/projectsApi";

const ARROW_SVG = (
  <svg
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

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

function detailHref(slug: string) {
  return `/portfolio-details/${encodeURIComponent(slug)}`;
}

function RelatedCardItem({ card }: { card: RelatedProjectCard }) {
  const href = detailHref(card.slug);
  return (
    <div className="alt-portfolio-item at-hover-item mb-30">
      <Link
        href={href}
        className={`alt-portfolio-thumb p-relative fix d-block ${
          card.contentMt15 ? "" : "mb-15"
        }`.trim()}
      >
        <span
          className="w-100 d-block scale-img-from-to"
          data-value-1="1.5"
          data-value-2="1"
        >
          <img
            className="w-100 related-project-card__image"
            src={card.img}
            alt={card.alt}
          />
        </span>
        <div className="alt-portfolio-btn">
          <div className="content">
            <span className="bg-transparent text-uppercase border px-3 py-1 rounded-pill text-white fz-font-label">
              {card.tag}
            </span>
            <h2 className="fw-400 fz-font-3xl text-white mb-0 mt-20">
              {card.title}
            </h2>
            <p className="text-white fz-font-md mb-0 mt-10 text-truncate-2 des">
              {card.description}
            </p>
          </div>
        </div>
      </Link>
      <div
        className={`alt-portfolio-content d-flex justify-content-between align-items-center ${
          card.contentMt15 ? "mt-15" : ""
        }`.trim()}
      >
        <h5 className="alt-portfolio-title mb-0">
          <Link href={href} className="common-underline">
            {card.projectName}
          </Link>
        </h5>
        <span className="alt-portfolio-plus neutral-950">{PLUS_SVG}</span>
      </div>
    </div>
  );
}

export default function Section2({
  related,
}: {
  related: RelatedProjectCard[];
}) {
  if (!related.length) {
    return null;
  }

  return (
    <section className="sec-2-portfolio-details-1 overflow-hidden pt-100 pb-100 bg-neutral-50">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Related projects</span>
                <span className="text-2">Related projects</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
          </div>
        </div>
        <div className="row mt-30">
          {related.map((card, idx) => (
            <div key={`${card.slug}-${idx}`} className="col-lg-4 col-md-6">
              <RelatedCardItem card={card} />
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        :global(.sec-2-portfolio-details-1 .alt-portfolio-thumb) {
          background: var(--at-neutral-100);
        }

        :global(.sec-2-portfolio-details-1 .scale-img-from-to) {
          line-height: 0;
        }

        :global(.sec-2-portfolio-details-1 .related-project-card__image) {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        :global(.sec-2-portfolio-details-1 .alt-portfolio-btn) {
          left: clamp(18px, 3vw, 36px);
          right: clamp(18px, 3vw, 36px);
          bottom: clamp(18px, 3vw, 32px);
        }

        :global(.sec-2-portfolio-details-1 .alt-portfolio-btn h2) {
          display: -webkit-box;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          font-size: clamp(1.25rem, 1.9vw, 1.75rem);
          line-height: 1.15;
          letter-spacing: 0;
        }

        :global(.sec-2-portfolio-details-1 .alt-portfolio-btn .des) {
          display: -webkit-box;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          font-size: clamp(0.85rem, 1vw, 0.98rem);
          line-height: 1.4;
        }
      `}</style>
    </section>
  );
}
