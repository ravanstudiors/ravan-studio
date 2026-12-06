import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";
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
// Web Application Development — laptop with code
const ICON_STRATEGY = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 640 512"
    fill="none"
  >
    <path
      d="M392.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm80.6 120.1c-12.5 12.5-12.5 32.8 0 45.3L562.7 256l-89.4 89.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-112-112c-12.5-12.5-32.8-12.5-45.3 0zm-306.7 0c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l112 112c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256l89.4-89.4c12.5-12.5 12.5-32.8 0-45.3z"
      fill="currentColor"
    />
  </svg>
);

// E-Commerce — shopping cart
const ICON_DESIGN = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 576 512"
    fill="none"
  >
    <path
      d="M0 24C0 10.7 10.7 0 24 0H69.5c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3H170.7l5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5H488c13.3 0 24 10.7 24 24s-10.7 24-24 24H199.7c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5H24C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"
      fill="currentColor"
    />
  </svg>
);

// Graphic Design — palette
const ICON_NETWORK = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 512 512"
    fill="none"
  >
    <path
      d="M469.3 19.3l23.4 23.4c25 25 25 65.5 0 90.5l-56.4 56.4L322.3 75.7l56.4-56.4c25-25 65.5-25 90.5 0zM44.9 353.2L299.7 98.3 413.7 212.3 158.8 467.1c-6.7 6.7-15.1 11.6-24.2 14.2l-104 29.7c-8.4 2.4-17.4 .1-23.6-6.1s-8.5-15.2-6.1-23.6l29.7-104c2.6-9.2 7.5-17.5 14.2-24.2zM249.4 103.4L103.4 249.4 16 161.9c-18.7-18.7-18.7-49.1 0-67.9L94.1 16c18.7-18.7 49.1-18.7 67.9 0l19.8 19.8c-.3 .3-.7 .6-1 .9l-64 64c-6.2 6.2-6.2 16.4 0 22.6s16.4 6.2 22.6 0l64-64c.3-.3 .6-.7 .9-1l45.1 45.1zM408.6 262.6l45.1 45.1c-.3 .3-.7 .6-1 .9l-64 64c-6.2 6.2-6.2 16.4 0 22.6s16.4 6.2 22.6 0l64-64c.3-.3 .6-.7 .9-1L496 350.1c18.7 18.7 18.7 49.1 0 67.9L417.9 496c-18.7 18.7-49.1 18.7-67.9 0l-87.4-87.4L408.6 262.6z"
      fill="currentColor"
    />
  </svg>
);
// SEO & Optimization — magnifying glass with chart
const ICON_BUILD = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 512 512"
    fill="none"
  >
    <path
      d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288zm16-240v50.7l36.4 21.8c7.6 4.6 10.1 14.4 5.5 22s-14.4 10.1-22 5.5l-44-26.4c-4.9-2.9-7.9-8.2-7.9-13.9V112c0-8.8 7.2-16 16-16s16 7.2 16 16z"
      fill="currentColor"
    />
  </svg>
);
const SERVICES = [
  {
    background: "/assets/imgs/pages/homepage/img-76.webp",
    icon: ICON_STRATEGY,
    title: "Web Application Development",
    description:
      "We build scalable web products—from company websites to fully custom applications—architected from the ground up with no templates or shortcuts.",
    link: "/services/web-application-development",
    placement: "bottom" as const,
    backgroundPosition: "center center",
  },
  {
    background: "/assets/imgs/pages/homepage/img-77.webp",
    icon: ICON_DESIGN,
    title: "E-Commerce Solutions",
    description:
      "Conversion-focused e-commerce websites and WooCommerce stores, built for speed, mobile performance, and real sales growth.",
    link: "/services/ecommerce-solutions",
    placement: "top" as const,
    backgroundPosition: "center top",
  },
  {
    background: "/assets/imgs/pages/homepage/img-78-2.webp",
    icon: ICON_NETWORK,
    title: "Graphic Design",
    description:
      "Brand identities, UI/UX, and visual systems designed to capture attention and stay consistent across every platform.",
    link: "/services/graphic-design",
    placement: "bottom" as const,
    backgroundPosition: "center top",
  },
  {
    background: "/assets/imgs/pages/homepage/img-79.webp",
    icon: ICON_BUILD,
    title: "SEO & Optimization",
    description:
      "Entity-based SEO and technical optimization focused on long-term visibility, authority, and compounding growth.",
    link: "/services/seo-optimization",
    placement: "top" as const,
    backgroundPosition: "center center",
  },
];

type HomeServiceCardProps = {
  background: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  placement: "top" | "bottom";
  backgroundPosition?: string;
};

