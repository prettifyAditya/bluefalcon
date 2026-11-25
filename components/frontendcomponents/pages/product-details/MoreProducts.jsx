"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import SwiperButton from "../../atoms/SwiperButton";
import ProductCard from "../../molecules/ProductCard";
import "swiper/css";
import "swiper/css/navigation";

export default function MoreProducts() {
  return (
    <div className="more_products sec-pad-all">
      <div className="container">
        <div className="upper_sec">
          <div className="heading">
            <h2>More Products</h2>
          </div>
          <div className="swiper-nav group secondary-border">
            <SwiperButton classname="swiper-prev more-prev" />
            <SwiperButton classname="swiper-next more-next" />
          </div>
        </div>
        <div className="main_wrapper">
          <Swiper
            className="more_products_slider"
            modules={[Navigation]}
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
              768: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              991: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
          >
            {productData.map((item, index) => (
              <SwiperSlide key={index}>
                <ProductCard data={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

const productData = [
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
      {
        title: "Operation",
        value: "13446",
      },
      {
        title: "other",
        value: "57383",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
];
