import Image from "next/image";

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

const DECO_SVG_1 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="57"
    height="91"
    viewBox="0 0 57 91"
    fill="none"
  >
    <path
      opacity="0.1"
      d="M0 0L56.4024 33.572V90.336L0 56.46V0Z"
      fill="#515151"
    />
  </svg>
);

const DECO_SVG_2 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="113"
    height="68"
    viewBox="0 0 113 68"
    fill="none"
  >
    <path
      opacity="0.3"
      d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z"
      fill="#515151"
    />
  </svg>
);

const DECO_SVG_3 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="57"
    height="91"
    viewBox="0 0 57 91"
    fill="none"
  >
    <path
      opacity="0.2"
      d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z"
      fill="#515151"
    />
  </svg>
);

export default function Section7() {
  return (
    <div className="container-2200">
      {/* at-sec7-area-start */}
      <section className="at-sec7-area pt-120 pb-120 bg-neutral-50 rounded-5 mx-lg-3 mx-2 mt-10">
        <div className="container">
          <div className="row align-items-end">
            <div className="col-xxl-8 col-xl-12">
              <div className="at-about-title-wrap mb-30">
                <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                  <span className="text-uppercase">
                    <span className="text-1">WHY CHOOSE US</span>
                    <span className="text-2">WHY CHOOSE US</span>
                  </span>
                  <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                  </i>
                </span>
                <h2 className="at-section-title mb-10">
                  Why Brands Choose
                  <br />
                  Ravan Studio
                </h2>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 align-self-end ms-auto d-none d-md-block">
              <div className="at-about-svg-wrap">
                {DECO_SVG_1}
                {DECO_SVG_2}
                {DECO_SVG_3}
              </div>
            </div>
          </div>

          <div className="row align-items-stretch g-4">
            <div className="col-xxl-6 col-12">
              <style>{`
                .at-sec7-area .why-sticky {
                  position: sticky;
                  top: 100px;
                  height: min(calc(100vh - 130px), 720px);
                  min-height: 420px;
                }
                /* caption turns black while the photo is blurred on hover */
                .at-sec7-area .why-sticky .content h6 {
                  transition: color 0.3s ease;
                }
                .at-sec7-area .why-sticky:hover .content h6 {
                  color: #000 !important;
                }
                @media (max-width: 1399.98px) {
                  .at-sec7-area .why-sticky {
                    position: relative;
                    top: auto;
                    height: clamp(320px, 52vw, 520px);
                    min-height: 320px;
                  }
                }
              `}</style>
              <div className="why-sticky at-image-hover p-relative rounded-4 overflow-hidden">
                <Image
                  className="zoom-blur-image img-cover w-100 h-100"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                  src="/assets/imgs/pages/homepage/team.webp"
                  alt="team"
                  width={600}
                  height={400}
                />
                <div className="content">
                  <h6 className="common-white position-absolute bottom-0 start-0 m-4">
                    Great digital experiences begin with a conversation.
                    Let&apos;s talk.
                  </h6>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-12">
              <div className="row g-2">
                <div className="col-xxl-11 col-12">
                  <h6
                    className="neutral-800 mb-40"
                    style={{ maxWidth: "100%" }}
                  >
                    Ravan Studio is built for businesses that need one team to
                    connect strategy, design, development, and SEO. We plan the
                    system before we build it, keep every decision visible, and
                    measure the work by rankings, conversions, and revenue
                    signals - not by activity alone.
                  </h6>
                </div>
                <div className="row g-3">
                  <div className="col-md-6 col-12 d-flex">
                    <div className="hover-unborder w-100">
                      <div className="bg-neutral-0 rounded-4 p-5 h-100 d-flex flex-column justify-content-between">
                        <h6 className="mb-3">One Studio. Full Spectrum.</h6>
                        <p className="fz-font-lg mb-0">
                          Web development, design, and SEO under one roof - no
                          handoffs between teams, no disconnected strategies.
                          Everything we build is designed to rank, convert, and
                          scale.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-12 d-flex">
                    <div className="hover-unborder w-100">
                      <div className="bg-neutral-0 rounded-4 p-5 h-100 d-flex flex-column justify-content-between">
                        <h6 className="mb-3">Strategy Before Execution.</h6>
                        <p className="fz-font-lg mb-0">
                          Every project starts with a structured discovery audit
                          covering your market, competitors, goals, and current
                          digital presence before a single line is written.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-12 d-flex">
                    <div className="hover-unborder w-100">
                      <div className="bg-neutral-0 rounded-4 p-5 h-100 d-flex flex-column justify-content-between">
                        <h6 className="mb-3">Complete Transparency.</h6>
                        <p className="fz-font-lg mb-0">
                          You get a live project dashboard, a dedicated
                          point-of-contact, and plain-language weekly updates so
                          you always know where the project stands.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-12 d-flex">
                    <div className="hover-unborder w-100">
                      <div className="bg-neutral-0 rounded-4 p-5 h-100 d-flex flex-column justify-content-between">
                        <h6 className="mb-3">Outcomes, Not Outputs.</h6>
                        <p className="fz-font-lg mb-0">
                          We report on rankings, revenue, and conversions - not
                          hours and deliverables. Every activity has a business
                          reason.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* at-sec7-area-end */}
    </div>
  );
}
