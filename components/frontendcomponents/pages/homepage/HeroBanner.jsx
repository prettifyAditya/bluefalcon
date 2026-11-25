"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Button from "../../atoms/Button";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroBanner() {
  const swiperRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) return;

    if (isPaused) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }
    setIsPaused((prev) => !prev);
  };
  return (
    <section>
      <div className="hero_banner sec-pad-all">
        <div className="container">
          <div className="main_wrapper flex">
            <figcaption>
              <div className="heading">
                <h1>Find the Right Parts. From the Right Vendor.</h1>
                <p>
                  Search, compare, and order equipment parts from verified
                  vendors with multiple brands, competitive pricing, and
                  dependable supply all in one platform.
                </p>
              </div>
              <div className="btn_wrap">
                <Button
                  classname="solid-primary"
                  buttonText="Browse Parts"
                  linkHref="/product-listing"
                ></Button>
                <Button
                  classname="white-border"
                  buttonText="Become a Vendor"
                ></Button>
              </div>
            </figcaption>
            <div className="figure-wrapper">
              <Swiper
                className="figure_slider"
                modules={[Navigation, Pagination, Autoplay]}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                speed={1000}
                allowTouchMove={false}
                navigation={{
                  prevEl: ".home-banner-prev",
                  nextEl: ".home-banner-next",
                }}
                pagination={{
                  el: ".home-banner-dots",
                  clickable: "true",
                }}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: !isPaused,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                  },
                }}
              >
                {figureSliderData?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <figure>
                      <Image
                        src={item.mediaSrc}
                        width={482}
                        height={482}
                        alt="parts_img"
                      ></Image>
                    </figure>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          <div className="swiper-nav-wrapper">
            <div className="swiper-nav group">
              <button type="button" className="swiper-prev home-banner-prev">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    d="m7 2l10 10L7 22"
                  ></path>
                </svg>
              </button>
              <button
                type="button"
                className={`play-pause-btn ${isPaused ? "paused" : ""}`}
                onClick={toggleAutoplay}
                aria-label={isPaused ? "Play slider" : "Pause slider"}
              ></button>
              <div className="home-banner-dots"></div>
              <button type="button" className="swiper-next home-banner-next">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    d="m7 2l10 10L7 22"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const figureSliderData = [
  {
    mediaSrc: "/images/home/hero-part1.png",
  },
  {
    mediaSrc: "/images/home/hero-part2.png",
  },
  {
    mediaSrc: "/images/home/hero-part3.png",
  },
];
