"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useTheme } from "@/util/useTheme";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

const MARK = (
  <svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V1.90735e-06L30 0L40 10L30 20ZM20 10V20H10L20 10Z"
      fill="#fff"
    />
    <path d="M30 20H40V40H30L20 30L30 20Z" fill="#F4AF00" />
  </svg>
);

export default function HeroDarkNav({ imageLogo = false, themeToggle = false }: { imageLogo?: boolean; themeToggle?: boolean }) {
  const [open, setOpen] = useState(false);
  const { toggleTheme, isDark, isMounted } = useTheme();

  return (
    <nav className="hd-nav" aria-label="Main">
      <Link href="/" className="hd-logo" onClick={() => setOpen(false)}>
        {imageLogo ? (
          <>
            <Image src="/assets/imgs/template/logo/favicon.webp" width={25} height={25} className="img-light" alt="logo" />
            <Image src="/assets/imgs/template/logo/favicon-dark.webp" width={25} height={25} className="img-dark" alt="logo" />
          </>
        ) : (
          MARK
        )}
        <span>Ravan Studio</span>
      </Link>

      <ul className="hd-links">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>

      <div className="hd-nav-right">
        {themeToggle ? (
          <button
            type="button"
            className="hd-theme"
            aria-label={isMounted && isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
          >
            {isMounted && isDark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
        ) : (
          <Link href="/contact" className="hd-pill hd-pill-cta">
            Book a call
          </Link>
        )}
        <button
          type="button"
          className="hd-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <ul className="hd-mobile">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
