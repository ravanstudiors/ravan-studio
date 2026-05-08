"use client";

import RevealText from "@/components/effects/RevealText";

const HOURGLASS_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M6 2h12M6 22h12M6 2v4a6 6 0 006 6 6 6 0 006-6V2M6 22v-4a6 6 0 016-6 6 6 0 016 6v4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Section12() {
  return (
    
      <div className="container pt-120 pb-120">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center d-flex flex-column align-items-center">
            {/* Icon */}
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

            {/* Description */}
            <p
              className="neutral-500 mb-5"
              style={{
                maxWidth: "650px",
                fontSize: "1.1rem",
                lineHeight: "1.6",
              }}
            >
              New guides covering Claude Projects and SEO Quick Tips are
              currently in production. Subscribe below to get notified when they
              go live.
            </p>
          </div>
        </div>
      </div>
    
  );
}
