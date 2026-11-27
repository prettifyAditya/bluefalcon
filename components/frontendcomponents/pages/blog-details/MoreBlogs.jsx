"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import SwiperButton from "../../atoms/SwiperButton";
import BlogCol from "../../molecules/BlogCol";
import "swiper/css";

const blogsData = [
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog1.jpg",
    title: "How to Choose the Right Parts for Your Heavy Equipment",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog2.jpg",
    title: "5 Signs It’s Time to Replace Your Equipment Parts",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog3.jpg",
    title: "How the Right Parts Can Reduce Equipment Downtime",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog1.jpg",
    title: "How to Choose the Right Parts for Your Heavy Equipment",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog2.jpg",
    title: "5 Signs It’s Time to Replace Your Equipment Parts",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog3.jpg",
    title: "How the Right Parts Can Reduce Equipment Downtime",
    date: "25 August 2026",
  },
];

export default function MoreBlogs() {
  return (
    <div className="more_blogs_sec sec-pad-all">
      <div className="container">
        <div className="upper_sec">
          <div className="heading">
            <h3>More Blogs</h3>
          </div>
          <div className="swiper-nav group secondary-border">
            <SwiperButton classname="swiper-prev more-prev"></SwiperButton>
            <SwiperButton classname="swiper-next more-next"></SwiperButton>
          </div>
        </div>
        <div className="main_wrapper">
          <Swiper
            modules={[Navigation]}
            className="more_slider"
            speed={1000}
            navigation={{
              prevEl: ".more-prev",
              nextEl: ".more-next",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1.2,
                spaceBetween: 10,
              },
              675: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
          >
            {blogsData.map((item, index) => (
              <SwiperSlide key={index}>
                <BlogCol data={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
