"use client";

import React, { useState } from "react";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";
import SwiperDynamic from "@/components/shared/SwiperDynamic";

const MOBILE_CAROUSEL_ID = "services-mobile-carousel";

type GraphicProps = {
  accent?: string;
};

type ServiceShowcaseItem = {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  gradientDark: string;
  accent: string;
  href: string;
  graphic: React.ComponentType<GraphicProps>;
};

const BRAND_ACCENT = "#F4AF00";
const BRAND_ACCENT_RGB = "244, 175, 0";
const CARD_GRADIENT = "rgba(255, 244, 238, 0.96)";
const CARD_GRADIENT_DARK = `rgba(${BRAND_ACCENT_RGB}, 0.1)`;

const GraphicTeamTree = ({ accent = BRAND_ACCENT }: GraphicProps) => (
  <div className="service-graphic service-graphic-tree">
    <div className="team-parent" style={{ borderColor: `${accent}66` }}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>

    <svg
      className="team-lines"
      width="240"
      height="48"
      viewBox="0 0 240 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M120 0v20M32 20h176M32 20v28M91 20v28M149 20v28M208 20v28"
        stroke="#d8d4d0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>

    <div className="team-children">
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="team-child">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8f8a86"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </span>
      ))}
    </div>
  </div>
);

const GraphicEquation = () => (
  <div className="service-graphic service-graphic-equation">
    <span className="equation-node">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={BRAND_ACCENT}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    </span>
    <span className="equation-mark">+</span>
    <span className="equation-node">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={BRAND_ACCENT}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    </span>
    <span className="equation-mark">=</span>
    <span className="equation-node equation-node-success">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={BRAND_ACCENT}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2 2 7l10 5 10-5-10-5z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </svg>
    </span>
  </div>
);

const GraphicConnection = ({ accent = BRAND_ACCENT }: GraphicProps) => (
  <div className="service-graphic service-graphic-flow">
    <span className="flow-node">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-6h6v6" />
      </svg>
    </span>
    <span className="flow-line">
      <span style={{ backgroundColor: accent }} />
    </span>
    <span className="flow-node">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    </span>
  </div>
);

