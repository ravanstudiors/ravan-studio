import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";
import ServiceRowReveal from "./ServiceRowReveal";
import { FaReact, FaWordpress, FaPhp, FaPython } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { SiNodedotjs } from "react-icons/si";

// Home 4 Section 2 - What we offer / Services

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

const AVATARS = [
  <FaReact key="react" size={40} color="#61DBFB" title="React.js" />,
  <FaWordpress key="wordpress" size={40} color="#21759b" title="WordPress" />,
  <FaPhp key="php" size={40} color="#777bb4" title="PHP" />,
  <SiJavascript
    key="javascript"
    size={40}
    color="#f7df1e"
    title="JavaScript"
  />,
  <FaPython key="python" size={40} color="#3776ab" title="Python" />,
  <SiNodedotjs key="node" size={40} color="#3C873A" title="Node.js" />,
];

const QUOTE_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="27"
    height="27"
    viewBox="0 0 27 27"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M27 13.5V0H13.5H0V13.5V27H13.5L27 13.5ZM27 13.5H13.5V27L0 13.5L13.5 0L27 13.5Z"
      fill="currentColor"
    />
  </svg>
);

// const ICON_STRATEGY = (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="30"
//     height="30"
//     viewBox="0 0 30 30"
//     fill="none"
//   >
//     <path
//       d="M7.5 15C11.6421 15 15 11.6421 15 7.5C15 11.6412 18.3563 14.9984 22.4971 15C18.3563 15.0016 15 18.3588 15 22.5C15 18.3579 11.6421 15 7.5 15C3.35786 15 5.08894e-07 18.3579 3.27835e-07 22.5L0 30L7.5 30C11.6421 30 15 26.6421 15 22.5C15 26.6421 18.3579 30 22.5 30L30 30L30 22.5C30 18.3588 26.6437 15.0016 22.5029 15C26.6437 14.9984 30 11.6412 30 7.5L30 6.31805e-06L22.5 6.64589e-06C18.3579 6.82695e-06 15 3.35787 15 7.5C15 3.35787 11.6421 5.21315e-06 7.5 5.39421e-06L2.62268e-06 3.8147e-06L1.63918e-06 7.5C1.096e-06 11.6421 3.35786 15 7.5 15Z"
//       fill="currentColor"
//     />
//   </svg>
// );

// const ICON_DESIGN = (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="30"
//     height="30"
//     viewBox="0 0 30 30"
//     fill="none"
//   >
//     <path d="M15 0H30V15L15 0Z" fill="currentColor" />
//     <path
//       fillRule="evenodd"
//       clipRule="evenodd"
//       d="M15 15V0H7.5L0 7.5V15V30H15H22.5L30 22.5V15H15ZM15 15V30L0 15H15Z"
//       fill="currentColor"
//     />
//   </svg>
// );

// const ICON_NETWORK = (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="30"
//     height="30"
//     viewBox="0 0 30 30"
//     fill="none"
//   >
//     <path
//       fillRule="evenodd"
//       clipRule="evenodd"
//       d="M30 0L20 10L10 0L0 10V30L10 20L20 30L30 20V0ZM10 20V10H20V20H10Z"
//       fill="currentColor"
//     />
//   </svg>
// );

