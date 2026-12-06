"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Services hero graphic: a ring of seven segments, one per service page.
 * Hover (or focus) a number to see the service in the centre; click to open its page.
 */

const SERVICES = [
  {
    title: "Web Application Development",
    short: "Custom web apps",
    text: "Scalable web products, architected from the ground up with no templates.",
    href: "/services/web-application-development",
  },
  {
    title: "Backend Systems",
    short: "Backend systems",
    text: "APIs, databases and the systems that power your product behind the scenes.",
    href: "/services/backend-system-development",
  },
  {
    title: "E-Commerce Solutions",
    short: "E-commerce",
    text: "Conversion-focused stores built for speed, mobile performance and sales.",
    href: "/services/ecommerce-solutions",
  },
  {
    title: "WordPress Solutions",
    short: "WordPress",
    text: "Bespoke themes and plugins. Clean code, zero bloat, lightweight setups.",
    href: "/services/wordpress-solutions",
  },
  {
    title: "Website Enhancements & Integrations",
    short: "Enhancements",
    text: "Upgrades and integrations that make the site you already have work harder.",
    href: "/services/website-enhancements-integrations",
  },
  {
    title: "Graphic Design",
    short: "Graphic design",
    text: "Brand identities, UI/UX and visual systems that stay consistent everywhere.",
    href: "/services/graphic-design",
  },
  {
    title: "SEO & Optimization",
    short: "SEO",
    text: "Entity-based SEO and technical optimization for long-term visibility.",
    href: "/services/seo-optimization",
  },
];

const N = SERVICES.length;
const STEP = 360 / N;
const GAP = 2.2; // degrees between segments
const R_IN = 21;
const R_OUT = 34;
const R_NODE = 39.5;

const rad = (d: number) => (d * Math.PI) / 180;
// rounded so server and client render identical path strings (avoids hydration mismatch)
const round = (n: number) => Math.round(n * 1000) / 1000;
const pt = (r: number, d: number) => [round(50 + r * Math.cos(rad(d))), round(50 + r * Math.sin(rad(d)))];

// Rounded hexagon "cell", one per service, arranged in a ring around the hub.
const HEX_RING = 29;
const hexCenter = (i: number) => pt(HEX_RING, -90 + i * STEP);
function hex(i: number, radius: number) {
  const [cx, cy] = hexCenter(i);
  const v = Array.from({ length: 6 }, (_, k) => {
    const a = rad(-90 + 60 * k);
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
  });
  const t = 0.24;
  let d = "";
  v.forEach((p, k) => {
    const prev = v[(k + 5) % 6];
    const next = v[(k + 1) % 6];
    const p1 = [p[0] + (prev[0] - p[0]) * t, p[1] + (prev[1] - p[1]) * t];
    const p2 = [p[0] + (next[0] - p[0]) * t, p[1] + (next[1] - p[1]) * t];
    d += `${k === 0 ? "M" : "L"}${round(p1[0])} ${round(p1[1])} Q${round(p[0])} ${round(p[1])} ${round(p2[0])} ${round(p2[1])} `;
  });
  return d + "Z";
}
const segment = (i: number) => hex(i, 9.2);