const SERVICES_DATA: ServiceShowcaseItem[] = [
  {
    title: "Web Application Development",
    description:
      "Company sites, portfolios, and custom apps - built for high performance, mobile responsiveness, SEO, and absolute scale.",
    tags: ["React.js & Next.js", "Mobile-First UX", "Clean Architecture"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/web-application-development",
    graphic: GraphicConnection,
  },
  {
    title: "Backend & System Development",
    description:
      "APIs, security gateways, and transactional data platforms. Fast endpoints and robust dashboards that keep your company running.",
    tags: ["REST & GraphQL APIs", "Secure Admin Panels", "Databases"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/backend-system-development",
    graphic: GraphicEquation,
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Lightning-fast, highly optimized shopping channels designed to convert visitors into loyal customers from catalog to checkout.",
    tags: ["WooCommerce", "Payment Gateways", "Conversion Paths"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/ecommerce-solutions",
    graphic: GraphicConnection,
  },
  {
    title: "WordPress Solutions",
    description:
      "Bespoke theme and plugin development built entirely from scratch. Clean code, zero bloat, and lightweight setups for speed.",
    tags: ["Custom Themes", "Speed Tuning", "Custom Plugins"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/wordpress-solutions",
    graphic: GraphicConnection,
  },
  {
    title: "Graphic Design",
    description:
      "Sculpting visual languages that communicate class and modernity. Custom brand assets, visual systems, and clean UI/UX designs.",
    tags: ["UI/UX Design", "Brand Identity", "Design Systems"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/graphic-design",
    graphic: GraphicTeamTree,
  },
  {
    title: "SEO & Optimization",
    description:
      "Topical authority strategies, semantic structured content, and complete technical SEO audits built to scale rankings systematically.",
    tags: ["Technical SEO", "Content Architecture", "Google Search Console"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/seo-optimization",
    graphic: GraphicTeamTree,
  },
];

const PROBLEMS_DATA: ServiceShowcaseItem[] = [
  {
    title: "Slow Speeds & Dropping Conversions",
    description:
      "Your product looks good but suffers from bounce rates, lagging interactions, or falling traffic caused by sluggish performance and bloated templates.",
    tags: ["Speed Optimization", "Technical Audit", "Next.js Rebuilds"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/web-application-development",
    graphic: GraphicConnection,
  },
  {
    title: "Siloed Software & Manual Workflows",
    description:
      "Your operations are clogged. Staff waste hours moving data, copying customer records, and handling alerts because the tools do not communicate.",
    tags: ["API Integrations", "Database Automation", "Zapier Pipelines"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/backend-system-development",
    graphic: GraphicEquation,
  },
  {
    title: "Invisible Brand & Lack of Search Rankings",
    description:
      "Your work may be excellent, but online you look like a generic template and stay absent from Google for the keywords your buyers search.",
    tags: ["Semantic SEO", "Custom Identity", "Topical Authority"],
    gradient: CARD_GRADIENT,
    gradientDark: CARD_GRADIENT_DARK,
    accent: BRAND_ACCENT,
    href: "/services/seo-optimization",
    graphic: GraphicTeamTree,
  },
];

const CAROUSEL_PREV_SVG = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8.75 2.625L4.375 7L8.75 11.375"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CAROUSEL_NEXT_SVG = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5.25 2.625L9.625 7L5.25 11.375"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function ServiceCard({ item }: { item: ServiceShowcaseItem }) {
  const Graphic = item.graphic;

  return (
    <article
      className="premium-service-card h-100"
      style={
        {
          "--card-gradient-light": item.gradient,
          "--card-gradient-dark": item.gradientDark,
        } as React.CSSProperties
      }
    >
      <div>
        <h4>{item.title}</h4>
        <p>{item.description}</p>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {item.tags.map((tag) => (
            <span key={tag} className="pill-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-4">
          <Link
            href={item.href}
            className="pill-cta d-inline-flex align-items-center gap-2"
          >
            Explore Service
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 6h10m0 0L6 1m5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <Graphic accent={item.accent} />
      </div>
    </article>
  );
}

export default function Section4() {
  const [activeTab, setActiveTab] = useState<"help" | "problems">("help");
  const currentData = activeTab === "help" ? SERVICES_DATA : PROBLEMS_DATA;

  return (
    <section className="sec-4-home-3 service-showcase pt-120 pb-120">
      <style>{`
        .service-showcase {
          background: #ffffff;
          color: #181a20;
        }

        .service-switcher {
          gap: 5px;
          padding: 5px;
          border: 1px solid #dfe4eb;
          background: #f8fafc;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
        }

        .service-tab-btn {
          min-width: 128px;
          border: 0;
          border-radius: 999px;
          padding: 10px 22px;
          background: transparent;
          color: #686f7b;
          font-size: 0.86rem;
          font-weight: 700;
          line-height: 1;
          transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
        }

        .service-tab-btn.is-active {
          background: #181818;
          color: #ffffff;
          box-shadow: 0 8px 18px rgba(15, 23, 42, 0.12);
        }

        .service-showcase .section-title {
          max-width: 980px;
          margin-inline: auto;
          color: #1b1d22;
          font-size: clamp(2.7rem, 5.2vw, 4.75rem);
          font-weight: 700;
          letter-spacing: 0;
        }

        .service-showcase .section-copy {
          max-width: 650px;
          margin: 18px auto 0;
          color: #606774;
          font-size: 1.06rem;
          line-height: 1.45;
        }

        .premium-service-card {
          min-height: 455px;
          padding: 42px 44px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          border: 1px solid #edf1f6;
          border-radius: 22px;
          background: linear-gradient(180deg, #ffffff 42%, var(--card-gradient-light) 100%);
          box-shadow: 0 18px 42px rgba(20, 17, 14, 0.035);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .premium-service-card:hover {
          transform: translateY(-4px);
          border-color: rgba(${BRAND_ACCENT_RGB}, 0.26);
          box-shadow: 0 26px 60px rgba(${BRAND_ACCENT_RGB}, 0.08);
        }

        .premium-service-card h4 {
          margin-bottom: 16px;
          color: #101828;
          font-size: 1.34rem;
          font-weight: 700;
          letter-spacing: 0;
        }

        .premium-service-card p {
          max-width: 95%;
          margin-bottom: 24px;
          color: #66758a;
          font-size: 0.95rem;
          line-height: 1.55;
        }

        .pill-tag {
          display: inline-flex;
          align-items: center;
          min-height: 28px;
          padding: 6px 14px;
          border: 1px solid #e5e8ee;
          border-radius: 999px;
          background: #f4f2f0;
          color: #5f5b57;
          font-size: 0.78rem;
          font-weight: 700;
          line-height: 1;
        }

        .pill-cta {
          min-height: 42px;
          padding: 10px 20px;
          border: 1px solid #cdd6e3;
          border-radius: 999px;
          background: #ffffff;
          color: #28313d;
          font-size: 0.84rem;
          font-weight: 700;
          line-height: 1;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }

        .pill-cta:hover {
          border-color: ${BRAND_ACCENT};
          background: ${BRAND_ACCENT};
          color: #ffffff;
        }

        .service-graphic {
          min-height: 154px;
          margin-top: 22px;
          border-radius: 16px;
          border: 1px solid rgba(24, 24, 24, 0.08);
          background: rgba(255, 255, 255, 0.64);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.78);
        }

        .service-graphic-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
        }

        .flow-node,
        .equation-node,
        .team-parent,
        .team-child {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          border: 1px solid #e4ddd8;
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08);
        }

        .flow-node,
        .equation-node {
          width: 48px;
          height: 48px;
          border-radius: 10px;
        }

        .flow-line {
          position: relative;
          flex: 1;
          height: 1px;
          margin: 0 22px;
          background: #d8d4d0;
        }

        .flow-line span {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 7px;
          height: 7px;
          border: 2px solid #ffffff;
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }

        .service-graphic-equation {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 18px;
        }

        .equation-mark {
          color: #7d756f;
          font-size: 1.35rem;
          font-weight: 800;
        }

        .equation-node-success {
          border-color: rgba(${BRAND_ACCENT_RGB}, 0.28);
          background: rgba(${BRAND_ACCENT_RGB}, 0.1);
        }

        .service-graphic-tree {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px 22px;
        }

        .team-parent {
          width: 48px;
          height: 48px;
          border-radius: 50%;
        }

        .team-lines {
          width: min(78%, 250px);
          margin-top: 8px;
          overflow: visible;
        }

        .team-children {
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding-inline: 4px;
        }

        .team-child {
          width: 32px;
          height: 32px;
          border-radius: 50%;
        }

        .dark .service-showcase,
        [data-bs-theme="dark"] .service-showcase {
          background: #0d0d0d;
        }

        .dark .service-showcase .section-title,
        [data-bs-theme="dark"] .service-showcase .section-title {
          color: #ffffff !important;
        }

        .dark .service-showcase .section-copy,
        [data-bs-theme="dark"] .service-showcase .section-copy {
          color: #aab4c3 !important;
        }

        .dark .service-switcher,
        [data-bs-theme="dark"] .service-switcher {
          border-color: rgba(255, 255, 255, 0.12);
          background: #151515;
        }

        .dark .service-tab-btn,
        [data-bs-theme="dark"] .service-tab-btn {
          color: #aab4c3;
        }

        .dark .service-tab-btn.is-active,
        [data-bs-theme="dark"] .service-tab-btn.is-active {
          background: #ffffff;
          color: #111827;
        }

        .dark .premium-service-card,
        [data-bs-theme="dark"] .premium-service-card {
          border-color: rgba(255, 255, 255, 0.1);
          background:
            radial-gradient(circle at 82% 100%, rgba(${BRAND_ACCENT_RGB}, 0.12), transparent 46%),
            linear-gradient(180deg, #171717 0%, #121212 58%, #15110f 100%) !important;
          box-shadow: 0 18px 48px rgba(0, 0, 0, 0.34);
        }

        .dark .premium-service-card:hover,
        [data-bs-theme="dark"] .premium-service-card:hover {
          border-color: rgba(${BRAND_ACCENT_RGB}, 0.38);
          box-shadow: 0 24px 70px rgba(${BRAND_ACCENT_RGB}, 0.1);
        }

        .dark .premium-service-card h4,
        [data-bs-theme="dark"] .premium-service-card h4 {
          color: #ffffff !important;
        }

        .dark .premium-service-card p,
        [data-bs-theme="dark"] .premium-service-card p {
          color: #aab4c3 !important;
        }

        .dark .pill-tag,
        [data-bs-theme="dark"] .pill-tag {
          border-color: rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.055);
          color: #d8d4d0;
        }

        .dark .pill-cta,
        [data-bs-theme="dark"] .pill-cta {
          border-color: rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.05);
          color: #f8fafc;
        }

        .dark .pill-cta:hover,
        [data-bs-theme="dark"] .pill-cta:hover {
          border-color: ${BRAND_ACCENT};
          background: ${BRAND_ACCENT};
          color: #ffffff;
        }

        .dark .service-graphic,
        [data-bs-theme="dark"] .service-graphic {
          border-color: rgba(255, 255, 255, 0.14);
          background: rgba(0, 0, 0, 0.22);
        }

        .dark .flow-node,
        .dark .equation-node,
        .dark .team-parent,
        .dark .team-child,
        [data-bs-theme="dark"] .flow-node,
        [data-bs-theme="dark"] .equation-node,
        [data-bs-theme="dark"] .team-parent,
        [data-bs-theme="dark"] .team-child {
          border-color: rgba(255, 255, 255, 0.12);
          background: #202020;
        }

        .service-mobile-carousel {
          overflow: hidden;
        }

        .service-mobile-carousel .swiper-slide {
          height: auto;
        }

        .service-carousel-controls {
          gap: 14px;
          margin-top: 1.25rem;
        }

        .service-carousel-btn {
          width: 38px;
          height: 38px;
          padding: 0;
          border: 1px solid #dfe4eb;
          border-radius: 999px;
          background: #f8fafc;
          color: #686f7b;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
        }

        .service-carousel-btn:hover:not(.swiper-button-disabled) {
          border-color: rgba(${BRAND_ACCENT_RGB}, 0.45);
          background: #ffffff;
          color: #181818;
        }

        .service-carousel-btn.swiper-button-disabled {
          opacity: 0.35;
          cursor: default;
        }

        .service-carousel-hint {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #8b939f;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          user-select: none;
        }

        .service-carousel-hint span {
          color: #b8bec8;
          font-size: 0.9rem;
          line-height: 1;
        }

        .service-carousel-pagination {
          display: flex;
          justify-content: center;
          gap: 6px;
          margin-top: 1rem;
          min-height: 8px;
        }

        .service-carousel-pagination .swiper-pagination-bullet {
          width: 6px;
          height: 6px;
          margin: 0 !important;
          border-radius: 999px;
          background: #d5dbe4;
          opacity: 1;
          transition: width 0.2s ease, background-color 0.2s ease;
        }

        .service-carousel-pagination .swiper-pagination-bullet-active {
          width: 18px;
          background: ${BRAND_ACCENT};
        }

        .dark .service-carousel-btn,
        [data-bs-theme="dark"] .service-carousel-btn {
          border-color: rgba(255, 255, 255, 0.14);
          background: #151515;
          color: #aab4c3;
        }

        .dark .service-carousel-btn:hover:not(.swiper-button-disabled),
        [data-bs-theme="dark"] .service-carousel-btn:hover:not(.swiper-button-disabled) {
          border-color: rgba(${BRAND_ACCENT_RGB}, 0.45);
          background: #202020;
          color: #ffffff;
        }

        .dark .service-carousel-hint,
        [data-bs-theme="dark"] .service-carousel-hint {
          color: #7f8794;
        }

        .dark .service-carousel-hint span,
        [data-bs-theme="dark"] .service-carousel-hint span {
          color: #5f6774;
        }

        .dark .service-carousel-pagination .swiper-pagination-bullet,
        [data-bs-theme="dark"] .service-carousel-pagination .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.18);
        }

        @media (max-width: 991px) {
          .premium-service-card {
            min-height: 430px;
            padding: 34px;
          }
        }

        @media (max-width: 575px) {
          .service-showcase .section-title {
            font-size: 2.45rem;
          }

          .service-switcher {
            width: 100%;
          }

          .service-tab-btn {
            flex: 1;
            min-width: 0;
            padding-inline: 12px;
          }

          .premium-service-card {
            min-height: auto;
            padding: 28px 22px;
          }

          .premium-service-card p {
            max-width: 100%;
          }
        }
      `}</style>

      <div className="container">
        <div className="d-flex justify-content-center mb-4">
          <div className="service-switcher d-inline-flex rounded-pill">
            <button
              type="button"
              onClick={() => setActiveTab("help")}
              className={`service-tab-btn ${
                activeTab === "help" ? "is-active" : ""
              }`}
            >
              How We Help
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("problems")}
              className={`service-tab-btn ${
                activeTab === "problems" ? "is-active" : ""
              }`}
            >
              Problems We Solve
            </button>
          </div>
        </div>

        <div className="text-center mb-50">
          <h2 className="section-title lh-1 reveal-text">
            <RevealText>
              {activeTab === "help"
                ? "How We Help You Accelerate"
                : "Common Problems We Solve"}
            </RevealText>
          </h2>
          <p className="section-copy">
            {activeTab === "help"
              ? "From the first line of code to the first page-one ranking - every service below is built to work with the others."
              : "We clean up legacy systems, speed up websites, automate admin processes, and scale organic brand authority."}
          </p>
        </div>

        <div
          id={MOBILE_CAROUSEL_ID}
          className="d-md-none service-mobile-carousel-wrap"
        >
          <SwiperDynamic
            key={activeTab}
            className="swiper service-mobile-carousel"
            slidesPerView={1}
            spaceBetween={16}
            grabCursor
            navigation={{
              prevEl: `#${MOBILE_CAROUSEL_ID} .swiper-btn-prev`,
              nextEl: `#${MOBILE_CAROUSEL_ID} .swiper-btn-next`,
            }}
            pagination={{
              el: `#${MOBILE_CAROUSEL_ID} .service-carousel-pagination`,
              clickable: true,
            }}
          >
            {currentData.map((item) => (
              <div key={item.title} className="h-100">
                <ServiceCard item={item} />
              </div>
            ))}
          </SwiperDynamic>

          <div className="service-carousel-controls d-flex align-items-center justify-content-center">
            <button
              type="button"
              className="service-carousel-btn swiper-btn-prev"
              aria-label="Previous service"
            >
              {CAROUSEL_PREV_SVG}
            </button>
            <span className="service-carousel-hint">
              <span aria-hidden="true">←</span>
              Swipe
              <span aria-hidden="true">→</span>
            </span>
            <button
              type="button"
              className="service-carousel-btn swiper-btn-next"
              aria-label="Next service"
            >
              {CAROUSEL_NEXT_SVG}
            </button>
          </div>
          <div className="service-carousel-pagination" />
        </div>

        <div className="row g-4 justify-content-center d-none d-md-flex">
          {currentData.map((item) => (
            <div key={item.title} className="col-lg-4 col-md-6">
              <ServiceCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
