import Image from "next/image";
import Link from "next/link";
import OdometerCounter from "@/components/elements/OdometerCounter";
import RevealText from "@/components/effects/RevealText"

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const SERVICE_IMAGES = [
    "/assets/imgs/pages/img-5.webp",
    "/assets/imgs/pages/img-6.webp",
    "/assets/imgs/pages/img-7.webp",
    "/assets/imgs/pages/img-8.webp",
    "/assets/imgs/pages/img-9.webp",
    "/assets/imgs/pages/img-10.webp",
];

const SERVICES = [
  {
    num: "01",
    title: "Custom Software Development",
    text: "We architect and build web applications, mobile apps, APIs, and SaaS platforms tailored to your specific business logic. Our development process is iterative, transparent, and built for scale.",
    thumb: "/assets/imgs/pages/img-5-sm.webp",
  },
  {
    num: "02",
    title: "SEO & Content Strategy",
    text: "We build search visibility through semantic content architecture, technical SEO audits, and entity-based optimization strategies that compound over time.",
    thumb: "/assets/imgs/pages/img-6-sm.webp",
  },
  {
    num: "03",
    title: "Performance Marketing",
    text: "From paid search and social advertising to conversion rate optimization, we run data-driven campaigns that generate measurable ROI — not just impressions.",
    thumb: "/assets/imgs/pages/img-7-sm.webp",
  },
  {
    num: "04",
    title: "UI/UX Design & Brand Identity",
    text: "Design is the silent salesperson. We craft intuitive user interfaces and cohesive brand identities that convert visitors into customers and customers into advocates.",
    thumb: "/assets/imgs/pages/img-8-sm.webp",
  },
  {
    num: "05",
    title: "E-Commerce Development & Optimization",
    text: "We build and optimize e-commerce platforms that are fast, scalable, and conversion-optimized — from Shopify customization to fully custom storefronts.",
    thumb: "/assets/imgs/pages/img-9-sm.webp",
  },
];

export default function Section4() {
    return (
      <div className="at-service-area at-panel-pin-area pt-120">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="at-service-subtitle-wrap at-about-border mb-50">
                {/* Top label */}
                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0 d-inline-block">
                  <span className="text-uppercase">
                    <span className="text-1">WHAT WE DO</span>
                    <span className="text-2">WHAT WE DO</span>
                  </span>
                  <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                  </i>
                </span>

                {/* Heading */}
                <h4 className="at-section-title reveal-text mb-20 text-start">
                  <RevealText>
                    End-to-End Digital Services,
                    <br className="d-xxl-block d-lg-none d-none" />Engineered
                    for Growth.
                  </RevealText>
                </h4>

                {/* Paragraph */}
                <p
                  className="text-black mb-0 text-start"
                  style={{ maxWidth: "600px" }}
                >
                  From the first line of code to the last click of a campaign,
                  Ravan Studio operates as a unified digital partner. We don't
                  separate technology from marketing — because your audience
                  doesn't either.
                </p>
              </div>
            </div>
            <div className="col-xxl-4 col-lg-4 col-xl-4 mb-40">
              <div className="at-service-content mr-60 mt-20">
                <div className="at-service-sales-wrap at-panel-pin fix p-relative">
                  <div className="at-service-img-wrapper image-container">
                    {SERVICE_IMAGES.map((src, i) => (
                      <div key={i} className="hover-image">
                        <Image
                          className="thumb"
                          src={src}
                          alt="Service Image"
                          width={800}
                          height={600}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-7 ms-auto col-lg-8 col-xl-8 mb-40">
              <div className="at-service-list-wrap">
                {SERVICES.map((s) => (
                  <Link key={s.num} href="/services-details">
                    <div className="at-service-item service-item">
                      <div className="count">
                        <span className="number">[{s.num}]</span>
                      </div>
                      <div className="content">
                        <h1 className="title">{s.title}</h1>
                        <p className="text">{s.text}</p>
                      </div>
                      <div className="thumb anim-zoomin">
                        <Image
                          src={s.thumb}
                          alt="orisa"
                          width={200}
                          height={200}
                        />
                      </div>
                    </div>
                  </Link>
                ))}
                <div className="at-service-btn pt-30">
                  <Link className="at-btn" href="/contact-1">
                    <span>
                      <span className="text-1">Our Services</span>
                      <span className="text-2">Our Services</span>
                    </span>
                    <i>
                      {ARROW_SVG}
                      {ARROW_SVG}
                    </i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}