export default function ServicesWheel() {
  // The whole ring turns; the service whose cell reaches the marker at the top is the active one.
  // Hover/focus on a number pauses the turning and shows that service instead.
  const [hover, setHover] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);
  const active = hover ?? auto;
  const current = SERVICES[active];
  const setActive = setHover;
  const rotor = useRef<HTMLDivElement>(null);
  const clock = useRef(0);

  useEffect(() => {
    if (hover !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SECONDS_PER_SERVICE = 4.6;
    const DWELL = 0.55; // share of each step spent resting on a service
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      clock.current += Math.min(now - last, 100) / 1000;
      last = now;
      const p = clock.current / SECONDS_PER_SERVICE;
      const k = Math.floor(p);
      const f = p - k;
      const m = f < DWELL ? 0 : (f - DWELL) / (1 - DWELL);
      const eased = m * m * (3 - 2 * m);
      const rot = -(k + eased) * STEP;
      if (rotor.current) rotor.current.style.setProperty("--rot", `${rot}deg`);
      const idx = (((Math.round(-rot / STEP) % N) + N) % N);
      setAuto((prev) => (prev === idx ? prev : idx));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hover]);

  return (
    <div className="svc-wheel">
      <style>{`
        .svc-wheel { width: 100%; max-width: 660px; margin: 0 auto; }
        .svc-wheel__stage { position: relative; width: 100%; aspect-ratio: 1; }
        .svc-wheel__rotor { position: absolute; inset: 0; --rot: 0deg; transform: rotate(var(--rot)); will-change: transform; }
        .svc-wheel__marker { position: absolute; left: 50%; top: -1.5%; width: 0; height: 0; transform: translateX(-50%); z-index: 3; border-left: 9px solid transparent; border-right: 9px solid transparent; border-top: 14px solid #F4AF00; filter: drop-shadow(0 2px 4px rgba(0,0,0,.35)); }
        .svc-wheel__svg { position: absolute; inset: 0; width: 100%; height: 100%; }
        .svc-wheel__seg { transition: opacity .4s ease, transform .35s ease, fill .5s ease, stroke .4s ease, filter .4s ease; transform-origin: 50px 50px; stroke: rgba(128,128,128,.35); stroke-width: .15; }
        .svc-wheel__stage[data-active] .svc-wheel__seg { opacity: .8; }
        .svc-wheel__stage[data-active] .svc-wheel__seg.is-on { opacity: 1; transform: scale(1.16); stroke: #fff; stroke-width: .45; filter: drop-shadow(0 1.2px 2px rgba(244,175,0,.55)); }
        .svc-wheel__spin { transform-origin: 50px 50px; animation: svcSpin 40s linear infinite; }
        .svc-wheel__spin--rev { animation-duration: 60s; animation-direction: reverse; }
        @keyframes svcSpin { to { transform: rotate(360deg); } }
        .svc-wheel__ring { fill: none; stroke: rgba(128,128,128,.28); stroke-width: .25; stroke-dasharray: 1.2 1.6; }
        .svc-wheel__hub {
          position: absolute; left: 50%; top: 50%; width: 42%; aspect-ratio: 1; transform: translate(-50%, -50%);
          display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
          padding: 4%; border-radius: 50%; background: transparent; color: #161616;
          box-shadow: none;
        }
        [data-bs-theme="dark"] .svc-wheel__hub { background: transparent; color: #fff; box-shadow: none; }
        .svc-wheel__big { font-size: clamp(1.6rem, 4.4vw, 2.6rem); font-weight: 700; line-height: 1; color: #F4AF00; }
        .svc-wheel__cap { margin-top: .35rem; font-size: clamp(.62rem, 1.5vw, .8rem); letter-spacing: .08em; text-transform: uppercase; opacity: .75; }
        .svc-wheel__name { font-size: clamp(1rem, 2.5vw, 1.35rem); font-weight: 700; line-height: 1.15; }
        .svc-wheel__txt { margin-top: .4rem; font-size: clamp(.72rem, 1.6vw, .92rem); line-height: 1.35; opacity: .8; }
        .svc-wheel__node {
          position: absolute; width: 11.5%; aspect-ratio: 1; transform: translate(-50%, -50%) rotate(calc(var(--rot) * -1));
          display: flex; align-items: center; justify-content: center; border-radius: 50%;
          background: #fff; color: #161616; font-weight: 700; font-size: clamp(.75rem, 1.9vw, 1.05rem);
          text-decoration: none; box-shadow: 0 6px 16px rgba(0,0,0,.18); transition: transform .2s ease, background-color .2s ease, color .2s ease;
        }
        .svc-wheel__node:hover, .svc-wheel__node:focus-visible, .svc-wheel__node.is-on {
          transform: translate(-50%, -50%) rotate(calc(var(--rot) * -1)) scale(1.14); background: #0b0b0b; color: #fff; outline: none;
        }
          display: inline-flex; gap: .4rem; align-items: center; padding: .4rem .85rem; border-radius: 999px;
          border: 1px solid rgba(128,128,128,.4); font-size: .78rem; text-decoration: none; color: inherit;
          transition: background-color .2s ease, border-color .2s ease, color .2s ease;
        }
        @media (prefers-reduced-motion: reduce) { .svc-wheel__seg, .svc-wheel__node { transition: none; } }
      `}</style>

      <div className="svc-wheel__stage" data-active="">
        <span className="svc-wheel__marker" aria-hidden="true" />
        <div className="svc-wheel__rotor" ref={rotor}>
        <svg className="svc-wheel__svg" viewBox="0 0 100 100" aria-hidden="true">
          {SERVICES.map((s, i) => (
            <path
              key={s.href}
              d={segment(i)}
              fill={active === i ? "#F4AF00" : "#0b0b0b"}
              className={`svc-wheel__seg${active === i ? " is-on" : ""}`}
              style={{ transformOrigin: `${hexCenter(i)[0]}px ${hexCenter(i)[1]}px` }}
            />
          ))}
          {SERVICES.map((s, i) => (
            <path
              key={`h${s.href}`}
              className="svc-wheel__hl"
              style={{ transformOrigin: `${hexCenter(i)[0]}px ${hexCenter(i)[1]}px`, transform: active === i ? "scale(1.16)" : "none", transition: "opacity .4s ease, transform .35s ease" }}
              d={hex(i, 5)}
              fill="#fff"
              opacity={active === i ? 0.4 : 0.14}
            />
          ))}
        </svg>

        {SERVICES.map((s, i) => {
          const [x, y] = pt(R_NODE, -90 + i * STEP);
          return (
            <Link
              key={s.href}
              href={s.href}
              className={`svc-wheel__node${active === i ? " is-on" : ""}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              aria-label={s.title}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              {i + 1}
            </Link>
          );
        })}
        </div>

        <div className="svc-wheel__hub" aria-live="polite">
          {current ? (
            <>
              <span className="svc-wheel__name">{current.title}</span>
              <span className="svc-wheel__txt">{current.text}</span>
            </>
          ) : (
            <>
              <span className="svc-wheel__big">{N}</span>
              <span className="svc-wheel__cap">services · one studio</span>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
