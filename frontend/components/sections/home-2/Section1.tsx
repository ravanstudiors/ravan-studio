import Image from "next/image";
import Link from "next/link";

const ARROW_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="9"
    height="10"
    viewBox="0 0 9 10"
    fill="none"
  >
    <path
      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
      fill="currentColor"
    />
  </svg>
);

const LOGO_SVG = (
  <svg
    className="common-black"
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

const SOCIAL_LINKS = [
  { label: "Twitter", href: "https://x.com/Ravan_Studio" },
  { label: "Facebook", href: "https://www.facebook.com/ravanstudio26/" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ravanstudio.rs?igsh=cmJxM2s5bWN4MGJz",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ravan-studio/" },
];

export default function Section1({ classList }: { classList?: string }) {
  return (
    <section className={`sec-1-home-2 pt-85 container-2200 ${classList || ""}`}>
      {/* 
        CHANGED: Removed pt-90 pb-90 and replaced with py-2. 
        This shrinks the fuzzy background wrapper tightly against the content.
      */}
      <div className="overflow-hidden p-relative py-2 mx-lg-3 mx-2">
        {/* Fuzzy Background */}
        <div
          className="p-absolute top-0 left-0 w-100 h-100 rounded-5 opacity-10 z-0"
          data-background="/assets/imgs/pages/noise.gif"
        />

        {/* Added py-3 for just a few pixels of internal padding */}
        <div className="container p-relative z-1 py-3">
          <div className="row g-5 align-items-center">
            {/* Left Section: Text Content */}
            <div className="col-lg-6 col-12">
              <div className="mb-4">
                {/* Logo Optional: Kept it right above the title for branding */}
                <div className="mb-3">{LOGO_SVG}</div>

                {/* 
                  CHANGED: Updated from display-4 to display-1 to make it significantly larger. 
                  Added inline line-height to ensure the massive text stacks cleanly.
                */}
                <h1
                  className="sec-1-home-4__brand common-black mb-4 display-1 fw-bold"
                  style={{ lineHeight: "1.1" }}
                >
                  Free <span className="theme-primary">Resources</span>
                </h1>

                {/* P Description: Underneath the H1, semantic P tag to prevent Next.js hydration errors */}
                <p className="fz-font-md fw-500 common-black fs-5 pe-lg-5">
                  Explore free SEO resources, tools, and templates built to help
                  you improve rankings, fix technical issues, and grow organic
                  traffic faster.
                </p>
              </div>

              {/* Badges: Re-aligned to the left */}
              <div className="d-flex flex-wrap align-items-center gap-4 justify-content-start mt-4">
                <div className="d-flex align-items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 5h16v14H4V5zm2 2v10h12V7H6zm2 2l2 2-2 2m4 0h4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="fz-font-lg fw-500 mb-0">Updated Weekly</span>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 12l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 2l2.5 2.5L18 6l.5 3.5L21 12l-2.5 2.5L18 18l-3.5.5L12 21l-2.5-2.5L6 18l-.5-3.5L3 12l2.5-2.5L6 6l3.5-.5L12 2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span className="fz-font-lg fw-500 mb-0">
                    Technical Accuracy Guaranteed
                  </span>
                </div>
              </div>
            </div>

            {/* Right Section: Image */}
            <div className="col-lg-6 col-12">
              {/* <div className="ripple-image ripples rounded-3 overflow-hidden d-flex justify-content-lg-end justify-content-center">
                <Image
                  className="img-cover rounded-3"
                  src="/assets/imgs/pages/resources/resources-2.png"
                  alt="resources"
                  width={300}
                  height={300}
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div> */}

              {/* // new image: */}
              <div className="ripple-image ripples rounded-3 overflow-hidden d-flex justify-content-center justify-content-center">
                <Image
                  className="rounded-3"
                  src="/assets/imgs/pages/resources/resources-3.webp"
                  alt="resources"
                  width={400}
                  height={400}
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
