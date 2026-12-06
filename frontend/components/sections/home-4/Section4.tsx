import Link from "next/link";
import PortfolioCard3, {
  type PortfolioCard3Props,
} from "@/components/cards/PortfolioCard3";
import RevealText from "@/components/effects/RevealText";

// Home 4 Section 4 - Case Studies + Upcoming Guides

const ARROW_SVG = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 0 9.9375 0L3.1875 0C2.77329 0 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5V0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const ARROW_CIRCLE = (
  <svg width="16" height="15" viewBox="0 0 16 15" fill="none">
    <path
      d="M0 9L0 0H2V7H12.17L8.22 3.05L9.63 1.63L16 8L9.63 14.36L8.22 12.95L12.17 9H0Z"
      fill="currentColor"
    />
  </svg>
);

const PLUS_ICON = (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const PLAY_ICON = (
  <svg width="35" height="44" viewBox="0 0 35 44" fill="none">
    <path
      d="M0 5.72V38.28C0 40.76 2.76 42.27 4.9 40.92L30.8 24.64C31.25 24.35 31.88 23.5 31.88 21.98C31.88 20.46 31.25 19.6 30.8 19.32L4.9 3.08C2.76 1.73 0 3.23 0 5.72Z"
      fill="#FEFEFE"
    />
  </svg>
);

const HOURGLASS_ICON = (
  <svg
    width="35"
    height="35"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18 2H6C5.44772 2 5 2.44772 5 3C5 3.55228 5.44772 4 6 4H7V7.11422C7 8.13452 7.38793 9.11663 8.08743 9.85827L10.5923 12.5152L8.08743 15.1417C7.38793 15.8834 7 16.8655 7 17.8858V21H6C5.44772 21 5 21.4477 5 22C5 22.5523 5.44772 23 6 23H18C18.5523 23 19 22.5523 19 22C19 21.4477 18.5523 21 18 21H17V17.8858C17 16.8655 16.6121 15.8834 15.9126 15.1417L13.4077 12.5152L15.9126 9.85827C16.6121 9.11663 17 8.13452 17 7.11422V4H18C18.5523 4 19 3.55228 19 3C19 2.44772 18.5523 2 18 2ZM15 7.11422C15 7.59254 14.818 8.05391 14.4901 8.40191L12 11.0428L9.50987 8.40191C9.18201 8.05391 9 7.59254 9 7.11422V4H15V7.11422ZM12 13.9876L14.4901 16.6285C14.818 16.9765 15 17.4379 15 17.9162V21H9V17.9162C9 17.4379 9.18201 16.9765 9.50987 16.6285L12 13.9876Z"
      fill="currentColor"
    />
  </svg>
);

const FEATURED_TAGS = ["Claude Skills", "AI Systems", "Guides", "Workflows"];

const PORTFOLIO_CARDS = [
  {
    classList: "col-lg-6",
    link: "/resources-detail-pages",
    img: "/assets/imgs/pages/img-30.webp",
    title: "Build Your First Claude Skill",
    metricPrefix: "",
    metricValue: "PDF",
    metricLabel: "Free Guide",
    tags: ["Claude Skills", "Guide", "Free", "New"],
  },
  {
    classList: "col-lg-6",
    link: "#",
    img: "/assets/imgs/pages/img-88.webp",
    title: "Claude Code for Free: NVIDIA NIM",
    metricPrefix: "",
    metricValue: "PDF",
    metricLabel: "Free Guide",
    tags: ["NVIDIA NIM", "Setup", "Guide", "Free"],
  },
  {
    classList: "col-lg-6",
    link: "#",
    img: "/assets/imgs/pages/img-76.webp",
    title: "CLAUDE.md: Better AI Code Quality",
    metricPrefix: "",
    metricValue: "PDF",
    metricLabel: "Free Guide",
    tags: ["Claude Code", "Workflow", "Quality", "Guide"],
  },
  {
    classList: "col-lg-6",
    link: "#",
    img: "/assets/imgs/pages/img-45.webp",
    title: "Claude Design: Build Visuals With AI",
    metricPrefix: "",
    metricValue: "PDF",
    metricLabel: "Free Guide",
    tags: ["Design", "AI", "Prototyping", "Guide"],
  },
  {
    classList: "col-lg-6",
    link: "#",
    img: "/assets/imgs/pages/img-57.webp",
    title: "Claude Styles: Set Your Voice Once",
    metricPrefix: "",
    metricValue: "PDF",
    metricLabel: "Free Guide",
    tags: ["Styles", "Writing", "AI", "Guide"],
  },
  {
    classList: "col-lg-6",
    link: "#",
    img: "/assets/imgs/pages/img-39.webp",
    title: "SEO SOPs & Digital Frameworks",
    metricPrefix: "",
    metricValue: "SOP",
    metricLabel: "Premium",
    tags: ["SEO", "Frameworks", "Ecommerce", "Systems"],
  },
];

type Section4Props = {
  /** When provided, replaces the demo grid (e.g. live CMS resources). */
  resourceCards?: PortfolioCard3Props[];
  /** “View all” target (defaults to Resources index). */
  viewAllHref?: string;
  /** Optional copy shown when backend returns no resource cards. */
  emptyStateMessage?: string;
};

export default function Section4({
  resourceCards,
  viewAllHref = "/resources",
  emptyStateMessage = "No resources are available right now.",
}: Section4Props) {
  const usingLiveData = Array.isArray(resourceCards);
  const cards = usingLiveData ? resourceCards : PORTFOLIO_CARDS;
  const isEmptyLiveState = usingLiveData && cards.length === 0;

  return (
    <div className="container-2200 pt-30">
      <section className="sec-4-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0 border-100">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-xxl-6 col-lg-6">
              <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                <span>
                  <span className="text-1">RESOURCES</span>
                  <span className="text-2">RESOURCES</span>
                </span>
                <i>
                  {ARROW_SVG}
                  {ARROW_SVG}
                </i>
              </span>
              <h2 className="reveal-text mb-0">
                <RevealText>TECHNICAL ASSETS</RevealText>
              </h2>
            </div>

            <div className="ms-auto col-auto">
              <div className="at-btn-group at_fade_anim" data-delay=".4">
                <Link className="at-btn-circle" href={viewAllHref}>
                  {ARROW_SVG}
                </Link>

                <Link className="at-btn z-index-1" href={viewAllHref}>
                  View All Resources
                </Link>

                <Link className="at-btn-circle" href={viewAllHref}>
                  {ARROW_SVG}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container pt-70">
          {isEmptyLiveState ? (
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center">
                <p
                  className="neutral-500 mb-0"
                  style={{ fontSize: "1.05rem", lineHeight: "1.7" }}
                >
                  {emptyStateMessage}
                </p>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {cards.map((card) => (
                <PortfolioCard3 key={card.link} {...card} />
              ))}
            </div>
          )}
        </div>

        {/* Centered Upcoming Guides Section */}
        <div className="container pt-120 pb-40">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center d-flex flex-column align-items-center">
              {/* Science Icon Box */}
              <div
                className="d-flex justify-content-center align-items-center mb-4 border rounded-3"
                style={{
                  width: "70px",
                  height: "70px",
                  color: "#ffffff",
                  backgroundColor: "#1A1A1A",
                }}
              >
                {HOURGLASS_ICON}
              </div>

              {/* Title */}
              <h3 className="reveal-text mb-3">
                <RevealText>MORE GUIDES COMING SOON</RevealText>
              </h3>

              {/* Description Text */}
              <p
                className="neutral-500 mb-5"
                style={{
                  maxWidth: "650px",
                  fontSize: "1.1rem",
                  lineHeight: "1.6",
                }}
              >
                New guides covering Claude Projects and SEO Quick Tips are
                currently in production. Subscribe below to get notified when
                they go live.
              </p>

              {/* Non-clickable Tags / Design Containers */}
              {/* <div className="d-flex flex-wrap gap-3 justify-content-center">
                <div className="border rounded-pill px-4 py-2">
                  <span
                    className="neutral-500 text-uppercase fw-600"
                    style={{ fontSize: "13px", letterSpacing: "0.5px" }}
                  >
                    Claude Projects
                  </span>
                </div>
                <div className="border rounded-pill px-4 py-2">
                  <span
                    className="neutral-500 text-uppercase fw-600"
                    style={{ fontSize: "13px", letterSpacing: "0.5px" }}
                  >
                    SEO Quick Tips
                  </span>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
