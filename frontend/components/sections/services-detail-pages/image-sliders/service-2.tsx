"use client";

import Image from "next/image";
import SwiperDynamic from "@/components/shared/SwiperDynamic";
import { FaNodeJs, FaDocker } from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGraphql,
  SiFirebase,
  SiSupabase,
  SiPrisma,
  SiRedis,
  SiTypescript,
  SiJsonwebtokens,
} from "react-icons/si";

const SLIDES = [
  {
    name: "Node.js",
    icon: FaNodeJs,
    category: "Backend Runtime",
    color: "#3C873A",
  },



  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    category: "Relational Database",
    color: "#336791",
  },

  {
    name: "MySQL",
    icon: SiMysql,
    category: "Database",
    color: "#4479A1",
  },

  {
    name: "Redis",
    icon: SiRedis,
    category: "Caching",
    color: "#DC382D",
  },

  {
    name: "JWT Auth",
    icon: SiJsonwebtokens,
    category: "Authentication",
    color: "#F59E0B",
  },

  {
    name: "TypeScript",
    icon: SiTypescript,
    category: "Language",
    color: "#3178C6",
  },

  {
    name: "Firebase",
    icon: SiFirebase,
    category: "Backend Platform",
    color: "#FFCA28",
  },

  {
    name: "Supabase",
    icon: SiSupabase,
    category: "Database Platform",
    color: "#3ECF8E",
  },
  
  {
    name: "GraphQL",
    icon: SiGraphql,
    category: "API Query Language",
    color: "#E10098",
  },

  {
    name: "MongoDB",
    icon: SiMongodb,
    category: "NoSQL Database",
    color: "#4DB33D",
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