function HomeServiceCard({
  background,
  icon,
  title,
  description,
  link,
  placement,
  backgroundPosition = "center center",
}: HomeServiceCardProps) {
  return (
    <div
      className={`at-service-card home-service-card home-service-card--${placement} rounded-4 overflow-hidden p-relative`}
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition,
      }}
    >
      <div className="home-service-card__scrim" aria-hidden="true" />
      <Link href={link} className="home-service-card__hit" aria-label={title} />
      <div className="home-service-card__content text-white">
        <div className="home-service-card__icon">{icon}</div>
        <h6 className="home-service-card__title">
          <Link href={link}>{title}</Link>
        </h6>
        <p className="home-service-card__desc">{description}</p>
      </div>
    </div>
  );
}

export default function Section2() {
  return (
    <div className="bg-neutral-50">
      <section className="sec-2-home-4 portfolio-area pt-80 pb-80 fix">
        <style>{`
          .sec-2-home-4 .home-service-card {
            margin-top: 0;
            display: flex;
            flex-direction: column;
          }

          .sec-2-home-4 .home-service-card--bottom {
            justify-content: flex-end;
          }

          .sec-2-home-4 .home-service-card--top {
            justify-content: flex-start;
          }

          .sec-2-home-4 .home-service-card--bottom .home-service-card__scrim {
            background: linear-gradient(
              180deg,
              rgba(0, 0, 0, 0.05) 0%,
              rgba(0, 0, 0, 0.18) 38%,
              rgba(0, 0, 0, 0.72) 72%,
              rgba(0, 0, 0, 0.88) 100%
            );
          }

          .sec-2-home-4 .home-service-card--top .home-service-card__scrim {
            background: linear-gradient(
              180deg,
              rgba(0, 0, 0, 0.88) 0%,
              rgba(0, 0, 0, 0.72) 28%,
              rgba(0, 0, 0, 0.18) 62%,
              rgba(0, 0, 0, 0.05) 100%
            );
          }

          .sec-2-home-4 .home-service-card__hit {
            position: absolute;
            inset: 0;
            z-index: 2;
          }

          .sec-2-home-4 .home-service-card__scrim {
            position: absolute;
            inset: 0;
            z-index: 1;
            pointer-events: none;
          }

          .sec-2-home-4 .home-service-card__content {
            position: relative;
            z-index: 3;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            max-width: 100%;
          }

          .sec-2-home-4 .home-service-card--bottom .home-service-card__content {
            padding: 1rem 1.25rem 1.5rem;
          }

          .sec-2-home-4 .home-service-card--top .home-service-card__content {
            padding: 1.5rem 1.25rem 1rem;
          }

          .sec-2-home-4 .home-service-card__icon {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            min-height: 30px;
            line-height: 0;
          }

          .sec-2-home-4 .home-service-card__title {
            margin: 0;
            font-size: 1.05rem;
            font-weight: 600;
            line-height: 1.35;
            color: #fff;
          }

          .sec-2-home-4 .home-service-card__title a {
            color: inherit;
            text-decoration: none;
          }

          .sec-2-home-4 .home-service-card__icon {
            color: #fff;
          }

          .sec-2-home-4 .home-service-card__desc {
            margin: 0;
            font-size: 0.875rem;
            line-height: 1.55;
            color: rgba(255, 255, 255, 0.92);
          }

          @media (min-width: 992px) {
            .sec-2-home-4 .home-service-card--top {
              margin-top: 100px;
            }

            .sec-2-home-4 .home-service-card__content {
              gap: 0.875rem;
            }

            .sec-2-home-4 .home-service-card--bottom .home-service-card__content {
              padding: 1.25rem 1.5rem 1.75rem;
            }

            .sec-2-home-4 .home-service-card--top .home-service-card__content {
              padding: 1.75rem 1.5rem 1.25rem;
            }

            .sec-2-home-4 .home-service-card__title {
              font-size: 1.125rem;
            }

            .sec-2-home-4 .home-service-card__desc {
              font-size: 0.9rem;
            }
          }

          @media (max-width: 767.98px) {
            .sec-2-home-4 .home-service-card {
              min-height: 360px;
            }

            .sec-2-home-4 .home-service-card--top {
              margin-top: 0;
            }

            .sec-2-home-4 .home-service-card__content {
              gap: 0.625rem;
            }

            .sec-2-home-4 .home-service-card--bottom .home-service-card__content {
              padding: 0.875rem 1.125rem 1.25rem;
            }

            .sec-2-home-4 .home-service-card--top .home-service-card__content {
              padding: 1.25rem 1.125rem 0.875rem;
            }

            .sec-2-home-4 .home-service-card__title {
              font-size: 1rem;
            }

            .sec-2-home-4 .home-service-card__desc {
              font-size: 0.8125rem;
              line-height: 1.5;
            }
          }
        `}</style>
        <div className="container">
          <div className="row pb-60">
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
                  Our Agency <br />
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

          <div className="row g-3">
            {SERVICES.map((service) => (
              <div key={service.title} className="col-lg-3 col-md-6">
                <HomeServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