// const ICON_BUILD = (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="30"
//     height="30"
//     viewBox="0 0 30 30"
//     fill="none"
//   >
//     <path d="M10 10L20 0H30V10L20 20V10H10Z" fill="currentColor" />
//     <path d="M20 20H30V30H20V20Z" fill="currentColor" />
//     <path d="M10 10L0 20V30H10L20 20H10V10Z" fill="currentColor" />
//     <path d="M10 10H0V0H10V10Z" fill="currentColor" />
//   </svg>
// );
const SERVICES = [
  {
    num: "01",
    tone: "black" as const,
    title: "Web Application Development",
    description:
      "Scalable web products, from company websites to fully custom applications, built with no templates or shortcuts.",
    link: "/services/web-application-development",
  },
  {
    num: "02",
    tone: "grey" as const,
    title: "E-Commerce Solutions",
    description:
      "Conversion-focused stores and WooCommerce sites, built for speed, mobile and real sales growth.",
    link: "/services/ecommerce-solutions",
  },
  {
    num: "03",
    tone: "accent" as const,
    title: "Graphic Design",
    description:
      "Brand identities, UI/UX and visual systems that stay consistent across every platform.",
    link: "/services/graphic-design",
  },
  {
    num: "04",
    tone: "black" as const,
    title: "SEO & Optimization",
    description:
      "Entity-based SEO and technical optimization for long-term visibility and compounding growth.",
    link: "/services/seo-optimization",
  },
];

type HomeServiceCardProps = {
  num: string;
  tone: "black" | "grey" | "accent";
  title: string;
  description: string;
  link: string;
};

function HomeServiceCard({ num, tone, title, description, link }: HomeServiceCardProps) {
  return (
    <div className={`svc-tile svc-tile--${tone} svc-tile--${num}`}>
      <Link href={link} className="svc-tile__hit" aria-label={title} />
      <div className="svc-tile__top">
        <span className="svc-tile__num">{num}</span>
        <span className="svc-tile__arrow" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="svc-tile__body">
        <h6 className="svc-tile__title">{title}</h6>
        <p className="svc-tile__desc">{description}</p>
      </div>
    </div>
  );
}

