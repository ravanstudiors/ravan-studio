import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

// Services details Section 1 - Hero (breadcrumb + title + tags + description)

const ARROW_RIGHT_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M12.1716 8.77815L8.55964e-06 8.77816L1.47897e-06 6.77817L12.1716 6.77816L6.80761 1.41421L8.22183 3.37371e-08L16 7.77815L8.22181 15.5563L6.80759 14.1421L12.1716 8.77815Z"
      fill="currentColor"
    />
  </svg>
);

const LINK_ARROW_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="9"
    height="10"
    viewBox="0 0 9 10"
    fill="none"
  >
    <path
      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
      fill="currentColor"
    />
  </svg>
);

const ARROW_ICON = (
  <>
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
  </>
);

const HERO_LINKS = [
  { label: "Market Insight", href: "#" },
  { label: "User Research", href: "#" },
  { label: "AI Strategy", href: "#" },
  { label: "Data-Driven Thinking", href: "#" },
];

export default function Section1() {
  return (
    <section className="sec-1-services-details overflow-hidden pt-150">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-12 pt-lg-0 pt-100">
            <div className="d-flex align-items-center gap-2 mb-2">
              <i className="icon-arrow-right">{ARROW_RIGHT_SVG}</i>
              <span className="text-uppercase neutral-900 fw-600">
                <span className="text-1">
                  <Link href="/services">services /</Link>
                </span>
                <span className="text-1 neutral-500">
                  {" "}
                  Backend & System Development
                </span>
              </span>
            </div>
            <h1 className="section-title fw-600 reveal-text mb-30">
              <RevealText>Backend Systems &amp; APIs</RevealText>
              <br />
              <RevealText>That Actually Work</RevealText>
            </h1>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-6 d-flex flex-column justify-content-between">
            <p className="fw-600 text-1 neutral-500 mb-10">
              Reliable systems your business runs on — built to last and easy to
              extend.
            </p>

            <div className="d-flex flex-wrap gap-3 at_fade_anim">
              <Link className="at-btn z-index-1" href="/contact">
                <span>
                  <span className="text-1">Talk to Our Team</span>
                  <span className="text-2">Talk to Our Team</span>
                </span>
                <i className="icon-arrow-right">{ARROW_ICON}</i>
              </Link>
              <Link className="at-btn z-index-1" href="/portfolio">
                <span>
                  <span className="text-1">See Our Work</span>
                  <span className="text-2">See Our Work</span>
                </span>
                <i className="icon-arrow-right">{ARROW_ICON}</i>
              </Link>
            </div>
          </div>

          <div className="col-lg-6">
            <p className="fw-600 reveal-text mb-0" style={{ fontSize: "25px" }}>
              <RevealText>
                The most important software in any business is the software no
                customer ever sees. We build the systems underneath your product
                — APIs, dashboards, authentication flows, and data platforms —
                with clarity, security, and maintainability as non-negotiables.
              </RevealText>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
