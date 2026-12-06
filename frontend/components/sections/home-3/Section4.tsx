"use client";

import React from "react";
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

/* Each service gets its own little "product shot" built from plain HTML/CSS. */
const VisualWeb = () => (
  <div className="v-browser">
    <div className="v-browser__bar">
      <i /><i /><i />
      <span>yourcompany.com</span>
    </div>
    <div className="v-browser__page">
      <div className="v-browser__hero">
        <b />
        <u>Get a quote</u>
      </div>
      <div className="v-browser__stats">
        <div><strong>98</strong><span>Lighthouse score</span></div>
        <div><strong>0.9s</strong><span>Load time</span></div>
        <div><strong>100%</strong><span>Mobile-ready</span></div>
      </div>
    </div>
  </div>
);

const VisualShop = () => (
  <div className="v-shop">
    <div className="v-shop__grid">
      <div className="v-shop__item"><div className="v-shop__img" /><span>Linen shirt</span><strong>$48</strong></div>
      <div className="v-shop__item"><div className="v-shop__img v-shop__img--b" /><span>Canvas tote</span><strong>$22</strong></div>
    </div>
    <div className="v-shop__toast"><span>Order confirmed</span><em>Paid</em></div>
  </div>
);

const VisualSeo = () => (
  <div className="v-seo">
    <div className="v-seo__chart">
      {[28, 40, 52, 74, 96].map((h, i) => (
        <div key={i} className="v-seo__col">
          <div className="v-seo__bar" style={{ height: `${h}%` }} />
          <span>{["Jan", "Feb", "Mar", "Apr", "May"][i]}</span>
        </div>
      ))}
    </div>
    <div className="v-seo__serp">
      <small>yourbrand.com › services</small>
      <b>Page one, position #1</b>
    </div>
  </div>
);

const VisualApi = () => (
  <div className="v-api">
    <p><b>POST</b> /api/orders<span>201 · 42ms</span></p>
    <p><b>GET</b> /api/products<span>200 · 18ms</span></p>
    <p><b>GET</b> /api/reports<span>200 · 31ms</span></p>
  </div>
);

const VisualWp = () => (
  <div className="v-wp">
    <ul>
      <li>Header</li>
      <li className="is-on">Hero section</li>
      <li>Contact form</li>
    </ul>
    <div className="v-wp__ring">
      <div><strong>98</strong></div>
      <span>PageSpeed</span>
    </div>
  </div>
);

const VisualBrand = () => (
  <div className="v-brand">
    <div className="v-brand__mark">
      <i /><i /><i />
    </div>
    <div className="v-brand__type">
      <span className="serif">Aa</span>
      <span className="sans">Aa</span>
    </div>
    <div className="v-brand__swatches">
      {[
        ["#F4AF00", "F4AF00"],
        ["#F4F1EA", "F4F1EA"],
        ["#2b2b2b", "2B2B2B"],
      ].map(([c, name]) => (
        <div key={name}>
          <i style={{ background: c }} />
          <span>{name}</span>
        </div>
      ))}
    </div>
  </div>
);

const CARD_KIND: Record<string, { area: string; tone: "dark" | "light" | "stone"; Visual?: () => React.ReactElement }> = {
  "web-application-development": { area: "web", tone: "light", Visual: VisualWeb },
  "ecommerce-solutions": { area: "shop", tone: "dark", Visual: VisualShop },
  "seo-optimization": { area: "seo", tone: "light", Visual: VisualSeo },
  "backend-system-development": { area: "api", tone: "dark", Visual: VisualApi },
  "wordpress-solutions": { area: "wp", tone: "stone", Visual: VisualWp },
  "graphic-design": { area: "brand", tone: "dark", Visual: VisualBrand },
};
const FALLBACK_TONES = ["dark", "light", "stone"] as const;

function ServiceCard({ item, index }: { item: ServiceShowcaseItem; index: number }) {
  const kind = CARD_KIND[item.href.split("/").pop() ?? ""];
  const tone = kind?.tone ?? FALLBACK_TONES[index % 3];
  const Visual = kind?.Visual;

  return (
    <article
      className={`bento-card bento-card--${tone}${Visual ? "" : " bento-card--plain"}`}
      data-area={kind?.area}
    >
      <div className="bento-card__head">
        <span className="bento-card__no">{String(index + 1).padStart(2, "0")}</span>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
        {Visual && (
          <Link href={item.href} className="bento-card__cta">
            Learn more
          </Link>
        )}
      </div>

      {Visual ? (
        <div className="bento-card__visual" aria-hidden="true">
          <Visual />
        </div>
      ) : (
        <>
          <ul className="bento-card__list">
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <Link href={item.href} className="bento-card__cta">
            Learn more
          </Link>
        </>
      )}
    </article>
  );
}