export default function Section2() {
  return (
    <div className="bg-neutral-50">
      <section className="sec-2-home-4 portfolio-area pt-80 pb-80 fix">
        <style>{`
          .sec-2-home-4 .svc-row { align-items: flex-start; }
          .sec-2-home-4 .svc-tile {
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 250px;
            padding: 22px 24px 24px;
            border-radius: 30px;
            transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.45s;
          }
          .sec-2-home-4 .svc-tile--black { background: #0b0b0b; color: #fff; }
          .sec-2-home-4 .svc-tile--grey { background: #d9d9d9; color: #0b0b0b; }
          .sec-2-home-4 .svc-tile--accent { background: #f4af00; color: #0b0b0b; }
          [data-bs-theme="dark"] .sec-2-home-4 .svc-tile--black { background: #0b0b0b; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12); }

          .sec-2-home-4 .svc-tile__hit { position: absolute; inset: 0; z-index: 2; border-radius: inherit; }
          .sec-2-home-4 .svc-tile__top { display: flex; align-items: center; justify-content: space-between; }
          .sec-2-home-4 .svc-tile__num {
            display: inline-grid; place-items: center;
            width: 38px; height: 38px; border-radius: 50%;
            font-size: 13px; font-weight: 600;
            background: rgba(255, 255, 255, 0.16);
          }
          .sec-2-home-4 .svc-tile--grey .svc-tile__num, .sec-2-home-4 .svc-tile--accent .svc-tile__num { background: rgba(0, 0, 0, 0.14); }
          .sec-2-home-4 .svc-tile__arrow { display: inline-flex; transition: transform 0.35s; }
          .sec-2-home-4 .svc-tile:hover .svc-tile__arrow { transform: translate(3px, -3px); }

          .sec-2-home-4 .svc-tile__title { margin: 0 0 12px; font-size: 1.35rem; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: inherit; }
          .sec-2-home-4 .svc-tile__desc { margin: 0; font-size: 0.9rem; line-height: 1.5; color: inherit; opacity: 0.78; }

          @media (min-width: 992px) {
            .sec-2-home-4 .svc-tile { min-height: 290px; }
            .sec-2-home-4 .svc-tile--01 { margin-top: 24px; }
            .sec-2-home-4 .svc-tile--02 { transform: rotate(-4deg); }
            .sec-2-home-4 .svc-tile--03 { margin-top: 32px; transform: rotate(3deg); }
            .sec-2-home-4 .svc-tile--04 { margin-top: 0; }
            .sec-2-home-4 .svc-tile:hover { transform: translateY(-8px) rotate(0deg); box-shadow: 0 24px 40px rgba(0, 0, 0, 0.18); }
          }
          @media (max-width: 991.98px) {
            .sec-2-home-4 .svc-tile { min-height: 240px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .sec-2-home-4 .svc-tile, .sec-2-home-4 .svc-tile__arrow { transition: none; }
          }

          /* gentle fall-in on scroll */
          @media (min-width: 992px) {
            .sec-2-home-4 .svc-tile--02 { --rot: -4deg; }
            .sec-2-home-4 .svc-tile--03 { --rot: 3deg; }
          }
          .sec-2-home-4 .svc-row.is-armed:not(.is-in) .svc-tile { opacity: 0; }
          .sec-2-home-4 .svc-row.is-in .svc-tile {
            animation: svcFall 1.3s cubic-bezier(0.22, 1, 0.36, 1) backwards;
          }
          .sec-2-home-4 .svc-row.is-in .svc-tile--01 { animation-delay: 0s; }
          .sec-2-home-4 .svc-row.is-in .svc-tile--02 { animation-delay: 0.14s; }
          .sec-2-home-4 .svc-row.is-in .svc-tile--03 { animation-delay: 0.28s; }
          .sec-2-home-4 .svc-row.is-in .svc-tile--04 { animation-delay: 0.42s; }
          @keyframes svcFall {
            from { opacity: 0; transform: translateY(-90px) rotate(calc(var(--rot, 0deg) - 7deg)); }
            60% { opacity: 1; }
            to { opacity: 1; transform: translateY(0) rotate(var(--rot, 0deg)); }
          }
          @media (prefers-reduced-motion: reduce) {
            .sec-2-home-4 .svc-row.is-armed:not(.is-in) .svc-tile { opacity: 1; }
            .sec-2-home-4 .svc-row.is-in .svc-tile { animation: none; }
          }
        `}</style>
        <div className="container">
          <div className="row pb-20">
            <div className="col-lg-2 col-md-3">
              <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                <span className="text-uppercase">
                  <span className="text-1">what we offer</span>
                  <span className="text-2">what we offer</span>
                </span>
                <i>
                  {ARROW_SVG}
                  {ARROW_SVG}
                </i>
              </span>
              <div className="pt-40 ps-5 d-none d-md-block">
                <Image
                  src="/assets/imgs/pages/img-gemstone.webp"
                  alt="orisa"
                  width={80}
                  height={110}
                  className="portfolio-text"
                />
              </div>
            </div>
            <div className="col-lg-6 col-md-9">
              <h2 className="reveal-text lh-1">
                <RevealText>
                  Our Studio <br />
                  Services
                </RevealText>
              </h2>
            </div>
            <div className="col-lg-3 col-md-6 ms-auto mt-md-0 mt-4">
              <ul className="list-unstyled navigation-section-10 d-flex justify-content-center gap-3">
                {AVATARS.map((Icon, i) => (
                  <li key={i}>
                    <div className="icon-shape size-60 rounded-2 fix d-flex align-items-center justify-content-center">
                      {Icon}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="d-flex gap-3 pt-30">
                <div>{QUOTE_SVG}</div>
                <span className="neutral-900" style={{ maxWidth: "280px" }}>
                  From the first line of code to the first page-one ranking,
                  Ravan Studio covers the full digital spectrum. Explore a
                  selection of our services below — or view the complete
                  catalogue to see everything we do.
                </span>
              </div>
            </div>
          </div>

          <ServiceRowReveal className="row g-4 svc-row">
            {SERVICES.map((service) => (
              <div key={service.title} className="col-lg-3 col-md-6">
                <HomeServiceCard {...service} />
              </div>
            ))}
          </ServiceRowReveal>
        </div>
      </section>
    </div>
  );
}
