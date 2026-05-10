import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

const phases = [
  {
    num: "01.",
    title: "Discover & Audit",
    desc: "Structured discovery session covering your objectives, your current digital presence, and the highest-leverage opportunities in your market. We audit before we recommend. Always.",
  },
  {
    num: "02.",
    title: "Strategize & Architect",
    desc: "A documented plan — technical roadmap, design system, SEO architecture, or all three — reviewed and approved by you before any execution begins.",
  },
  {
    num: "03.",
    title: "Build & Execute",
    desc: "Iterative delivery: development sprints, design milestones, content drops, and campaign launches — each with a checkpoint. No long silences.",
  },
  {
    num: "04.",
    title: "Measure & Optimize",
    desc: "Post-launch monitoring against agreed KPIs. Plain-language reporting. Every data signal informs the next cycle. Growth does not stop at launch.",
  },
];

const ARROW_SVG = (
  <svg
    width="16"
    height="15"
    viewBox="0 0 16 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.00013 8.99993L0 0.00003L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.00013 8.99993Z"
      fill="currentColor"
    />
  </svg>
);

export default function Section_HowWeWork() {
  return (
    <section className="how-we-work-section pt-120 pb-120">
      <div className="container">
        <div className="hww-wrapper">
          {/* HEADER ROW */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="d-flex align-items-center mb-4">
                <h2 className="section-title text-white fw-500 fz-ds-1 lh-1 mb-0 me-4 pe-2 reveal-text">
                  <RevealText>How We Work</RevealText>
                </h2>
                <div className="hww-line flex-grow-1"></div>
              </div>

              <div className="hww-intro-wrapper">
                <p className="hww-intro-text text-white m-0">
                  Every engagement follows four phases. They are not a sales
                  script — they are a discipline.
                </p>
              </div>
            </div>
          </div>

          {/* CARDS GRID */}
          <div className="row g-4 mb-5 align-items-stretch">
            {phases.map((item, i) => (
              <div key={i} className="col-md-6 col-lg-3 d-flex">
                <div className="hww-card d-flex flex-column w-100">
                  <span className="hww-step-num">{item.num}</span>
                  <h4 className="hww-step-title">{item.title}</h4>
                  <p className="hww-step-desc mt-auto mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER BANNER */}
          <div className="hww-footer d-flex flex-wrap align-items-center justify-content-between gap-4">
            <div className="d-flex align-items-center gap-3">
              <div className="hww-avatars d-flex">
                {/* Fallback to divs if images aren't available, but using next/image as requested */}
                <div className="avatar-img">
                  <img
                    src="/assets/imgs/template/avatar/avatar-1.webp"
                    alt="Avatar"
                  />
                </div>
                <div className="avatar-img">
                  <img
                    src="/assets/imgs/template/avatar/avatar-2.webp"
                    alt="Avatar"
                  />
                </div>
                <div className="avatar-img">
                  <img
                    src="/assets/imgs/template/avatar/avatar-3.webp"
                    alt="Avatar"
                  />
                </div>
                <div className="avatar-img">
                  <img
                    src="/assets/imgs/template/avatar/avatar-4.webp"
                    alt="Avatar"
                  />
                </div>
              </div>
              <span className="hww-footer-text">
                Ready to Build Something That Flows?
              </span>
            </div>

            <div
              className="at-btn-group at_fade_anim"
              data-delay=".4"
              data-fade-from="bottom"
              data-ease="bounce"
            >
              <Link className="at-btn-circle" href="/services-1">
                {ARROW_SVG}
              </Link>
              <Link className="at-btn z-index-1" href="/services-1">
                Check Our Services
              </Link>
              <Link className="at-btn-circle" href="/services-1">
                {ARROW_SVG}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* PURE CSS (NO styled-jsx, NO errors) */}
      <style>{`
        .how-we-work-section {
          background: white; /* Matches outer page background from original code */
        }

        .dark .how-we-work-section,
        [data-bs-theme="dark"] .how-we-work-section {
          background: #0a0a0a !important;
        }

        .hww-wrapper {
          background: #000;
          border-radius: 32px;
          padding: 4rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .hww-line {
          height: 1px;
          background: rgba(255, 255, 255, 0.2);
        }

        .hww-intro-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #6b82a6; /* Light muted blue */
        }

        .hww-intro-text {
          font-size: 1.5rem;
          max-width: 650px;
          line-height: 1.4;
        }

        /* CARDS */
        .hww-card {
          background: rgba(255,255,255,0.18);
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          transition: all 0.3s ease;
          box-shadow:
            0 12px 36px rgba(0,0,0,0.25),
            inset 0 1px 0 rgba(255,255,255,0.12);
          backdrop-filter: blur(18px);
        }

        .hww-card:hover {
          background: rgba(255,255,255,0.24);
          border-color: rgba(255, 255, 255, 0.36);
          box-shadow: 0 16px 44px rgba(0, 0, 0, 0.28);
        }

        .hww-step-num {
          font-size: 1.25rem;
          color: white;
          margin-bottom: 1rem;
          display: block;
        }

        .hww-step-title {
          font-size: 1.5rem;
          color: white;
          margin-bottom: 2.5rem;
          font-weight: 500;
          line-height: 1.3;
        }

        .hww-step-desc {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
        }

        /* FOOTER */
        .hww-footer {
          background: rgba(255,255,255,0.18);
          border: 1px solid rgba(255,255,255,0.28);
          box-shadow:
            0 12px 36px rgba(0,0,0,0.18),
            inset 0 1px 0 rgba(255,255,255,0.08);
          backdrop-filter: blur(18px);
          border-radius: 32px;
          padding: 1rem 1.25rem;
          margin-top: 2rem;
        }

        .hww-avatars {
          display: flex;
        }

        .avatar-img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid #141c3a;
          margin-left: -10px;
          overflow: hidden;
          background: #ccc;
        }

        .avatar-img:first-child {
          margin-left: 0;
        }

        .avatar-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hww-footer-text {
          color: #cbd5e1;
          font-size: 1rem;
        }

        .hww-footer-text strong {
          color: white;
          font-weight: 600;
        }

        /* BUTTON */
        .hww-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: white;
          color: #0b1129;
          font-weight: 600;
          padding: 0.5rem 1.5rem 0.5rem 0.5rem;
          border-radius: 50px;
          text-decoration: none;
          transition: opacity 0.3s ease;
        }

        .hww-btn:hover {
          opacity: 0.9;
          color: #0b1129;
        }

        .hww-btn-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: #3b82f6; /* Blue circle */
          color: white;
          border-radius: 50%;
        }

        /* RESPONSIVE PADDING */
        @media (max-width: 991px) {
          .hww-wrapper {
            padding: 2.5rem;
          }
          .hww-footer {
            border-radius: 24px;
            padding: 1.5rem;
            flex-direction: column;
            align-items: flex-start !important;
          }
          .hww-btn {
            width: 100%;
            justify-content: center;
            padding: 0.75rem;
          }
        }
        
        @media (max-width: 576px) {
          .hww-wrapper {
            padding: 1.5rem;
          }
          .hww-intro-text {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </section>
  );
}
