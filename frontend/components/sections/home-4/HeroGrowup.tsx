import Image from "next/image";
import Link from "next/link";
import HeroDarkNav from "./HeroDarkNav";
import "./hero-dark.css";
import "./hero-growup.css";

const ARROW = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function HeroGrowup() {
  return (
    <div className="hg-outer">
      <section className="hg-panel">
        <div className="hg-notch">
          <HeroDarkNav themeToggle imageLogo />
        </div>

        <div className="hg-dots" aria-hidden="true" />

        <div className="hg-body">
          <div className="hg-copy">
            <h1 className="hg-title">
              Web Development, Design &amp; SEO Studio.
            </h1>
            <p className="hg-text">
              We build web applications, WordPress sites, WooCommerce stores and
              brand identities, then grow them through SEO that compounds. One
              studio, every discipline.
            </p>
            <div className="hg-ctas">
              <Link href="/contact" className="hg-btn hg-btn-dark">
                Book a discovery call
              </Link>
              <Link href="/services" className="hg-btn hg-btn-link">
                Explore services
                <span className="hg-circle">{ARROW}</span>
              </Link>
            </div>
          </div>

          <div className="hg-side">
            <div className="hg-card">
              <div className="hg-card-tab">
                <span className="hg-card-logo">
                  <Image src="/assets/imgs/template/logo/favicon.webp" width={25} height={25} alt="logo" />
                  Ravan Studio
                </span>
              </div>
              <Link href="/contact" className="hg-card-pill">
                <i>+</i>Start a project
              </Link>
              <div className="hg-card-body">
                <small>Your next project</small>
                <strong>From idea to launch</strong>
                <span className="hg-card-steps">Brief &rarr; Build &rarr; Grow</span>
                <div className="hg-card-foot">
                  <span>RAVAN STUDIO</span>
                  <span>ravan.studio</span>
                </div>
                <div className="hg-card-strip" aria-hidden="true">
                  <b>⋮</b>
                  <em>STUDIO</em>
                </div>
              </div>
            </div>

            <div className="hg-proof">
              <p>
                <b>7 services</b>
                <br />
                one team, one plan
              </p>
              <p>
                <b>Built to rank</b>
                <br />
                SEO from day one
              </p>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
