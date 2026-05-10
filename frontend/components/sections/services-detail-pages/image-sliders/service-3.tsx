"use client";

import SwiperDynamic from "@/components/shared/SwiperDynamic";

import {
  SiWoocommerce,
  SiShopify,
  SiBigcommerce,
  SiPrestashop,
  SiWix,
  SiSquarespace,
} from "react-icons/si";

const SLIDES = [
  {
    name: "WooCommerce",
    icon: SiWoocommerce,
    category: "eCommerce CMS",
    color: "#7F54B3",
  },
  {
    name: "Shopify",
    icon: SiShopify,
    category: "eCommerce CMS",
    color: "#96BF48",
  },
  {
    name: "BigCommerce",
    icon: SiBigcommerce,
    category: "eCommerce CMS",
    color: "#34313F",
  },
  {
    name: "PrestaShop",
    icon: SiPrestashop,
    category: "eCommerce CMS",
    color: "#DF0067",
  },
  {
    name: "Wix",
    icon: SiWix,
    category: "eCommerce CMS",
    color: "#FAAD4D",
  },
  {
    name: "Squarespace",
    icon: SiSquarespace,
    category: "eCommerce CMS",
    color: "#121212",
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
