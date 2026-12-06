"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Killable = { kill?: () => void };

/**
 * GSAP ScrollTrigger: each `.at-item-anime-area` scroll-scrubs `.at-item-anime.marque` **inside that area only**
 * so portfolio detail sliders work after navigation and coexist with other pages.
 *
 * Slides inside `.about-me-slider-active` are skipped so Swiper drag/loop transforms stay intact.
 * About page uses one wrapper-level `.marque` around the whole slider instead.
 */
export default function AtItemAnimeEffect() {
    const pathname = usePathname();
    const killablesRef = useRef<Killable[]>([]);

    useEffect(() => {
        let mounted = true;
        let timers: number[] = [];

        const schedule = (fn: () => void, ms = 0) => {
            const id = window.setTimeout(fn, ms);
            timers.push(id);
            return id;
        };

        const killAnimations = () => {
            killablesRef.current.forEach((k) => k.kill?.());
            killablesRef.current = [];
        };

        const init = async () => {
            killAnimations();

            const gsap = (await import("gsap")).default;
            const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
            gsap.registerPlugin(ScrollTrigger);

            if (!mounted) return;

            const registerAreaMarquePairs = (
                selectorArea: string,
                selectorMarqueInside: string
            ) => {
                const areas = document.querySelectorAll<HTMLElement>(selectorArea);
                const killables: Killable[] = [];

                areas.forEach((triggerElement) => {
                    const nodes = triggerElement.querySelectorAll<HTMLElement>(selectorMarqueInside);
                    const arr = Array.from(nodes).filter(
                        (node) => !node.closest(".about-me-slider-active")
                    );
                    if (arr.length === 0) return;
                    gsap.set(arr, { x: "35%" });

                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: triggerElement,
                            start: "-1000 0%",
                            end: "bottom 0%",
                            scrub: true,
                            invalidateOnRefresh: true,
                        },
                    });
                    tl.to(arr, { x: "-200%" });
                    killables.push(tl);
                    const st = (tl as { scrollTrigger?: Killable }).scrollTrigger;
                    if (st) killables.push(st);
                });

                killablesRef.current.push(...killables);
            };

            registerAreaMarquePairs(".at-item-anime-area", ".at-item-anime.marque");
            registerAreaMarquePairs(".at-item-anime-area-2", ".at-item-anime-2.marque");

            schedule(() => ScrollTrigger.refresh(), 0);
            schedule(() => ScrollTrigger.refresh(), 280);
            schedule(() => ScrollTrigger.refresh(), 900);
        };

        schedule(init, 0);

        const onResize = () => {
            void import("gsap/ScrollTrigger").then((ST) => {
                ST.default.refresh();
            });
        };

        window.addEventListener("resize", onResize);

        return () => {
            mounted = false;
            window.removeEventListener("resize", onResize);
            timers.forEach((t) => clearTimeout(t));
            killAnimations();
        };
    }, [pathname]);

    return null;
}
