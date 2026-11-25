"use client";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Grid } from "swiper/modules";
import SwiperButton from "../../atoms/SwiperButton";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/grid";

export default function PartsMake() {
  return (
    <section>
      <div className="parts_make sec-pad-all">
        <div className="container">
          <div className="upper_sec">
            <div className="heading">
              <h2>Parts by make</h2>
            </div>
            <div className="swiper-nav group secondary-border">
              <SwiperButton classname="swiper-prev parts-prev" />
              <div className="parts-fraction"></div>
              <SwiperButton classname="swiper-next parts-next" />
            </div>
          </div>
          <Swiper
            className="parts_slider"
            modules={[Navigation, Pagination, Grid]}
            speed={1000}
            navigation={{
              prevEl: ".parts-prev",
              nextEl: ".parts-next",
            }}
            pagination={{
              el: ".parts-fraction",
              type: "fraction",
              clickable: "true",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 20,
                grid: {
                  rows: 2,
                  fill: "row",
                },
              },
            }}
          >
            {partsData.map((item, index) => (
              <SwiperSlide key={index}>
                <Link className="parts_col" href={item.linkHref}>
                  <Image
                    src={item.imgSrc}
                    width={160}
                    height={105}
                    alt="parts_img"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

const partsData = [
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/parts1.png",
  },
];
