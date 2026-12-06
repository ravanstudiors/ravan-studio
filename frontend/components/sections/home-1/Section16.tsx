import Image from "next/image";
import RevealText from "@/components/effects/RevealText";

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

const STAR_ICON = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const RAVAN_REVIEWS = [
  {
    name: "Ali Raza",
    company: "SaaS Founder",
    text: "Ravan Studio turned our rough product idea into a clean, fast web app. The team understood the business goal first, then shaped the design, backend, and launch plan around it.",
    avatar: "/assets/imgs/template/avatar/avatar-1.webp",
  },
  {
    name: "Sara Khan",
    company: "Education Business Owner",
    text: "They rebuilt our WordPress site into something much easier to manage. The new structure feels professional, loads quickly, and gives our team more confidence online.",
    avatar: "/assets/imgs/template/avatar/avatar-2.webp",
  },
  {
    name: "Hassan Mehmood",
    company: "Operations Director",
    text: "What stood out was the clarity. Ravan Studio explained every step, kept the project moving, and delivered a dashboard that replaced several manual workflows.",
    avatar: "/assets/imgs/template/avatar/avatar-3.webp",
  },
  {
    name: "Ayesha Siddiqui",
    company: "Local Service Provider",
    text: "Our SEO and service pages finally match what customers are searching for. The copy, page structure, and technical setup all feel intentional and built for growth.",
    avatar: "/assets/imgs/template/avatar/avatar-4.webp",
  },
];

export default function TestimonialSection() {
  return (
    <section className="pt-120 pb-120 testimonial-section">
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-60">
          <div className="col-lg-8 text-center">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Reviews</span>
                <span className="text-2">Reviews</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h2 className="mb-0 fw-600 neutral-900 fz-font-4xl lh-base reveal-text">
              <RevealText>
                What Clients Say About
                <br />
                Ravan Studio
              </RevealText>
            </h2>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="row g-4 pt-5 mt-3">
          {RAVAN_REVIEWS.map((item, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="liquid-card w-100 h-100 d-flex flex-column justify-content-between position-relative px-4 pb-5 pt-0 mt-5 text-center">
                {/* Overlapping Avatar */}
                <div
                  className="position-absolute top-0 start-50 translate-middle"
                  style={{ width: "72px", height: "72px" }}
                >
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={72}
                    height={72}
                    className="rounded-circle object-fit-cover border border-neutral-0 shadow"
                  />
                </div>

                {/* Card Content */}
                <div style={{ paddingTop: "70px" }}>
                  <h5 className="fw-600 neutral-900 mb-1 fs-6 testimonial-name">
                    {item.name}
                  </h5>
                  <p className="neutral-500 mb-4 fz-font-sm testimonial-company">
                    {item.company}
                  </p>

                  <p className="neutral-700 mb-4 fz-font-md testimonial-text">
                    {item.text}
                  </p>

                  <div
                    className="d-flex justify-content-center gap-1 testimonial-stars"
                    aria-hidden="true"
                  >
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{STAR_ICON()}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
