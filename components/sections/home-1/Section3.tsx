"use client";

import Marquee from "react-fast-marquee";
import Image from "next/image";

const BRANDS = [
    { src: "/assets/imgs/icons/brand-1.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-2.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-3.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-4.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-5.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-6.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-1.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-2.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-3.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-4.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-5.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-6.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-1.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-2.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-3.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-4.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-5.webp", alt: "logo-brand" },
    { src: "/assets/imgs/icons/brand-6.webp", alt: "logo-brand" },
];

export default function Section3() {
    return (
        <section className="at-brand-area at_fade_anim">
            <div className="carouselTicker carouselTicker-right position-relative z-1">
                <Marquee
                    speed={40}
                    direction="right"
                    pauseOnHover={false}
                    gradient={false}
                    className="carouselTicker__marquee"
                >
                    <ul className="carouselTicker__list scroll-move-right" style={{ display: "flex", listStyle: "none", margin: 0, padding: 0, overflow: "visible", gap: "0 2rem" }}>
                        {BRANDS.map((brand, i) => (
                            <li key={i} className="carouselTicker__item" style={{ margin: "0 1.5rem", float: "none" }}>
                                <div className="brand-item dark-mode-invert">
                                    <Image src={brand.src} alt={brand.alt} width={140} height={35} />
                                </div>
                            </li>
                        ))}
                    </ul>
                </Marquee>
            </div>
        </section>
    );
}
