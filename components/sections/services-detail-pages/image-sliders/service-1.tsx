"use client";

import Image from "next/image";
import SwiperDynamic from "@/components/shared/SwiperDynamic";

// Services details Section 2 - Image slider (about-me-slider-active)

const SLIDES = [
    { src: "/assets/imgs/pages/servicespage/detailServices/img-158.jpg", alt: "orisa" },
    { src: "/assets/imgs/pages/servicespage/detailServices/img-159.jpg", alt: "orisa" },
    { src: "/assets/imgs/pages/servicespage/detailServices/img-160.jpg", alt: "orisa" },
    { src: "/assets/imgs/pages/servicespage/detailServices/img-156.jpg", alt: "orisa" },
    { src: "/assets/imgs/pages/servicespage/detailServices/img-157.jpg", alt: "orisa" },
];

export default function Section2() {
    return (
        <section className="sec-2-services-details at-item-anime-area pt-100 pb-120">
            <SwiperDynamic
                className="swiper about-me-slider-active"
                slidesPerView={2}
                spaceBetween={24}
                loop
                breakpoints={{
                    576: { slidesPerView: 1, spaceBetween: 24 },
                    768: { slidesPerView: 1, spaceBetween: 24 },
                    992: { slidesPerView: 2, spaceBetween: 30 },
                }}
            >
                {SLIDES.map((slide, index) => (
                    <div key={index} className="about-me-slider-thumb at-item-anime marque">
                        <div className="slide-image-wrapper rounded-4">
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                fill
                                className="slide-image"
                            />
                        </div>
                    </div>
                ))}
            </SwiperDynamic>
            <style jsx>{`
                .slide-image-wrapper {
                    position: relative;
                    width: 90%;
                    aspect-ratio: 770 / 560;
                    overflow: hidden;
                }

                .slide-image {
                    object-fit: cover;
                }

                @media (max-width: 991px) {
                    .slide-image-wrapper {
                        max-height: 280px;
                    }
                }

                @media (max-width: 767px) {
                    .slide-image-wrapper {
                        max-height: 220px;
                    }
                }

                @media (max-width: 575px) {
                    .slide-image-wrapper {
                        max-height: 180px;
                    }
                }
            `}</style>
        </section>
    );
}
