"use client";
import Link from "next/link";
import Image from "next/image";
import { Fragment, useState } from "react";
import Input from "../../atoms/Input";
import Button from "../../atoms/Button";
import CheckoutTotalList from "../../molecules/CheckoutTotalList";

const initialCartItems = [
  {
    id: 1,
    name: "645-9414: Engine Barring Tool",
    image: "/images/others/cart_img.png",
    link: "/product-listing",
    weight: 0.13,
    price: 2229.17,
    quantity: 1,
    inStock: true,
    deliveryMethod: "pickup",
  },
  {
    id: 2,
    name: "645-9414: Engine Barring Tool",
    image: "/images/others/cart_img.png",
    link: "/product-listing",
    weight: 0.13,
    price: 2229.17,
    quantity: 1,
    inStock: true,
    deliveryMethod: "pickup",
  },
  {
    id: 3,
    name: "645-9414: Engine Barring Tool",
    image: "/images/others/cart_img.png",
    link: "/product-listing",
    weight: 0.13,
    price: 2229.17,
    quantity: 1,
    inStock: true,
    deliveryMethod: "pickup",
  },
];

const formatPrice = (value) => {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const addressdata = [
  {
    id: 1,
    heading: "Delivery Address",
    username: "Deepak",
    address:
      "Unit No. 804, Tower -B, Unitech Business Zone, Golf Course Ext Rd, Sector 50, Gurugram, Haryana",
    contactPrefix: "Mobile: ",
    contactNumber: "+91 - 9953750281",
    contactHref: "tel:+919953750281",
    productData: [
      {
        imgSrc: "/images/others/cart_img.png",
        title: "645-9414: Engine Barring Tool",
        linkHref: "/product-listing",
        price: "₹2,229.17 ",
      },
      {
        imgSrc: "/images/others/cart_img.png",
        title: "645-9414: Engine Barring Tool",
        linkHref: "/product-listing",
        price: "₹2,229.17 ",
      },
      {
        imgSrc: "/images/others/cart_img.png",
        title: "645-9414: Engine Barring Tool",
        linkHref: "/product-listing",
        price: "₹2,229.17 ",
      },
    ],
  },
  {
    id: 2,
    heading: "Pickup Address",
    username: "Mysore",
    address:
      "No. 63/A, Hootagalli Industrial Area, Belavadi Post, Mysore, Karnataka 570048,India",
    contactPrefix: "Mobile: ",
    contactNumber: "+91 - 0000000000",
    contactHref: "tel:+910000000000",
    productData: [
      {
        imgSrc: "/images/others/cart_img.png",
        title: "645-9414: Engine Barring Tool",
        linkHref: "/product-listing",
        price: "₹2,229.17 ",
      },
      {
        imgSrc: "/images/others/cart_img.png",
        title: "645-9414: Engine Barring Tool",
        linkHref: "/product-listing",
        price: "₹2,229.17 ",
      },
      {
        imgSrc: "/images/others/cart_img.png",
        title: "645-9414: Engine Barring Tool",
        linkHref: "/product-listing",
        price: "₹2,229.17 ",
      },
    ],
  },
];

export default function PaymentDetails() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [formData, setFormData] = useState({ coupon: "" });
  const [activeItems, setActiveItems] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyCoupon = () => {
    console.log("apply coupon:", formData.coupon);
  };
  const handleToggle = (id) =>
    setActiveItems((prev) => (prev === id ? null : id));

  const totalMrp = cartItems.reduce(
    (acc, item) => acc + item.price * (Number(item.quantity) || 0),
    0,
  );
  const discountOnMrp = 0;
  const sgst = totalMrp * 0.09;
  const cgst = totalMrp * 0.09;
  const totalWeight = cartItems.reduce(
    (acc, item) => acc + item.weight * (Number(item.quantity) || 0),
    0,
  );
  const couponDiscount = 0;
  const totalAmount = totalMrp - discountOnMrp + sgst + cgst - couponDiscount;

  const checkoutItems = [
    { label: "Total MRP", amount: `₹${formatPrice(totalMrp)}`, classname: "" },
    {
      label: "Discount on MRP",
      amount: ` -₹${formatPrice(discountOnMrp)}`,
      classname: "green",
    },
    { label: "SGST", amount: ` ₹${formatPrice(sgst)}`, classname: "" },
    { label: "CGST", amount: ` ₹${formatPrice(cgst)}`, classname: "" },
    {
      label: "Total Weight",
      amount: ` ${totalWeight.toFixed(2)} kg`,
      classname: "",
    },
    {
      label: "Coupon Discount",
      amount: ` ₹${formatPrice(couponDiscount)}`,
      classname: "",
    },
    { label: "Shipping Fee ", amount: " Free", classname: "green" },
  ];
  return (
    <section>
      <div className="checkout-main">
        <div className="container">
          <div className="main_wrapper flex">
            <div className="colA">
              <h3 className="sec_title">Choose Payment Mode</h3>
              <div className="payment_wrapper">
                <div className="payment_col">
                  <input type="radio" name="payment" id="cod" />
                  <div className="in-bx"></div>
                  <span>COD</span>
                </div>
                <div className="payment_col">
                  <input type="radio" name="payment" id="online" />
                  <div className="in-bx"></div>
                  <span>Online Payment</span>
                </div>
              </div>
              {addressdata.map((item) => {
                const isActive = activeItems === item.id;
                return (
                  <Fragment key={item.id}>
                    <h3 className="sec_title">{item.heading}</h3>
                    <div className={`payment_wrap ${isActive ? "active" : ""}`}>
                      <div
                        className="payment_col"
                        onClick={() => handleToggle(item.id)}
                      >
                        <h6>{item.username}</h6>
                        <div className="desc">
                          <p>{item.address}</p>
                        </div>
                        <div className="lower_wrap">
                          <p>
                            {item.contactPrefix}
                            <Link
                              href={item.contactHref}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {item.contactNumber}
                            </Link>
                          </p>
                          <button
                            type="button"
                            className="moreDetails"
                            aria-label="Toggle details"
                            aria-expanded={isActive}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={18}
                              height={18}
                              viewBox="0 0 24 24"
                            >
                              <path
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="m4 9l8 8l8-8"
                              ></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                      <article>
                        <div className="article_wrap">
                          <div className="product_wrap">
                            <h6>Products</h6>
                            <div className="product_grid">
                              {item.productData.map((product, index) => (
                                <div className="product_col" key={index}>
                                  <Link
                                    className="figure"
                                    href={product.linkHref}
                                  >
                                    <Image
                                      src={product.imgSrc}
                                      width={72}
                                      height={72}
                                      alt={product.title}
                                    />
                                  </Link>
                                  <figcaption>
                                    <Link
                                      className="title"
                                      href={product.linkHref}
                                    >
                                      {product.title}
                                    </Link>
                                    <p>{product.price}</p>
                                  </figcaption>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  </Fragment>
                );
              })}
            </div>
            <div className="colB">
              <div className="coupon_section">
                <h6>Coupons</h6>
                <div className="coupon_wrap form">
                  <Input
                    type="text"
                    value={formData.coupon}
                    onChange={handleChange}
                    placeholder="Enter coupon code"
                    name="coupon"
                    id="coupon"
                  />
                  <Button
                    classname="primary-border"
                    buttonText="Apply"
                    onClick={handleApplyCoupon}
                  />
                  <p></p>
                </div>
              </div>
              <CheckoutTotalList
                buttonText="Continue"
                items={checkoutItems}
                totalAmount={`₹${formatPrice(totalAmount)}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
