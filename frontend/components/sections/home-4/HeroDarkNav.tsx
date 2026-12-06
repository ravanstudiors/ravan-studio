"use client";

import Link from "next/link";
import { useState } from "react";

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

export default function HeroDarkNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="hd-nav" aria-label="Main">
      <Link href="/" className="hd-logo" onClick={() => setOpen(false)}>
        {MARK}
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
        <Link href="/contact" className="hd-pill hd-pill-cta">
          Book a call
        </Link>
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
