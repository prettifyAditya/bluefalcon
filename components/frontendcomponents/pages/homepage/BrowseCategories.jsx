"use client";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import SwiperButton from "../../atoms/SwiperButton";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function BrowseCategories() {
  return (
    <section>
      <div className="browse_categories sec-pad-all">
        <div className="container">
          <div className="upper_sec">
            <div className="heading">
              <h2>Browse Parts by Category</h2>
            </div>
            <div className="swiper-nav group secondary-border">
              <SwiperButton classname="swiper-prev category-prev" />
              <div className="category-fraction"></div>
              <SwiperButton classname="swiper-next category-next" />
            </div>
          </div>
          <Swiper
            className="category_slider"
            modules={[Navigation, Pagination]}
            speed={1000}
            navigation={{
              prevEl: ".category-prev",
              nextEl: ".category-next",
            }}
            pagination={{
              el: ".category-fraction",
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
              },
            }}
          >
            {categoryData.map((item, index) => (
              <SwiperSlide key={index}>
                <Link className="category_col" href={item.linkHref}>
                  <figure>
                    <Image
                      src={item.imgSrc}
                      width={180}
                      height={180}
                      alt="category_img"
                    />
                  </figure>
                  <figcaption>
                    <p>{item.title}</p>
                  </figcaption>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

const categoryData = [
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category1.png",
    title: "Attachments",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category2.png",
    title: "Cabs",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category3.png",
    title: "Drivetrain",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category4.png",
    title: "Engine",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category1.png",
    title: "Attachments",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category2.png",
    title: "Cabs",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category3.png",
    title: "Drivetrain",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/category4.png",
    title: "Engine",
  },
];
