import Link from "next/link";
import HeroDarkNav from "./HeroDarkNav";
import "./hero-dark.css";

const SERVICES = [
  { label: "Web Development", href: "/services/web-application-development" },
  { label: "WooCommerce", href: "/services/ecommerce-solutions" },
  { label: "Brand Design", href: "/services/graphic-design" },
  { label: "SEO Strategy", href: "/services/seo-optimization" },
];

const ARROW = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Original artwork: Ravan's own mark as glossy 3D-style blocks (pure SVG, no image weight). */
function Mark() {
  return (
    <svg className="hd-mark" viewBox="-4 -4 48 48" role="img" aria-label="Ravan Studio mark">
      <defs>
        <linearGradient id="hdA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#f1ede4" />
          <stop offset="1" stopColor="#a39a86" />
        </linearGradient>
        <linearGradient id="hdB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="0.5" stopColor="#f4af00" />
          <stop offset="1" stopColor="#8a5a00" />
        </linearGradient>
        <linearGradient id="hdEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <pattern id="hdDots" width="1.1" height="1.1" patternUnits="userSpaceOnUse">
          <circle cx="0.55" cy="0.55" r="0.22" fill="#2a2208" fillOpacity="0.28" />
        </pattern>
      </defs>
      <g className="hd-mark-shadow">
        <ellipse cx="22" cy="46" rx="16" ry="1.6" fill="#f4af00" fillOpacity="0.35" />
      </g>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V1.90735e-06L30 0L40 10L30 20ZM20 10V20H10L20 10Z"
        fill="url(#hdA)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V1.90735e-06L30 0L40 10L30 20ZM20 10V20H10L20 10Z"
        fill="url(#hdDots)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V1.90735e-06L30 0L40 10L30 20ZM20 10V20H10L20 10Z"
        fill="none"
        stroke="url(#hdEdge)"
        strokeWidth="0.5"
      />
      <path d="M30 20H40V40H30L20 30L30 20Z" fill="url(#hdB)" />
      <path d="M30 20H40V40H30L20 30L30 20Z" fill="none" stroke="url(#hdEdge)" strokeWidth="0.5" />
    </svg>
  );
}

export default function HeroDark() {
  return (
    <div className="hd-outer">
      <section className="hd-frame">
        <HeroDarkNav />

        <div className="hd-body">
          <div className="hd-copy">
            <span className="hd-badge">
              <b>Ravan</b>
              <span>Web development · Design · SEO</span>
            </span>

            <h1 className="hd-title">Web Development, Design &amp; SEO Studio.</h1>

            <p className="hd-text">
              We build web applications, WordPress sites, WooCommerce stores, and brand
              identities, then grow them through SEO that compounds. One studio, every
              discipline, measurable results.
            </p>
          </div>

          <div className="hd-art" aria-hidden={false}>
            <div className="hd-glow" />
            <Mark />
          </div>
        </div>

        <div className="hd-bottom">
          <div className="hd-ctas">
            <Link href="/contact" className="hd-pill hd-pill-grad">
              <span>Book a discovery call</span>
              <i>{ARROW}</i>
            </Link>
            <Link href="/services" className="hd-pill hd-pill-ghost">
              Explore services
            </Link>
          </div>

          <ul className="hd-chips">
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href}>{s.label}</Link>
              </li>
            ))}
          </ul>

          <a href="#hd-next" className="hd-down" aria-label="Scroll down">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 2.5V13M8 13L3.5 8.5M8 13L12.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>
      <div id="hd-next" />
    </div>
  );
}
