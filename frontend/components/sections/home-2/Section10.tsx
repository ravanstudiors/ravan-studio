import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_16_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);



const WHY_CHOOSE_US = [
  {
    num: "01",
    title: "One Studio. Full Spectrum.",
    text: "Software engineering and digital marketing, under one roof. No agency handoffs. No lost context. Just a single team accountable for your entire digital ecosystem.",
  },
  {
    num: "02",
    title: "Strategy Before Execution.",
    text: "Every project begins with a strategic audit. We map your competitive landscape, identify semantic gaps, and engineer solutions that compound value over time.",
  },
  {
    num: "03",
    title: "Full Transparency. Zero Surprises.",
    text: "Weekly reporting, live dashboards, and a dedicated project lead. You always know where your project stands and what's coming next.",
  },
  {
    num: "04",
    title: "We Measure What Matters.",
    text: "Our KPIs are tied to your business objectives — not vanity metrics. Revenue, qualified leads, organic visibility, and conversion rates. That's what we optimize for.",
  },
];

export default function Section10() {
    return (
      <div className="container-2200">
        <section className="rounded-5 mx-lg-3 mx-2 bg-neutral-50 overflow-hidden pb-lg-5">
          <div className="section-fix pt-120 pb-100">
            <div className="container">
              <div className="row g-5">
                <div className="col-lg-5 h-100">
                  <div className="section-title-pin h-100">
                    <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                      <span className="text-uppercase">
                        <span className="text-1">Why choose us?</span>
                        <span className="text-2">Why choose us?</span>
                      </span>
                      <i>
                        {ARROW_SVG}
                        {ARROW_SVG}
                      </i>
                    </span>
                    <h1 className="section-title fw-500 fz-ds-1 lh-1 mb-30 reveal-text">
                      <RevealText>Why Ravan Studio?</RevealText>
                    </h1>
                    <div
                      className="at-btn-group at_fade_anim"
                      data-delay=".4"
                      data-fade-from="bottom"
                      data-ease="bounce"
                    >
                      <Link className="at-btn-circle" href="/portfolio-1">
                        {ARROW_16_SVG}
                      </Link>
                      <Link className="at-btn z-index-1" href="/portfolio-1">
                        View latest projects
                      </Link>
                      <Link className="at-btn-circle" href="/portfolio-1">
                        {ARROW_16_SVG}
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-6 col-lg-7 ms-auto position-relative">
                  <div className="scroll-section vertical-section section scroll-active-item">
                    <div className="wrapper">
                      <div className="list" role="list">
                        {WHY_CHOOSE_US.map((item, index) => (
                          <div key={index} className="item">
                            <div
                              className="testimonial-cart-wrap style-2 p-md-5 p-4 h-100 d-flex flex-column"
                              style={{ minHeight: "450px" }}
                            >
                              <div className="rectangular" />

                              <div className="testimonial-bottom-wrap d-flex flex-column h-100">
                                {/* TOP (number + title) */}
                                <div>
                                  <p className="testimonial-content-text fz-font-3xl fw-400 lh-sm neutral-900 mb-10">
                                    [{item.num}]
                                  </p>

                                  <h4 className="fw-600 mb-20">{item.title}</h4>
                                </div>

                                {/* PUSH TEXT TO BOTTOM */}
                                <div className="mt-auto">
                                  <p className="testimonial-content-author-position m-0">
                                    {item.text}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
}
