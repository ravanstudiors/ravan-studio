"use client";

import Image from "next/image";
import SwiperDynamic from "@/components/shared/SwiperDynamic";
import { FaNodeJs, FaDocker } from "react-icons/fa";

import {
  SiWordpress,
  SiElementor,
  SiCloudflare,
  SiNginx,
  SiPhp,
  SiMysql,
  SiGit,
  SiJest,
  SiWebpack,
} from "react-icons/si";

import {
  FaShieldAlt,
  FaBolt,
  FaPuzzlePiece,
  FaPaintBrush,
  FaServer,
  FaLock,
  FaCode,
  FaWordpress,
  FaWordpressSimple,
} from "react-icons/fa";

const SLIDES = [
  // Core
  {
    name: "WordPress",
    icon: FaWordpress,
    category: "CMS Platform",
    color: "#21759B",
  },
  {
    name: "PHP",
    icon: SiPhp,
    category: "Backend Language",
    color: "#777BB4",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    category: "Database",
    color: "#4479A1",
  },

  // Custom Themes
  {
    name: "Elementor",
    icon: SiElementor,
    category: "Theme Builder",
    color: "#92003B",
  },
  {
    name: "Custom Themes",
    icon: FaPaintBrush,
    category: "Theme Development",
    color: "#F59E0B",
  },
  {
    name: "Custom Plugins",
    icon: FaPuzzlePiece,
    category: "Plugin Development",
    color: "#8B5CF6",
  },

  // Performance
  {
    name: "Cloudflare",
    icon: SiCloudflare,
    category: "Performance / CDN",
    color: "#F38020",
  },
  {
    name: "Nginx",
    icon: SiNginx,
    category: "Performance / Server",
    color: "#009900",
  },
  {
    name: "Webpack",
    icon: SiWebpack,
    category: "Asset Optimisation",
    color: "#8DD6F9",
  },

  // Security
  {
    name: "Security Setup",
    icon: FaShieldAlt,
    category: "Security",
    color: "#EF4444",
  },
  {
    name: "SSL / HTTPS",
    icon: FaLock,
    category: "Security",
    color: "#10B981",
  },
  {
    name: "Git",
    icon: SiGit,
    category: "Version Control",
    color: "#F05032",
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
