import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// Home 3 Section 8 - CTA / Ready to turn marketing

const ARROW_SVG = (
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

export default function Section8() {
  const btnClasses =
    "at-btn !bg-black dark:!bg-white !text-white dark:!text-black border-none transition-colors duration-300";

  const circleClasses =
    "at-btn-circle !bg-black dark:!bg-white !text-white dark:!text-black border-none transition-colors duration-300";

  return (
    <section className="home-3-section-8 pt-120 pb-120 transition-colors duration-300 !bg-white dark:!bg-black">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-5 me-auto">
            <h2 className="reveal-text mb-0 pe-lg-5 !text-black dark:!text-white">
              <RevealText>Ready to Build Something That Flows?</RevealText>
            </h2>

            <p className="fz-xl py-4 !text-neutral-700 dark:!text-neutral-300">
              Whether you need a web application, a WooCommerce store, a brand
              identity, or a search strategy that compounds — start with a
              conversation. No pitch decks. No commitment. Just clarity on
              what's possible.
            </p>

            <div className="at-btn-group at_fade_anim" data-delay=".4">
              <Link className="at-btn-circle" href="/contact-1">
                {ARROW_SVG}
              </Link>

              <Link className="at-btn z-index-1" href="/contact-1">
                Start the Conversation
              </Link>

              <Link className="at-btn-circle" href="/contact-1">
                {ARROW_SVG}
              </Link>
            </div>
          </div>

          <div className="col-lg-7">
            {/* <DotLottieReact
              src="https://lottie.host/b812cb62-0585-4cc5-9fae-75fb28e20c10/0Zdv4BAJ1e.lottie"
              loop
              autoplay
              style={{ width: "100%", height: "100%" }}
            /> */}
            <Image
              // src="/assets/imgs/pages/homepage/mailLight.png"
              src="/assets/imgs/pages/homepage/mailLight-3.webp"
              width={250}
              height={450}
              className="w-100 img-dark"
              alt="orisa"
            />
            {/* Dark mode image */}
            <Image
              src="/assets/imgs/pages/homepage/mailDark.webp"
              // src="/assets/imgs/pages/homepage/mailDark-2.png"
              width={250}
              height={450}
              className="w-100 img-light"
              alt="orisa"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
