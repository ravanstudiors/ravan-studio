"use client";

import Image from "next/image";
import OdometerCounter from "@/components/elements/OdometerCounter";

const PLUS_ICON = (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M6 1v10M1 6h10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const LOGO_SVG = (
  <svg
    className="common-black dark:!text-white"
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V1.90735e-06L30 0L40 10L30 20ZM20 10V20H10L20 10Z"
      fill="currentColor"
    />
    <path d="M30 20H40V40H30L20 30L30 20Z" fill="currentColor" />
  </svg>
);

export default function Section17_H1() {
  const resourceData = {
    title: "SEO Audit Template",
    img: "/assets/imgs/pages/img-16.webp",
    metricValue: "85",
    metricPrefix: "+",
    metricLabel: "Efficiency Boost",
  };

  // Adjust this value to match your navbar's exact height (in pixels)
  const NAVBAR_HEIGHT = 80;

  return (
    <div
      className="container-2200"
      style={{ paddingTop: `${NAVBAR_HEIGHT}px` }}
    >
      <section className="pt-100 pb-100 transition-colors duration-300 bg-neutral-100 dark:bg-neutral-900 rounded-5 mx-lg-3 mx-2">
        <div className="container px-4 px-lg-5">
          <div className="row g-5 align-items-center">
            {/* LEFT */}
            <div className="col-lg-6 col-12">
              <div className="mb-3">{LOGO_SVG}</div>

              <h1 className="common-black dark:!text-white mb-4 display-1 fw-bold">
                {resourceData.title}
              </h1>

              <p className="fz-font-md fw-500 common-black dark:!text-neutral-300 fs-5 pe-lg-5">
                Download our professional SEO audit resource. Built for teams
                looking to scale their organic growth with technical precision.
              </p>
            </div>

            {/* RIGHT */}
            <div className="col-lg-6 col-12">
              <div className="card_case__studies-list card_case__studies p-3 rounded-4 border bg-white dark:bg-neutral-900 dark:border-neutral-800">
                <div className="card_case__studies-card card_case__studies-card--overlay">
                  <div className="card_case__studies-visual rounded-3 overflow-hidden">
                    <Image
                      src={resourceData.img}
                      alt={resourceData.title}
                      width={600}
                      height={400}
                      className="w-100 h-100 img-cover"
                    />

                    <div className="card_case__studies-metric-overlay">
                      <h4 className="card_case__studies-metric-value mb-0">
                        <OdometerCounter
                          count={Number(resourceData.metricValue)}
                          prefix={resourceData.metricPrefix}
                          suffix="%"
                        />
                      </h4>
                      <span className="card_case__studies-metric-label">
                        {resourceData.metricLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <form
                className="d-flex flex-column gap-3 mt-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  console.log("Downloading...");
                }}
              >
                <input
                  type="email"
                  className="form-control py-3 px-4 rounded-3 border bg-white dark:bg-neutral-900 dark:border-neutral-700 dark:text-white"
                  placeholder="Enter your email"
                  required
                />

                <button
                  type="submit"
                  className="btn py-3 fw-bold rounded-3 text-uppercase w-100 d-flex align-items-center justify-content-center gap-2
                  bg-black text-white dark:bg-white dark:text-black border-0 transition-colors"
                >
                  Download Free {PLUS_ICON}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
