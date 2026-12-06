import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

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
  return (
    <section className="home-3-section-8 pt-20 pb-20 transition-colors duration-300 !bg-white dark:!bg-black">
      <div className="container">
        <div className="row g-3 align-items-center">
          <div className="col-lg-5 me-auto">
            <h2 className="reveal-text mb-0 pe-lg-5 text-[clamp(1.65rem,3vw,2.7rem)] leading-tight !text-black dark:!text-white">
              <RevealText>Start Your Project with Ravan Studio</RevealText>
            </h2>

            <p className="py-2 text-[15px] leading-7 !text-neutral-700 dark:!text-neutral-300 lg:text-base">
              Whether you need a web application, a WooCommerce store, a brand
              identity, or an SEO strategy that builds long-term search
              visibility, we start with a free discovery call. No pitch decks.
              No obligation. Just a clear picture of what is possible and how we
              would approach it.
            </p>

            <div
              className="at-btn-group at_fade_anim scale-90 origin-left"
              data-delay=".4"
            >
              <Link
                className="at-btn-circle !h-11 !w-11 !text-sm"
                href="/contact"
              >
                {ARROW_SVG}
              </Link>

              <Link
                className="at-btn z-index-1 !px-4 !py-3 !text-[14px]"
                href="/contact"
              >
                Book a Discovery Call
              </Link>

              <Link
                className="at-btn-circle !h-11 !w-11 !text-sm"
                href="/contact"
              >
                {ARROW_SVG}
              </Link>
            </div>
          </div>

          <div className="col-lg-6 d-flex justify-content-center justify-content-lg-start home-3-section-8__col-image">
            <div className="home-3-section-8__mail">
              <div className="img-dark">
                <Image
                  src="/assets/imgs/pages/homepage/mailLight-3.webp"
                  width={1748}
                  height={1240}
                  className="w-100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mail"
                />
              </div>
              <div className="img-light">
                <Image
                  src="/assets/imgs/pages/homepage/mailDark.webp"
                  width={1748}
                  height={1240}
                  className="w-100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mail"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// original size:
// import Image from "next/image";
// import Link from "next/link";
// import RevealText from "@/components/effects/RevealText";
// import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// // Home 3 Section 8 - CTA / Ready to turn marketing

// const ARROW_SVG = (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="16"
//     height="15"
//     viewBox="0 0 16 15"
//     fill="none"
//   >
//     <path
//       d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
//       fill="currentColor"
//     />
//   </svg>
// );

// export default function Section8() {
//   const btnClasses =
//     "at-btn !bg-black dark:!bg-white !text-white dark:!text-black border-none transition-colors duration-300";

//   const circleClasses =
//     "at-btn-circle !bg-black dark:!bg-white !text-white dark:!text-black border-none transition-colors duration-300";

//   return (
//     <section className="home-3-section-8 pt-30 pb-30 transition-colors duration-300 !bg-white dark:!bg-black">
//       <div className="container">
//         <div className="row g-4 align-items-center">
//           <div className="col-lg-5 me-auto">
//             <h2 className="reveal-text mb-0 pe-lg-5 !text-black dark:!text-white">
//               <RevealText>Ready to Build Something That Flows?</RevealText>
//             </h2>

//             <p className="fz-xl py-4 !text-neutral-700 dark:!text-neutral-300">
//               Whether you need a web application, a WooCommerce store, a brand
//               identity, or an SEO strategy that builds long-term search
//               conversation. No pitch decks. No commitment. Just clarity on
//               what's possible.
//             </p>

//             <div className="at-btn-group at_fade_anim" data-delay=".4">
//               <Link className="at-btn-circle" href="/contact">
//                 {ARROW_SVG}
//               </Link>

//               <Link className="at-btn z-index-1" href="/contact">
//                 Start the Conversation
//               </Link>

//               <Link className="at-btn-circle" href="/contact">
//                 {ARROW_SVG}
//               </Link>
//             </div>
//           </div>

//           <div className="col-lg-6 d-flex justify-content-center">
//             <Image
//               src="/assets/imgs/pages/homepage/mailLight-3.webp"
//               width={350}
//               height={450}
//               className="w-100 img-dark"
//               alt="mail"
//             />
//             {/* Dark mode image */}
//             <Image
//               src="/assets/imgs/pages/homepage/mailDark.webp"
//               width={350}
//               height={450}
//               className="w-100 img-light"
//               alt="mail"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
