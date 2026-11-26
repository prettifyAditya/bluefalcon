"use client";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import SwiperButton from "../../atoms/SwiperButton";
import "swiper/css";
import "swiper/css/navigation";

export default function TrustedVendors() {
  return (
    <section>
      <div className="trusted_vendors sec-pad-all">
        <div className="heading">
          <h2>Trusted by Vendors Across the Country</h2>
        </div>
        <div className="main_wrapper">
          <div className="swiper-nav center-full">
            <SwiperButton classname="swiper-prev vendor-prev" />
            <SwiperButton classname="swiper-next vendor-next" />
          </div>
          <Swiper
            className="vendor_slider"
            modules={[Navigation]}
            speed={1000}
            centeredSlides={true}
            centeredSlidesBounds={true}
            navigation={{
              prevEl: ".vendor-prev",
              nextEl: ".vendor-next",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              991: {
                slidesPerView: 2.5,
                spaceBetween: 80,
              },
            }}
          >
            {vendorData.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="vendor_col">
                  <div className="icon">
                    <Image
                      src={item.iconSrc}
                      width={70}
                      height={70}
                      alt="avatar"
                    ></Image>
                  </div>
                  <div className="desc">
                    <p>{item.testimony}</p>
                  </div>
                  <div className="user_info">
                    <h6>{item.name}</h6>
                    <p>{item.design}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

const vendorData = [
  {
    iconSrc: "/icon/user_avatar.png",
    testimony:
      "Great platform to expand our reach and connect with genuine buyers. We’ve seen a steady flow of relevant enquiries since joining.",
    name: "Rajiv Mehta",
    design: "Equipment Solutions",
  },
  {
    iconSrc: "/icon/user_avatar.png",
    testimony:
      "Great platform to expand our reach and connect with genuine buyers. We’ve seen a steady flow of relevant enquiries since joining.",
    name: "Rajiv Mehta",
    design: "Equipment Solutions",
  },
  {
    iconSrc: "/icon/user_avatar.png",
    testimony:
      "Great platform to expand our reach and connect with genuine buyers. We’ve seen a steady flow of relevant enquiries since joining.",
    name: "Rajiv Mehta",
    design: "Equipment Solutions",
  },
  {
    iconSrc: "/icon/user_avatar.png",
    testimony:
      "Great platform to expand our reach and connect with genuine buyers. We’ve seen a steady flow of relevant enquiries since joining.",
    name: "Rajiv Mehta",
    design: "Equipment Solutions",
  },
];
