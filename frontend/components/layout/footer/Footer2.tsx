import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa6";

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

const SOCIAL_ARROW = (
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

const FOOTER_SERVICES = [
  "Web Development",
  "Motion Graphics",
  "Brand Strategy",
  "Product Design",
];

function FooterServiceTag({ label }: { label: string }) {
  return (
    <div className="at-btn at-btn-border-white border-0 ps-2 pe-2 py-0 common-white opacity-50 bg-transparent rounded-0">
      <span>
        <span className="text-1">{label}</span>
        <span className="text-2">{label}</span>
      </span>
      <i>
        {ARROW_SVG}
        {ARROW_SVG}
      </i>
    </div>
  );
}

function FooterContactLink({
  href,
  icon,
  label,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        className="footer-2-brand__contact-link"
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        <span className="footer-2-brand__contact-icon">{icon}</span>
        <span>{label}</span>
      </a>
    </li>
  );
}

export default function Footer2() {
  return (
    <footer className="footer-fixed-bottom bg-neutral-950 changeless">
      <div className="at-footer-area mp-footer-style mp-footer-style-2 pt-120 pb-0">
        <style>{`
          .footer-2-brand {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            max-width: 280px;
          }

          .footer-2-brand__logo {
            display: inline-flex;
            align-items: center;
            gap: 0.625rem;
            text-decoration: none;
            color: #fff;
          }

          .footer-2-brand__logo:hover {
            color: #fff;
            opacity: 0.92;
          }

          .footer-2-brand__name {
            margin: 0;
            font-size: 1.5rem;
            font-weight: 700;
            line-height: 1.2;
            letter-spacing: -0.02em;
          }

          .footer-2-brand__contact {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }

          .footer-2-brand__contact-link {
            display: inline-flex;
            align-items: center;
            gap: 0.625rem;
            font-size: 0.9375rem;
            font-weight: 500;
            line-height: 1.4;
            color: rgba(255, 255, 255, 0.88);
            text-decoration: none;
            transition: color 0.2s ease, opacity 0.2s ease;
          }

          .footer-2-brand__contact-link:hover {
            color: #fff;
          }

          .footer-2-brand__contact-icon {
            width: 1.125rem;
            height: 1.125rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            font-size: 1rem;
            opacity: 0.92;
          }
        `}</style>
        <div className="container">
          <div className="row g-5 pb-md-5 pb-2">
            <div className="col-lg-4">
              <div className="footer-2-brand">
                <Link href="/" className="footer-2-brand__logo">
                  <Image
                    src="/assets/imgs/template/logo/favicon-dark.webp"
                    alt="Ravan Studio"
                    width={32}
                    height={32}
                    className="ravan-footer-logo-mark"
                  />
                  <span className="footer-2-brand__name">Ravan Studio</span>
                </Link>
                <ul className="footer-2-brand__contact">
                  <FooterContactLink
                    href="https://wa.me/923138618778"
                    external
                    icon={<FaWhatsapp aria-hidden />}
                    label="+923138618778"
                  />
                  <FooterContactLink
                    href="mailto:info@ravan.studio"
                    icon={<FaEnvelope aria-hidden />}
                    label="info@ravan.studio"
                  />
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mx-auto">
              <div className="at-footer-widget alt-footer-link-item-wrap row">
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15">
                      <Link href="/about">About Ravan Studio </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/portfolio">Our Work </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/blog">Insights & Blog </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/contact">Contact</Link>
                    </li>
                  </ul>
                </div>
                {/* <div className="alt-footer-link-item col-6">
                    <ul>
                      <li className="mb-15">
                        <Link href="/product-archive">Shop</Link>
                      </li>
                      <li className="mb-15">
                        <Link href="/pricing">Pricing</Link>
                      </li>
                      <li className="mb-15">
                        <Link href="/product-cart">Cart</Link>
                      </li>
                      <li className="mb-15">
                        <Link href="/product-checkout">Checkout</Link>
                      </li>
                    </ul>
                  </div> */}
              </div>
            </div>
            <div className="col-lg-3 col-md-6 flex-column justify-content-lg-end d-none d-md-flex">
              <p className="footer-2-follow-label text-white opacity-50 text-uppercase small mb-3">
                Follow Us
              </p>
              <div className="at-footer-widget at-footer-link">
                <div className="at-hero-social">
                  <a
                    href="https://x.com/Ravan_Studio"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter {SOCIAL_ARROW}
                  </a>
                  <a
                    href="https://www.facebook.com/ravanstudio26/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook {SOCIAL_ARROW}
                  </a>
                  <a
                    href="https://www.instagram.com/ravanstudio.rs?igsh=cmJxM2s5bWN4MGJz"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram {SOCIAL_ARROW}
                  </a>
                  <a
                    href="https://www.linkedin.com/company/ravan-studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Linkedin {SOCIAL_ARROW}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-2-border pt-40 pb-40">
            <div className="row align-items-end g-4">
              <div className="col-lg-10 col-md-8">
                <span className="at-footer-copyright">
                  © 2026 Ravan Studio. All Rights Reserved.
                </span>
                <div className="at-title-anim overflow-hidden">
                  <h2 className="footer-2-connect-title text-white mb-0 at-title-text text-scale-anim">
                    Let&apos;s Connect
                  </h2>
                </div>
              </div>
              <div className="col-lg-2 col-md-4 text-end">
                <div className="d-flex flex-wrap align-items-end gap-4 gap-md-5 mb-3">
                  <div className="footer-2-hours text-white">
                    <span className="d-block fz-font-md opacity-50">
                      Mo - Sa
                    </span>
                    <h5 className="fw-400 common-white">9am - 5pm</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
