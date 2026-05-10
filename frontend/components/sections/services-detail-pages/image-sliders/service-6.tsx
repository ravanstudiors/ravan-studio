"use client";

import Image from "next/image";
import SwiperDynamic from "@/components/shared/SwiperDynamic";
import { FaNodeJs, FaDocker } from "react-icons/fa";

import {
  SiFigma,
  SiBlender,
  SiCanva,
  SiFramer,
  SiSketch,
  SiInvision,
} from "react-icons/si";

import {
  FaPaintBrush,
  FaPen,
  FaImage,
  FaLayerGroup,
  FaMagic,
  FaPhotoVideo,
} from "react-icons/fa";

const SLIDES = [
  // UI/UX Design
  {
    name: "Figma",
    icon: SiFigma,
    category: "UI/UX Design",
    color: "#F24E1E",
  },
  {
    name: "Framer",
    icon: SiFramer,
    category: "UI/UX Design",
    color: "#0055FF",
  },
  {
    name: "Sketch",
    icon: SiSketch,
    category: "UI/UX Design",
    color: "#F7B500",
  },
  {
    name: "InVision",
    icon: SiInvision,
    category: "Prototyping",
    color: "#FF3366",
  },

  // Logo & Brand Identity
  {
    name: "Logo Design",
    icon: FaPen,
    category: "Brand Identity",
    color: "#8B5CF6",
  },
  {
    name: "Brand Identity",
    icon: FaLayerGroup,
    category: "Brand Identity",
    color: "#EC4899",
  },

  // Web & Social Graphics
  {
    name: "Canva",
    icon: SiCanva,
    category: "Social Graphics",
    color: "#00C4CC",
  },
  {
    name: "Web Graphics",
    icon: FaImage,
    category: "Web Graphics",
    color: "#F59E0B",
  },
  {
    name: "Visual Design",
    icon: FaPaintBrush,
    category: "Marketing Materials",
    color: "#EF4444",
  },

  // Motion & 3D
  {
    name: "Blender",
    icon: SiBlender,
    category: "3D Design",
    color: "#F5792A",
  },
  {
    name: "Motion Design",
    icon: FaMagic,
    category: "Motion Graphics",
    color: "#6366F1",
  },
  {
    name: "Media Production",
    icon: FaPhotoVideo,
    category: "Video Marketing",
    color: "#10B981",
  },
];
// Services details Section 2 - Image slider (about-me-slider-active)

// const SLIDES = [
//     { src: "/assets/imgs/pages/servicespage/detailServices/img-158.jpg", alt: "orisa" },
//     { src: "/assets/imgs/pages/servicespage/detailServices/img-159.jpg", alt: "orisa" },
//     { src: "/assets/imgs/pages/servicespage/detailServices/img-160.jpg", alt: "orisa" },
//     { src: "/assets/imgs/pages/servicespage/detailServices/img-156.jpg", alt: "orisa" },
//     { src: "/assets/imgs/pages/servicespage/detailServices/img-157.jpg", alt: "orisa" },
// ];

export default function Section2() {
  return (
    <section className="sec-2-services-details at-item-anime-area pt-100 pb-120">
      {/* <SwiperDynamic
                className="swiper about-me-slider-active"
                slidesPerView={5}
                spaceBetween={3}
                loop
                breakpoints={{
                    576: { slidesPerView: 1, spaceBetween: 24 },
                    768: { slidesPerView: 1, spaceBetween: 24 },
                    992: { slidesPerView: 2, spaceBetween: 30 },
                }}
            > */}
      <SwiperDynamic
        className="swiper about-me-slider-active"
        spaceBetween={24}
        loop
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          992: {
            slidesPerView: 4,
          },
        }}
      >
        {/* {SLIDES.map((slide, index) => (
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
                ))} */}
        {SLIDES.map((tech, index) => {
          const Icon = tech.icon;

          return (
            <div
              key={index}
              className="about-me-slider-thumb at-item-anime marque"
            >
              <div className="tech-card-wrapper rounded-4 d-flex flex-column align-items-center justify-content-center text-center p-4">
                <div className="tech-icon mb-3">
                  <Icon size={60} color={tech.color} />
                </div>

                <h6 className="mb-1">{tech.name}</h6>
                <small className="text-muted">{tech.category}</small>
              </div>
            </div>
          );
        })}
      </SwiperDynamic>
      <style jsx>{`
        .slide-image-wrapper {
          position: relative;
          width: 100%;
          height: 200px;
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
