"use client";

import SwiperDynamic from "@/components/shared/SwiperDynamic";

import {
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiSemrush,
  SiYoast,
} from "react-icons/si";

import {
  FaSearch,
  FaChartLine,
  FaFileAlt,
  FaTools,
  FaBolt,
  FaSitemap,
} from "react-icons/fa";

const SLIDES = [
  // Tools
  {
    name: "Google Analytics",
    icon: SiGoogleanalytics,
    category: "Performance Tracking",
    color: "#E37400",
  },
  {
    name: "Search Console",
    icon: SiGooglesearchconsole,
    category: "Technical Audit",
    color: "#4285F4",
  },
  {
    name: "SEMrush",
    icon: SiSemrush,
    category: "SEO Research",
    color: "#FF642D",
  },
  {
    name: "Yoast SEO",
    icon: SiYoast,
    category: "On-page SEO",
    color: "#A4286A",
  },

  // Concepts (fa fallbacks)
  {
    name: "Technical Audit",
    icon: FaTools,
    category: "Technical SEO",
    color: "#6366F1",
  },
  {
    name: "Content Strategy",
    icon: FaFileAlt,
    category: "Content SEO",
    color: "#10B981",
  },
  {
    name: "On-page SEO",
    icon: FaSearch,
    category: "On-page SEO",
    color: "#3B82F6",
  },
  {
    name: "Performance",
    icon: FaBolt,
    category: "Performance Tracking",
    color: "#F59E0B",
  },
  {
    name: "Site Structure",
    icon: FaSitemap,
    category: "Technical SEO",
    color: "#8B5CF6",
  },
  {
    name: "Growth Tracking",
    icon: FaChartLine,
    category: "Performance Tracking",
    color: "#EF4444",
  },
];

export default function Section2() {
  return (
    <section className="sec-2-services-details at-item-anime-area pt-100 pb-120">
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
