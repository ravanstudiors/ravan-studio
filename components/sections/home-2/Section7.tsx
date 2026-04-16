import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

const ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
            d="M5.00013 13.9999L5 5.00003L7 5L7.0001 11.9999L17.1719 12L13.2222 8.05027L14.6364 6.63606L21.0003 13L14.6364 19.364L13.2222 17.9497L17.1719 14L5.00013 13.9999Z"
            fill="currentColor"
        />
    </svg>
);

const EXTERNAL_ICON_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
        <path
            d="M10.0208 3.41421L1.41421 12.0208L0 10.6066L8.60659 2H1.02082V0H12.0208V11H10.0208V3.41421Z"
            fill="currentColor"
        />
    </svg>
);

const DIAMOND_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="83" height="83" viewBox="0 0 83 83" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M41.5 0H0L41.5 41.5H0L41.5 83H83L41.5 41.5H83L41.5 0Z"
            fill="currentColor"
        />
    </svg>
);

const AWARDS = [
  {
    href: "/portfolio/flowpay",
    date: "FinTech",
    img: "/assets/imgs/pages/img-40.webp",
    imgLg: "/assets/imgs/pages/img-40-lg.webp",
    title: "FlowPay — Payment Platform",
    excellence: "Custom payment gateway reducing checkout friction by 40%.",
    url: "View Case Study",
  },
  {
    href: "/portfolio/zara-organics",
    date: "Health & Wellness",
    img: "/assets/imgs/pages/img-41.webp",
    imgLg: "/assets/imgs/pages/img-41-lg.webp",
    title: "Zara Organics — Brand & SEO",
    excellence:
      "310% organic traffic growth in 6 months through semantic SEO restructuring.",
    url: "View Case Study",
  },
  {
    href: "/portfolio/brandwave",
    date: "Branding",
    img: "/assets/imgs/pages/img-42.webp",
    imgLg: "/assets/imgs/pages/img-42-lg.webp",
    title: "BrandWave — Identity System",
    excellence:
      "Complete brand identity system built for multi-channel consistency and recognition.",
    url: "View Case Study",
  },
  {
    href: "/portfolio/shopnova",
    date: "E-Commerce",
    img: "/assets/imgs/pages/img-43.webp",
    imgLg: "/assets/imgs/pages/img-43-lg.webp",
    title: "ShopNova — E-Commerce Platform",
    excellence:
      "Improved conversion rate by 55% through UX optimization and performance tuning.",
    url: "View Case Study",
  },
];

export default function Section7() {
  return (
    <section className="home-2-section-7 pt-120 pb-120">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <h1
              className="fw-500 fz-ds-1 mb-0"
              style={{
                maxWidth: "min(760px, 100%)",
                lineHeight: 1.08,
                wordBreak: "normal",
                overflowWrap: "normal",
              }}
            >
              Projects
            </h1>
          </div>

          <div className="col-xxl-3 col-lg-4 col-md-4 ms-auto d-flex justify-content-lg-end">
            <div
              className="at-btn-group at-btn-group-transparent at_fade_anim"
              data-delay=".5"
              data-fade-from="bottom"
              data-ease="bounce"
            >
              <Link className="at-btn-circle" href="/portfolio-2">
                {ARROW_SVG}
              </Link>
              <Link className="at-btn z-index-1" href="/portfolio-2">
                View All Projects
              </Link>
              <Link className="at-btn-circle" href="/portfolio-2">
                {ARROW_SVG}
              </Link>
            </div>
          </div>
        </div>

        {/* BODY TEXT */}
        <div className="row pt-80">
          <div className="col-12">
            <p
              className="mb-0"
              style={{
                maxWidth: "680px",
                lineHeight: 1.9,
              }}
            >
              A curated selection of software products, brand platforms, and
              marketing campaigns we have delivered for clients across
              industries. Each project is a case study in what happens when
              technology and strategy move together.
            </p>
          </div>
        </div>

        {/* PROJECT CARDS */}
        <div className="row pt-120">
          <div className="col-12">
            {AWARDS.map((project, index) => (
              <div
                key={index}
                className="card-award scroll-move-up"
                data-img-award={project.imgLg}
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-award-link"
                >
                  <span className="card-award-date">{project.date}</span>

                  <div className="card-award-content">
                    <div className="card-award-image">
                      <Image
                        src={project.img}
                        alt="Project"
                        width={120}
                        height={80}
                        className="w-100 h-100"
                      />
                    </div>

                    <h6 className="card-award-title mb-0">{project.title}</h6>
                  </div>

                  <h6 className="card-award-web-excellence mb-0">
                    {project.excellence}
                  </h6>

                  <div className="card-award-meta">
                    <span className="card-award-url fz-font-lg">
                      {project.url}
                    </span>
                  </div>

                  <div className="card-award-icon ms-auto">
                    {EXTERNAL_ICON_SVG}
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
