"use client";
import Image from "next/image";
import Button from "../../atoms/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

export default function HeroSection() {
  return (
    <section>
      <div className="hero_section">
        <div className="container">
          <div className="main_wrapper">
            <div className="heading">
              <h1>Partner with us to Grow Your Business</h1>
              <div className="desc">
                <p>
                  Connect with a wider network of buyers and grow your business
                  through our platform.
                </p>
              </div>
              <Button classname="solid-primary" buttonText="Become a Vendor" />
            </div>
            <div className="mobile_wrapper">
              <div className="notch"></div>
              <div className="hand_vector">
                <Image
                  src="/images/vendor/hand-frame.png"
                  width={425}
                  height={600}
                  alt="mobile frame"
                ></Image>
              </div>
              <div className="phone_screen">
                <Swiper
                  className="screen_slider"
                  modules={[Autoplay]}
                  direction="vertical"
                  speed={2000}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                >
                  {screenData.map((item, index) => (
                    <SwiperSlide key={index}>
                      <figure>
                        <Image
                          src={item.imgSrc}
                          width={200}
                          height={420}
                          alt="screen-image"
                        ></Image>
                      </figure>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className="insights_wrap">
              {insightData.map((item, index) => (
                <div className="insights_col" key={index}>
                  <div className="icon">
                    <Image
                      src={item.iconSrc}
                      width={50}
                      height={50}
                      alt="icon"
                    />
                  </div>
                  <div className="info">
                    <h6>{item.title}</h6>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const insightData = [
  {
    iconSrc: "/images/vendor/vendor1.svg",
    title: "100+",
    desc: "Verified Vendors",
  },
  {
    iconSrc: "/images/vendor/vendor2.svg",
    title: "10K+",
    desc: "Active Buyers",
  },
  {
    iconSrc: "/images/vendor/vendor3.svg",
    title: "12",
    desc: "Cities Served",
  },
];

const screenData = [
  {
    imgSrc: "/images/vendor/screen1.jpg",
  },
  {
    imgSrc: "/images/vendor/screen2.jpg",
  },
  {
    imgSrc: "/images/vendor/screen3.jpg",
  },
  {
    imgSrc: "/images/vendor/screen4.jpg",
  },
];
