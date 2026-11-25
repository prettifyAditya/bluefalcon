"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Input from "../../atoms/Input";
import Button from "../../atoms/Button";
import CheckoutTotalList from "../../molecules/CheckoutTotalList";
import { useModal } from "@/hooks/useModal";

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

const addressDetailsData = {
  pickup: {
    heading: "Pickup at",
    address:
      "No. 63/A, Hootagalli Industrial Area, Belavadi Post, Mysore, Karnataka 570048,India",
    contactPrefix: "Mobile: ",
    contactNumber: "+91 - 0000000000",
    contactHref: "tel:+910000000000",
    buttonText: "Change pickup Address",
  },
  delivery: {
    heading: "Delivering to",
    address:
      "Unit No. 804, Tower -B, Unitech Business Zone, Golf Course Ext Rd, Sector 50, Gurugram, Haryana",
    contactPrefix: "Mobile: ",
    contactNumber: "+91 - 0000000000",
    contactHref: "tel:+910000000000",
    buttonText: "Change Delivery Address",
  },
};

const formatPrice = (value) => {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export default function AddressDetails() {
  const { openModal } = useModal();
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [formData, setFormData] = useState({ coupon: "" });
  const [activeItems, setActiveItems] = useState({ 1: true });

  const handleChange = (e) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyCoupon = () => {
    console.log("apply coupon:", formData.coupon);
  };

  const handleToggleActive = (id) => {
    setActiveItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleDeliveryChange = (id, method) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, deliveryMethod: method } : item,
      ),
    );
  };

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
              <h3 className="sec_title">Billing Address</h3>
              <div className="cart_list address_list">
                {cartItems.map((item) => {
                  const currentAddress =
                    addressDetailsData[item.deliveryMethod || "pickup"];
                  const isActive = !!activeItems[item.id];

                  return (
                    <div
                      className={`cart_wrap ${isActive ? "active" : ""}`}
                      key={item.id}
                    >
                      <div
                        className={`cart_col ${isActive ? "active" : ""}`}
                        onClick={() => handleToggleActive(item.id)}
                      >
                        <Link
                          href={item.link}
                          className="figure"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Image
                            src={item.image}
                            width={120}
                            height={120}
                            alt="product-img"
                          />
                        </Link>
                        <figcaption>
                          <div className="top_sec">
                            <Link
                              className="pro_name"
                              href={item.link}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {item.name}
                            </Link>
                            <h6 className="price">
                              ₹
                              {formatPrice(
                                item.price * (Number(item.quantity) || 1),
                              )}
                            </h6>
                          </div>
                          <ul className="pro_info">
                            <li>
                              <div className="icon">
                                <Image
                                  src="/icon/weight.svg"
                                  width={22}
                                  height={22}
                                  alt="weight"
                                ></Image>
                              </div>
                              <p>Weight: {item.weight} kg</p>
                            </li>
                          </ul>
                          <div className="lower_wrap">
                            <ul
                              className="choose_option"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <li>
                                <input
                                  type="radio"
                                  name={`delivery_${item.id}`}
                                  id={`pickup_${item.id}`}
                                  checked={item.deliveryMethod === "pickup"}
                                  onChange={() =>
                                    handleDeliveryChange(item.id, "pickup")
                                  }
                                />
                                <div className="in-bx"></div>
                                <p>Pickup at Store</p>
                              </li>
                              <li>
                                <input
                                  type="radio"
                                  name={`delivery_${item.id}`}
                                  id={`delivery_${item.id}`}
                                  checked={item.deliveryMethod === "delivery"}
                                  onChange={() =>
                                    handleDeliveryChange(item.id, "delivery")
                                  }
                                />
                                <div className="in-bx"></div>
                                <p>Delivery</p>
                              </li>
                            </ul>
                            <button
                              type="button"
                              className="moreDetails"
                              aria-label="Toggle details"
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
                        </figcaption>
                      </div>
                      <article>
                        <div className="article_wrap">
                          <div className="address_details">
                            <h6>{currentAddress.heading}</h6>
                            <div className="desc">
                              <p>{currentAddress.address}</p>
                            </div>
                            <div className="lower_wrap">
                              <p>
                                {currentAddress.contactPrefix}
                                <Link href={currentAddress.contactHref}>
                                  {" "}
                                  {currentAddress.contactNumber}
                                </Link>
                              </p>
                              <button
                                type="button"
                                className="changeBtn"
                                key={item.id}
                                onClick={() => openModal("addressPop")}
                              >
                                {currentAddress.buttonText}
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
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
