import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

const ARROW_CIRCLE = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="15"
    viewBox="0 0 16 15"
    fill="none"
  >
    <path
      d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
      fill="currentColor"
    />
  </svg>
);

const cards = [
  {
    num: "01",
    title: "One team. One invoice. Total accountability.",
    desc: "You never translate between a developer and a marketer again.",
  },
  {
    num: "02",
    title: "We start with discovery, not execution.",
    desc: "If you want to skip the audit and go straight to building, we are not the right fit — and we will tell you that.",
  },
  {
    num: "03",
    title: "You get the core team on your project.",
    desc: "Not account managers and subcontractors. The four people you meet are the four people who do the work.",
  },
  {
    num: "04",
    title: "Our reporting is tied to your business metrics.",
    desc: "If something is not working, you will know before the budget is gone.",
  },
];

export default function Section_WhyChooseRavan() {
  return (
    <section className="why-section pt-120 pb-120">
      <div className="container">
        <div className="row g-5 align-items-stretch">
          {/* LEFT */}
          <div className="col-lg-6 d-flex flex-column">
            <h2 className="section-title fw-500 fz-ds-1 lh-1 mb-4 reveal-text">
              <RevealText>Why Clients Choose Ravan Studio</RevealText>
            </h2>

            <p className="mb-4 intro-text">
              There is no shortage of agencies. This is our honest answer to the
              question of why us.
            </p>

            <div
              className="mt-auto rounded-4 overflow-hidden"
              style={{ height: "280px" }}
            >
              <Image
                // src="/assets/imgs/pages/bg-img-4.webp"
                // src="/assets/imgs/pages/img-4.jpeg"
                src="/assets/imgs/pages/aboutpage/image-2.webp"
                alt="Why choose us"
                width={900}
                height={600}
                className="w-100 h-100"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-6 d-flex">
            <div className="row g-4 w-100 align-items-stretch">
              {cards.map((item, i) => (
                <div key={i} className="col-md-6 d-flex">
                  <div className="liquid-card">
                    <h5>{item.num}</h5>
                    <p className="liquid-card-text">
                      {item.title}
                      <br />
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

              <div className="col-12 d-flex">
                <div className="liquid-card">
                  <h5>05</h5>
                  <p className="liquid-card-text">
                    We have worked across six industries and seven service
                    disciplines.
                    <br />
                    We know what good looks like — and what expensive mistakes
                    look like.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PURE CSS (NO styled-jsx, NO errors) */}
      <style>{`
        .why-section {
          background: white;
          color: black;
        }

        .dark .why-section,
        [data-bs-theme="dark"] .why-section {
          background: #0a0a0a !important;
          color: white !important;
        }

        .intro-text {
          color: rgba(0,0,0,0.75);
        }

        .dark .intro-text,
        [data-bs-theme="dark"] .intro-text {
          color: rgba(255,255,255,0.7);
        }

        /* LIQUID CARD */
        .liquid-card {
          width: 100%;
          padding: 1.5rem;
          border-radius: 28px;
          backdrop-filter: blur(14px);

          background: rgba(255,255,255,0.55);
          border: 1px solid rgba(0,0,0,0.08);

          box-shadow:
            0 8px 30px rgba(0,0,0,0.06),
            inset 0 1px 0 rgba(255,255,255,0.7);
        }

        .dark .liquid-card,
        [data-bs-theme="dark"] .liquid-card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);

          box-shadow:
            0 10px 40px rgba(0,0,0,0.6),
            inset 0 1px 0 rgba(255,255,255,0.08);
        }

        .liquid-card h5 {
          margin-bottom: 10px;
        }

        .liquid-card .liquid-card-text {
          font-size: 0.95rem;
          line-height: 1.8;
          margin-top: 0.75rem;
          color: rgba(0,0,0,0.75);
        }

        .dark .liquid-card .liquid-card-text,
        [data-bs-theme="dark"] .liquid-card .liquid-card-text {
          color: rgba(255,255,255,0.85);
        }
      `}</style>
    </section>
  );
}