export default function Section4() {
  const currentData = SERVICES_DATA;

  return (
    <section className="sec-4-home-3 service-showcase pt-120 pb-120">
      <style>{`
        .service-showcase {
          background: #ecebe6;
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

        /* ---- Service cards: mosaic of uneven tiles, each with its own product shot ---- */
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: clamp(16px, 1.4vw, 24px);
          max-width: clamp(880px, 75vw, 1320px);
          margin-inline: auto;
        }
        .bento-grid > .bento-card { grid-column: span 4; }
        .bento-grid > [data-area="web"]   { grid-column: span 6; order: 1; }
        .bento-grid > [data-area="shop"]  { grid-column: span 3; order: 2; }
        .bento-grid > [data-area="seo"]   { grid-column: span 3; order: 3; }
        .bento-grid > [data-area="api"]   { grid-column: span 3; order: 4; }
        .bento-grid > [data-area="wp"]    { grid-column: span 3; order: 5; }
        .bento-grid > [data-area="brand"] { grid-column: span 6; order: 6; }

        .bento-card {
          position: relative;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          --bpad: clamp(24px, 1.9vw, 34px);
          min-height: clamp(360px, 26vw, 470px);
          padding: var(--bpad) var(--bpad) 0;
          border-radius: 24px;
          transition: transform 0.3s ease;
        }
        .bento-card--plain { padding-bottom: var(--bpad); }
        .bento-card:hover { transform: translateY(-4px); }
        .bento-card--dark { background: #161616; color: #f4f1ea; }
        .bento-card--light { background: #fbfaf7; color: #161616; }
        .bento-card--stone { background: #dedbd2; color: #161616; }

        .bento-card__no {
          display: block;
          margin-bottom: 18px;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          opacity: 0.5;
        }
        .bento-card__head h4 {
          margin: 0 0 10px;
          font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
          font-size: clamp(1.2rem, 1.45vw, 1.45rem);
          font-weight: 400;
          line-height: 1.1;
          letter-spacing: -0.01em;
          color: inherit;
        }
        .bento-card__head p {
          max-width: 32ch;
          margin: 0 0 16px;
          font-size: 0.82rem;
          line-height: 1.5;
          color: inherit !important;
          opacity: 0.72;
        }
        .bento-card__cta {
          display: inline-block;
          align-self: flex-start;
          padding: 9px 18px;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 600;
          line-height: 1;
          text-decoration: none;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .bento-card--dark .bento-card__cta { background: #f4f1ea; color: #161616; }
        .bento-card--light .bento-card__cta,
        .bento-card--stone .bento-card__cta { background: #161616; color: #fbfaf7; }
        .bento-card__cta:hover { background: ${BRAND_ACCENT} !important; color: #161616 !important; }

        .bento-card__visual {
          margin: auto calc(var(--bpad) * -1) 0;
          padding-top: 22px;
          position: relative;
        }

        .bento-card__list { margin: auto 0 20px; padding: 18px 0 0; list-style: none; font-size: 0.8rem; color: inherit; }
        .bento-card__list li { padding: 9px 0; border-top: 1px solid rgba(128, 128, 128, 0.3); opacity: 0.85; }
        .bento-card__list li:last-child { border-bottom: 1px solid rgba(128, 128, 128, 0.3); }

        /* --- web: browser window --- */
        .v-browser { margin-left: var(--bpad); border-radius: 14px 0 0 0; background: #fff; border: 1px solid rgba(0,0,0,.09); border-right: 0; border-bottom: 0; box-shadow: 0 -8px 30px rgba(0,0,0,.06); overflow: hidden; }
        .v-browser__bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; background: #efede7; border-bottom: 1px solid rgba(0,0,0,.07); }
        .v-browser__bar i { width: 8px; height: 8px; border-radius: 50%; background: #cfcbc1; }
        .v-browser__bar span { margin-left: 10px; padding: 3px 14px; border-radius: 999px; background: #fff; color: #7b776e; font-size: .68rem; }
        .v-browser__page { padding: 22px 24px 0; }
        .v-browser__hero b { display: block; height: 11px; width: 68%; margin-bottom: 8px; border-radius: 4px; background: #161616; }
        .v-browser__hero b.short { width: 42%; background: #d9d5ca; }
        .v-browser__hero u { display: inline-block; margin: 6px 0 16px; padding: 7px 14px; border-radius: 999px; background: ${BRAND_ACCENT}; color: #161616; font-size: .7rem; font-weight: 700; text-decoration: none; }
        .v-browser__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .v-browser__stats div { padding: 12px 12px 14px; border-radius: 10px 10px 0 0; background: #f4f2ec; }
        .v-browser__stats strong { display: block; font-size: 1.25rem; line-height: 1; }
        .v-browser__stats span { font-size: .66rem; opacity: .6; }

        /* --- e-commerce: product tiles + order toast --- */
        .v-shop { padding: 0 var(--bpad); }
        .v-shop__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .v-shop__item { padding: 8px 8px 10px; border-radius: 12px; background: #232323; font-size: .72rem; }
        .v-shop__img { height: 54px; margin-bottom: 8px; border-radius: 8px; background: linear-gradient(135deg, #d8cfbf, #a99f8c); }
        .v-shop__img--b { background: linear-gradient(135deg, #3b3b3b, #6e6a60); }
        .v-shop__item span { display: block; opacity: .8; }
        .v-shop__item strong { font-size: .85rem; }
        .v-shop__toast { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding: 11px 14px; border-radius: 12px 12px 0 0; background: ${BRAND_ACCENT}; color: #161616; font-size: .74rem; font-weight: 700; }
        .v-shop__toast em { font-style: normal; padding: 3px 9px; border-radius: 999px; background: #161616; color: #f4f1ea; font-size: .66rem; }

        /* --- SEO: rising bars + search result --- */
        .v-seo { padding: 0 var(--bpad); }
        .v-seo__chart { display: flex; align-items: flex-end; gap: 10px; height: 64px; margin-bottom: 14px; }
        .v-seo__col { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; height: 100%; text-align: center; }
        .v-seo__bar { border-radius: 6px 6px 0 0; background: #cfcabd; }
        .v-seo__col:last-child .v-seo__bar { background: ${BRAND_ACCENT}; }
        .v-seo__col span { margin-top: 5px; font-size: .62rem; opacity: .55; }
        .v-seo__serp { padding: 12px 14px 14px; border-radius: 12px 12px 0 0; background: #fff; border: 1px solid rgba(0,0,0,.08); border-bottom: 0; }
        .v-seo__serp small { display: block; font-size: .64rem; opacity: .55; }
        .v-seo__serp b { display: block; margin: 2px 0; font-size: .82rem; color: #1a4fb4; }
        .v-seo__serp em { font-style: normal; font-size: .68rem; font-weight: 700; }

        /* --- backend: request log --- */
        .v-api { padding: 14px 18px 18px; margin: 0 var(--bpad); border-radius: 12px 12px 0 0; background: #0c0c0c; border: 1px solid rgba(255,255,255,.08); border-bottom: 0; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; font-size: .7rem; }
        .v-api p { display: flex; justify-content: space-between; gap: 8px; margin: 0 !important; padding: 6px 0; color: #d9d5ca !important; opacity: 1 !important; max-width: none !important; }
        .v-api b { color: ${BRAND_ACCENT}; font-weight: 600; min-width: 44px; display: inline-block; }
        .v-api p span { color: #8a8780; margin-left: auto; white-space: nowrap; }
        .v-api__cursor { color: ${BRAND_ACCENT} !important; }

        /* --- wordpress: block list + speed ring --- */
        .v-wp { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; padding: 0 var(--bpad); }
        .v-wp ul { flex: 1; margin: 0; padding: 0; list-style: none; font-size: .72rem; }
        .v-wp li { margin-bottom: 10px; padding: 9px 12px; border-radius: 9px; background: rgba(255,255,255,.55); }
        .v-wp li.is-on { background: #161616; color: #f4f1ea; }
        .v-wp__ring { padding-bottom: 20px; text-align: center; font-size: .64rem; }
        .v-wp__ring > div { display: grid; place-items: center; width: 76px; height: 76px; margin: 0 auto 6px; border-radius: 50%; background: conic-gradient(#161616 0 98%, rgba(0,0,0,.12) 0); }
        .v-wp__ring strong { display: grid; place-items: center; width: 58px; height: 58px; border-radius: 50%; background: #dedbd2; font-size: 1.15rem; }

        /* --- brand: mark, type, palette --- */
        .v-brand { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; gap: 22px 28px; align-items: end; padding: 0 var(--bpad) 34px; }
        .v-brand__mark { position: relative; width: 80px; height: 80px; grid-row: 1 / 3; align-self: end; }
        .v-brand__mark i { position: absolute; }
        .v-brand__mark i:nth-child(1) { left: 0; top: 14px; width: 62px; height: 62px; border-radius: 50%; background: ${BRAND_ACCENT}; }
        .v-brand__mark i:nth-child(2) { left: 30px; top: 30px; width: 58px; height: 58px; border-radius: 12px; background: #f4f1ea; mix-blend-mode: difference; }
        .v-brand__mark i:nth-child(3) { right: 0; top: 0; width: 18px; height: 18px; border-radius: 50%; border: 2px solid #f4f1ea; }
        .v-brand__type { display: flex; align-items: baseline; gap: 18px; }
        .v-brand__type .serif { font-family: "Iowan Old Style", Palatino, Georgia, serif; font-size: 2.6rem; line-height: 1; }
        .v-brand__type .sans { font-size: 2.6rem; line-height: 1; font-weight: 700; letter-spacing: -0.04em; color: ${BRAND_ACCENT}; }
        .v-brand__swatches { display: flex; gap: 10px; }
        .v-brand__swatches div { flex: 1; font-size: .6rem; opacity: .85; }
        .v-brand__swatches i { display: block; height: 38px; margin-bottom: 5px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12); }

        @media (max-width: 1199px) { .bento-grid, .problems-grid { max-width: none; } }
        @media (max-width: 575px) { .bento-card { --bpad: 26px; min-height: 0; } }
        @media (max-width: 991px) {
          .bento-grid > .bento-card,
          .bento-grid > [data-area] { grid-column: span 6; order: 0; }
          .bento-grid > [data-area="web"], .bento-grid > [data-area="brand"] { grid-column: 1 / -1; }
        }
        .service-mobile-carousel .bento-card { min-height: 0; padding-bottom: 0; }
        .service-mobile-carousel .bento-card--plain { padding-bottom: var(--bpad); }

        .problems-head { margin: 110px auto 44px; }
        .problems-title {
          max-width: 760px;
          margin: 0 auto;
          color: #1b1d22;
          font-size: clamp(2rem, 3.6vw, 3.1rem);
          font-weight: 700;
          line-height: 1.05;
        }
        .dark .problems-title,
        [data-bs-theme="dark"] .problems-title { color: #ffffff; }
        .problems-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(16px, 1.4vw, 24px); max-width: clamp(880px, 75vw, 1320px); margin-inline: auto; }
        .problems-grid .bento-card { min-height: clamp(320px, 23vw, 420px); }
        @media (max-width: 991px) {
          .problems-grid { grid-template-columns: 1fr; }
          .problems-grid .bento-card { min-height: 0; }
          .problems-head { margin-top: 80px; }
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
        <div className="text-center mb-50">
          <h2 className="section-title lh-1 reveal-text">
            <RevealText>How We Help You Accelerate</RevealText>
          </h2>
          <p className="section-copy">
            From the first line of code to the first page-one ranking - every
            service below is built to work with the others.
          </p>
        </div>

        <div
          id={MOBILE_CAROUSEL_ID}
          className="d-md-none service-mobile-carousel-wrap"
        >
          <SwiperDynamic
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
            {currentData.map((item, i) => (
              <div key={item.title} className="h-100">
                <ServiceCard item={item} index={i} />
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

        <div className="bento-grid d-none d-md-grid">
          {currentData.map((item, i) => (
            <ServiceCard key={item.title} item={item} index={i} />
          ))}
        </div>

        <div className="text-center problems-head">
          <h3 className="problems-title">Common Problems We Solve</h3>
          <p className="section-copy">
            We clean up legacy systems, speed up websites, automate admin
            processes, and scale organic brand authority.
          </p>
        </div>

        <div className="problems-grid">
          {PROBLEMS_DATA.map((item, i) => (
            <ServiceCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
