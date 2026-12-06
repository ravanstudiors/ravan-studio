"use client";

import { useEffect } from "react";

/**
 * Parallax for the image columns on the services page.
 * The columns carry data-speed (like ScrollSmoother's effects). ScrollSmoother is off (it made the whole
 * site lag), so this does the same job with plain ScrollTrigger: each column lags the scroll,
 * the lower its data-speed the more, so the images slide through the box at different rates. Only the gallery is touched, so scrolling stays smooth.
 */
export default function GalleryParallax({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = document.getElementById(sectionId);
    if (!section) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);
      if (cancelled) return;

      const ctx = gsap.context(() => {
        section.querySelectorAll<HTMLElement>("[data-speed]").forEach((col) => {
          const speed = parseFloat(col.dataset.speed || "1");
          if (speed >= 1) return;
          // Like ScrollSmoother's data-speed: a column with speed < 1 lags the page, so the images
          // slide through the box at their own rate (the lower the speed, the more they lag).
          // The column starts shifted up and settles into its natural place as the section leaves.
          const box = col.closest(".at-gallery-wrapper") as HTMLElement | null;
          const amount = () => {
            const travel = (1 - speed) * ((box?.offsetHeight ?? 0) + window.innerHeight);
            const spare = Math.max(0, col.offsetHeight - (box?.offsetHeight ?? 0));
            return Math.min(travel, spare);
          };
          gsap.fromTo(
            col,
            { y: () => -amount() },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      }, section);
      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [sectionId]);

  return null;
}
