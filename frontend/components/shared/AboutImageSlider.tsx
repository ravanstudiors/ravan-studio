"use client";

import Image from "next/image";
import SwiperDynamic from "@/components/shared/SwiperDynamic";

export type AboutImageSlide = {
    src: string;
    alt: string;
};

type AboutImageSliderProps = {
    slides: AboutImageSlide[];
};

function buildLoopSlides(slides: AboutImageSlide[]) {
    const repeated =
        slides.length < 6
            ? [...slides, ...slides, ...slides]
            : slides.length < 10
              ? [...slides, ...slides]
              : slides;

    return repeated.map((slide, index) => ({
        ...slide,
        key: `${slide.src}-${index}`,
    }));
}

export default function AboutImageSlider({ slides }: AboutImageSliderProps) {
    const loopSlides = buildLoopSlides(slides);

    return (
        <div className="at-item-anime-area">
            <div className="at-item-anime marque ravan-about-slider-track">
                <div className="ravan-about-slider-area">
                    <SwiperDynamic
                        className="swiper about-me-slider-active ravan-about-slider"
                        slidesPerView="auto"
                        spaceBetween={20}
                        loop={loopSlides.length > 1}
                        loopAddBlankSlides={false}
                        loopAdditionalSlides={Math.max(slides.length, 4)}
                        observer
                        observeParents
                        breakpoints={{
                            576: { spaceBetween: 20 },
                            768: { spaceBetween: 20 },
                            992: { spaceBetween: 20 },
                        }}
                    >
                        {loopSlides.map((slide) => (
                            <div key={slide.key} className="about-me-slider-thumb">
                                <Image
                                    src={slide.src}
                                    alt={slide.alt}
                                    width={1240}
                                    height={780}
                                    className="ravan-about-slider__image w-100 rounded-4"
                                />
                            </div>
                        ))}
                    </SwiperDynamic>
                </div>
            </div>
            <style jsx global>{`
                .ravan-about-slider-area {
                    overflow: visible;
                }

                .ravan-about-slider {
                    overflow: visible;
                }

                .ravan-about-slider .swiper-slide {
                    width: min(49.5vw, 1040px) !important;
                }

                .ravan-about-slider .about-me-slider-thumb {
                    aspect-ratio: 1.59 / 1;
                    overflow: hidden;
                }

                .ravan-about-slider__image {
                    display: block;
                    height: 100%;
                    object-fit: cover;
                }

                @media (max-width: 991.98px) {
                    .ravan-about-slider .swiper-slide {
                        width: min(86vw, 720px) !important;
                    }
                }

                @media (max-width: 575.98px) {
                    .ravan-about-slider .swiper-slide {
                        width: 88vw !important;
                    }
                }
            `}</style>
        </div>
    );
}
