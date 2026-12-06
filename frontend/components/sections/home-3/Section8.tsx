import Link from "next/link";
import RevealText from "@/components/effects/RevealText";

// Home 3 Section 8 - CTA / Start your project (used as the pre-footer on most pages)

const ARROW_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="15"
    viewBox="0 0 16 15"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
      fill="currentColor"
    />
  </svg>
);

export default function Section8() {
  return (
    <section className="home-3-section-8 cta-ravan pt-20 pb-20 transition-colors duration-300 !bg-white dark:!bg-black">
      <style>{`
        .cta-ravan__card {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          align-items: center;
          gap: clamp(1.5rem, 3vw, 3rem);
          overflow: hidden;
          padding: clamp(2rem, 4.5vw, 4rem);
          min-height: 400px;
          border-radius: 28px;
          background: #1c1c1c;
          color: #fff;
        }
        .cta-ravan__title {
          margin: 0 0 1rem;
          max-width: 15ch;
          font-size: clamp(1.9rem, 3.6vw, 3rem);
          line-height: 1.06;
          letter-spacing: -0.02em;
          color: #fff !important;
        }
        .cta-ravan__text {
          margin: 0 0 1.75rem;
          max-width: 31rem;
          font-size: 0.98rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.7);
        }
        .cta-ravan__actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem 1.25rem;
        }
        .cta-ravan__btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.9rem 1.5rem;
          border-radius: 999px;
          background: #fff;
          color: #161616;
          font-size: 0.95rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .cta-ravan__btn:hover { background: #f4af00; color: #161616; transform: translateY(-1px); }
        .cta-ravan__mail {
          font-size: 0.92rem;
          font-weight: 500;
          color: #fff;
          text-decoration: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.35);
          padding-bottom: 2px;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .cta-ravan__mail:hover { color: #f4af00; border-color: #f4af00; }
        .cta-ravan__note {
          margin: 1.4rem 0 0;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.5);
        }

        /* ---- right side: one tilted 3D stage, phone and cards share the same plane ---- */
        .cta-ravan__visual { position: relative; align-self: stretch; min-height: 340px; perspective: 1400px; }
        .cta-stage {
          position: absolute;
          top: calc(-1 * clamp(2rem, 4.5vw, 4rem) + 34px);
          left: 50%;
          width: 250px;
          height: 520px;
          transform-style: preserve-3d;
          transform: translateX(-32%) rotateX(5deg) rotateY(-15deg) rotateZ(2deg);
        }
        .cta-phone {
          position: absolute;
          inset: 0;
          padding: 8px;
          border-radius: 40px;
          background: linear-gradient(145deg, #3a3a3a 0%, #121212 45%, #2a2a2a 100%);
          box-shadow:
            1px 1px 0 #3d3d3d, 2px 2px 0 #333, 3px 3px 0 #2b2b2b, 4px 4px 0 #242424,
            5px 5px 0 #1d1d1d, 6px 6px 0 #171717, 7px 7px 0 #111,
            -26px 36px 50px rgba(0, 0, 0, 0.55);
        }
        .cta-phone::before, .cta-phone::after { content: ""; position: absolute; width: 3px; border-radius: 2px; background: #2f2f2f; }
        .cta-phone::before { left: -3px; top: 92px; height: 52px; box-shadow: 0 66px 0 #2f2f2f; }
        .cta-phone::after { right: -3px; top: 120px; height: 70px; }
        .cta-phone__screen {
          position: relative;
          height: 100%;
          padding: 40px 15px 0;
          border-radius: 32px;
          background: #f6f4ef;
          color: #161616;
          overflow: hidden;
        }
        .cta-phone__screen::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, rgba(255,255,255,.5) 0%, rgba(255,255,255,0) 36%); pointer-events: none; }
        .cta-phone__island { position: absolute; top: 9px; left: 50%; width: 62px; height: 18px; transform: translateX(-50%); border-radius: 999px; background: #0b0b0b; }
        .cta-phone__status { position: absolute; top: 12px; left: 20px; right: 20px; display: flex; justify-content: space-between; font-size: 0.56rem; font-weight: 700; }
        .cta-phone__brand { margin-bottom: 12px; font-size: 0.7rem; font-weight: 700; letter-spacing: -0.01em; }
        .cta-phone__hero b { display: block; height: 8px; width: 80%; margin-bottom: 6px; border-radius: 3px; background: #161616; }
        .cta-phone__hero b + b { width: 54%; background: #d6d1c5; }
        .cta-phone__hero u { display: inline-block; margin: 6px 0 12px; padding: 5px 11px; border-radius: 999px; background: #f4af00; font-size: 0.56rem; font-weight: 700; text-decoration: none; }
        .cta-phone__tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-bottom: 9px; }
        .cta-phone__tiles div { padding: 8px 9px; border-radius: 10px; background: #fff; }
        .cta-phone__tiles strong { display: block; font-size: 0.98rem; line-height: 1; }
        .cta-phone__tiles span { font-size: 0.5rem; opacity: 0.6; }
        .cta-phone__rows div { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; padding: 8px 10px; border-radius: 9px; background: #fff; font-size: 0.54rem; }
        .cta-phone__rows div:first-child { background: #161616; color: #f4f1ea; }
        .cta-phone__rows em { font-style: normal; opacity: 0.6; }
        .cta-phone__home { position: absolute; bottom: 7px; left: 50%; width: 70px; height: 4px; transform: translateX(-50%); border-radius: 3px; background: #161616; opacity: 0.85; }

        .cta-note {
          position: absolute;
          padding: 14px 16px;
          border-radius: 18px;
          box-shadow: -14px 22px 38px rgba(0, 0, 0, 0.38);
          font-size: 0.8rem;
        }
        .cta-note small { display: block; margin-bottom: 3px; font-size: 0.64rem; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.55; }
        .cta-note strong { display: block; font-size: 0.92rem; line-height: 1.25; }
        /* two white cards stacked on the left edge of the phone */
        .cta-note--call { left: -175px; top: 135px; width: 215px; background: #fff; color: #161616; transform: translateZ(80px); }
        .cta-note--call b { display: inline-block; margin-top: 8px; padding: 4px 10px; border-radius: 999px; background: #f4af00; font-size: .62rem; font-weight: 700; }
        .cta-note--rank { left: -140px; top: 300px; width: 225px; background: #fff; color: #161616; transform: translateZ(100px); }
        .cta-note--rank strong { font-size: 2rem; letter-spacing: -0.03em; line-height: 1; }
        .cta-note--rank svg { display: block; width: 100%; height: 52px; margin-top: 8px; }
        /* dark card over the right edge of the phone */
        .cta-note--brief { right: -135px; top: 255px; width: 185px; background: #101010; color: #fff; border: 1px solid rgba(255,255,255,.1); transform: translateZ(70px); }
        .cta-note--brief .big { display: block; margin: 4px 0 12px; font-size: 1.15rem; line-height: 1.15; font-weight: 600; }
        .cta-note--brief ul { margin: 0; padding: 0; list-style: none; }
        .cta-note--brief li { padding: 7px 0; border-top: 1px solid rgba(255,255,255,.14); font-size: .72rem; opacity: .85; }

        @media (max-width: 991.98px) {
          .cta-ravan__card { grid-template-columns: 1fr; border-radius: 22px; padding-bottom: 0; }
          .cta-ravan__title { max-width: none; }
          .cta-ravan__visual { min-height: 360px; margin-top: 0.5rem; }
          .cta-stage { top: 20px; left: 50%; transform: translateX(-12%) rotateX(5deg) rotateY(-15deg) rotateZ(2deg) scale(.85); transform-origin: top center; }
        }
        @media (max-width: 575.98px) {
          .cta-ravan__card { padding-top: 2rem; }
          .cta-ravan__visual { min-height: 400px; margin-top: 1rem; }
          .cta-stage { top: 6px; transform-origin: 0 0; transform: translateX(0px) rotateX(5deg) rotateY(-15deg) rotateZ(2deg) scale(.66); }
          .cta-note--brief { display: none; }
        }
        @media (max-width: 379.98px) {
          .cta-ravan__visual { min-height: 370px; }
          .cta-stage { transform: translateX(-4px) rotateX(5deg) rotateY(-15deg) rotateZ(2deg) scale(.6); }
        }
      `}</style>
      <div className="container">
        <div className="cta-ravan__card">
          <div>
            <h2 className="reveal-text cta-ravan__title">
              <RevealText>Ready to start your project?</RevealText>
            </h2>
            <p className="cta-ravan__text">
              Whether you need a web application, a WooCommerce store, a brand
              identity, or an SEO strategy that builds long-term search
              visibility, we start with a free discovery call.
            </p>
            <div className="cta-ravan__actions">
              <Link className="cta-ravan__btn" href="/contact">
                Book a Discovery Call {ARROW_SVG}
              </Link>
              <a className="cta-ravan__mail" href="mailto:info@ravan.studio">
                info@ravan.studio
              </a>
            </div>
            <p className="cta-ravan__note">
              Free call · No pitch decks · No obligation
            </p>
          </div>

          <div className="cta-ravan__visual" aria-hidden="true">
            <div className="cta-stage">
              <div className="cta-phone">
                <div className="cta-phone__screen">
                  <span className="cta-phone__island" />
                  <div className="cta-phone__status"><span>9:41</span><span>100%</span></div>
                  <div className="cta-phone__brand">yourbrand</div>
                  <div className="cta-phone__hero">
                    <b />
                    <b />
                    <u>Get a quote</u>
                  </div>
                  <div className="cta-phone__tiles">
                    <div><strong>98</strong><span>Lighthouse</span></div>
                    <div><strong>0.9s</strong><span>Load time</span></div>
                  </div>
                  <div className="cta-phone__rows">
                    <div><span>New enquiry</span><em>now</em></div>
                    <div><span>Order #1042</span><em>Paid</em></div>
                    <div><span>Ranking</span><em>+4</em></div>
                  </div>
                  <span className="cta-phone__home" />
                </div>
              </div>
              <div className="cta-note cta-note--call">
                <small>Discovery call</small>
                <strong>Booked for Thursday, 10:30</strong>
                <b>Confirmed</b>
              </div>
              <div className="cta-note cta-note--rank">
                <small>Google ranking</small>
                <strong>#1</strong>
                <svg viewBox="0 0 200 52" preserveAspectRatio="none" fill="none">
                  <polyline points="0,46 30,40 60,43 90,30 120,32 150,16 200,6" stroke="#f4af00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="cta-note cta-note--brief">
                <small>Project brief</small>
                <span className="big">What we build together</span>
                <ul>
                  <li>Website or web app</li>
                  <li>Brand and design</li>
                  <li>SEO and growth</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
