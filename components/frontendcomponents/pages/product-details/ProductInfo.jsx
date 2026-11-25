"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Fancybox } from "@fancyapps/ui";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useModal } from "@/hooks/useModal";
import Select from "../../atoms/Select";
import SwiperButton from "../../atoms/SwiperButton";
import Button from "../../atoms/Button";
import "swiper/css";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

export default function ProductInfo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImg = galleryData[activeIndex].imgSrc;
  const [currency, setCurrency] = useState({});
  const { openModal } = useModal();
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setCurrency((prev) => ({ ...prev, [name]: value }));
  };
  useEffect(() => {
    Fancybox.bind("[data-fancybox='product-gallery']", {});
    return () => Fancybox.destroy();
  }, []);
  return (
    <section>
      <div className="product_details_page">
        <div className="container">
          <ul className="breadcrumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/product-listing">Engine</Link>
            </li>
            <li>
              <Link href="/product-listing">
                Air & Hydraulic Starting Systems
              </Link>
            </li>
            <li>
              <Link href="/product-listing">Barring Devices</Link>
            </li>
            <li>
              <Link href="/product-listing" className="active">
                645-9414: Engine Barring Tool
              </Link>
            </li>
          </ul>
          <div className="main_wrapper flex">
            <div className="colA">
              <div className="image_wrapper">
                <div className="display_image">
                  <Link
                    className="figure"
                    href={activeImg}
                    data-fancybox="product-gallery"
                  >
                    <Image
                      key={activeImg}
                      src={activeImg}
                      width={590}
                      height={400}
                      alt="display_img"
                    />
                  </Link>
                </div>
                <div className="image_gallery">
                  <div className="swiper-nav center-full group primary">
                    <SwiperButton classname="swiper-prev gallery-prev"></SwiperButton>
                    <SwiperButton classname="swiper-next gallery-next"></SwiperButton>
                  </div>
                  <Swiper
                    modules={[Navigation]}
                    className="gallery_slider"
                    speed={800}
                    navigation={{
                      prevEl: ".gallery-prev",
                      nextEl: ".gallery-next",
                    }}
                    breakpoints={{
                      0: {
                        slidesPerView: 3,
                        spaceBetween: 10,
                      },
                      540: {
                        slidesPerView: 3,
                        spaceBetween: 10,
                      },
                      768: {
                        slidesPerView: 4,
                        spaceBetween: 10,
                      },
                      992: {
                        slidesPerView: 4,
                        spaceBetween: 15,
                      },
                    }}
                  >
                    {galleryData.map((item, index) => (
                      <SwiperSlide key={index}>
                        <div
                          className={`gallery_col ${index === activeIndex ? "active" : ""}`}
                          onClick={() => setActiveIndex(index)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) =>
                            e.key === "Enter" && setActiveIndex(index)
                          }
                        >
                          <Image
                            src={item.imgSrc}
                            width={122}
                            height={107}
                            alt="gallery-img"
                          ></Image>
                        </div>
                      </SwiperSlide>
                    ))}
                    {galleryData.map(
                      (item, i) =>
                        i !== activeIndex && (
                          <a
                            key={i}
                            href={item.imgSrc}
                            data-fancybox="product-gallery"
                            hidden
                          />
                        ),
                    )}
                  </Swiper>
                </div>
              </div>
            </div>
            <div className="colB">
              <div className="product_info_wrap">
                <h1 className="pro_title">645-9414: Engine Barring Tool</h1>
                <div className="desc">
                  <p>
                    Cat® Engine Barring Tool facilitates manual rotation of the
                    engine crankshaft for maintenance and timing adjustments
                  </p>
                </div>
                <div className="brand_wrap">
                  <p>Brand</p>
                  <figure>
                    <Image
                      src="/images/others/brand_logo.png"
                      width={50}
                      height={35}
                      alt="brand_logo"
                    ></Image>
                  </figure>
                </div>
                <div className="price_wrap">
                  <h4>₹2,229.17 </h4>
                  <Select
                    classname="currency_type border selectbox"
                    name="metric"
                    id="metric"
                    options={metricOptions}
                    onChange={handleSelectChange}
                  />
                </div>
                <div className="btn_wrap">
                  <Button
                    classname="solid-primary"
                    buttonText="Add to Cart"
                  ></Button>
                  <Button
                    classname="border-primary wishlistBtn"
                    buttonText="Add to Wishlist"
                    svgpath={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 1024 1024"
                      >
                        <path
                          fill="#000000A1"
                          d="M923 283.6a260 260 0 0 0-56.9-82.8a264.4 264.4 0 0 0-84-55.5A265.3 265.3 0 0 0 679.7 125c-49.3 0-97.4 13.5-139.2 39q-15 9.15-28.5 20.1q-13.5-10.95-28.5-20.1c-41.8-25.5-89.9-39-139.2-39c-35.5 0-69.9 6.8-102.4 20.3c-31.4 13-59.7 31.7-84 55.5a258.4 258.4 0 0 0-56.9 82.8c-13.9 32.3-21 66.6-21 101.9c0 33.3 6.8 68 20.3 103.3c11.3 29.5 27.5 60.1 48.2 91c32.8 48.9 77.9 99.9 133.9 151.6c92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3c56-51.7 101.1-102.7 133.9-151.6c20.7-30.9 37-61.5 48.2-91c13.5-35.3 20.3-70 20.3-103.3c.1-35.3-7-69.6-20.9-101.9M512 814.8S156 586.7 156 385.5C156 283.6 240.3 201 344.3 201c73.1 0 136.5 40.8 167.7 100.4C543.2 241.8 606.6 201 679.7 201c104 0 188.3 82.6 188.3 184.5c0 201.2-356 429.3-356 429.3"
                        />
                        <path
                          fill="currentColor"
                          fillOpacity={0}
                          d="M679.7 201c-73.1 0-136.5 40.8-167.7 100.4C480.8 241.8 417.4 201 344.3 201c-104 0-188.3 82.6-188.3 184.5c0 201.2 356 429.3 356 429.3s356-228.1 356-429.3C868 283.6 783.7 201 679.7 201"
                        />
                      </svg>
                    }
                  ></Button>
                </div>
                <div className="delivery_options">
                  <h6>Check Delivery Options </h6>
                  <div className="delivery_wrap">
                    <div className="pincode_wrap">
                      <input
                        type="text"
                        placeholder="Enter Pin code"
                        name="pincode"
                        id="pincode"
                      />
                      <button type="submit" className="checkBtn">
                        Check{" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m8 4l8 8l-8 8"
                          />
                        </svg>
                      </button>
                    </div>
                    <p>or</p>
                    <Button
                      classname="gray-border storeBtn"
                      buttonText="Pick Up from a store"
                      onClick={() => openModal("storePop")}
                    />
                  </div>
                  <ul className="delivery_info">
                    <li>Delivery available to 110001</li>
                    <li>Estimated delivery: 2–4 Business Days</li>
                  </ul>
                </div>
                <ul className="warranty_wrap">
                  <li>
                    <Link href="/">Warranty Information</Link>
                  </li>
                  <li>
                    <Link href="/">Return Policy</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="colC">
              <div className="compatible_models">
                <div className="title">
                  <h4>Compatible Models for </h4>
                </div>
                <ul className="models_list">
                  {compatibleModelData.map((item, index) => (
                    <li key={index}>
                      <h6>{item.title}</h6>
                      <p>{item.desc}</p>
                    </li>
                  ))}
                  <Button
                    classname="border-primary"
                    buttonText="View More"
                    svgpath={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m8 4l8 8l-8 8"
                        />
                      </svg>
                    }
                  />
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const galleryData = [
  {
    imgSrc: "/images/others/product_gallery1.png",
  },
  {
    imgSrc: "/images/others/product_gallery2.png",
  },
  {
    imgSrc: "/images/others/product_gallery3.png",
  },
  {
    imgSrc: "/images/others/product_gallery4.png",
  },
];

const metricOptions = [
  { label: "INR", value: "INR" },
  { label: "US", value: "US" },
];

const compatibleModelData = [
  {
    title: "Power Module",
    desc: "PMG3516",
  },
  {
    title: "Engine",
    desc: "C175-16 G3520J G3520H G3516C G3516J G3516H 3512PETROL 3516C 3516E 3512C 3516PETROLEUM",
  },
  {
    title: "Petroleum Engine",
    desc: "2016 3516 3512 3516C 3516B 3512E 3512C 3512B C175-16",
  },
  {
    title: "Locomotive Engine",
    desc: "C175-16 3508C 3516C 3516B 3508B 3512E 3512C 3512B",
  },
];
