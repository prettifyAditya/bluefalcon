"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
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
    nonReturnable: true,
    price: 2229.17,
    quantity: 1,
    inStock: true,
  },
  {
    id: 2,
    name: "645-9414: Engine Barring Tool",
    image: "/images/others/cart_img.png",
    link: "/product-listing",
    weight: 0.13,
    nonReturnable: true,
    price: 2229.17,
    quantity: 1,
    inStock: true,
  },
  {
    id: 3,
    name: "645-9414: Engine Barring Tool",
    image: "/images/others/cart_img.png",
    link: "/product-listing",
    weight: 0.13,
    nonReturnable: true,
    price: 2229.17,
    quantity: 1,
    inStock: true,
  },
];

const formatPrice = (value) => {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export default function CartDetails() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [formData, setFormData] = useState({ coupon: "" });

  const handleChange = (e) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyCoupon = () => {
    console.log("apply coupon:", formData.coupon);
  };

  const handleIncrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: (Number(item.quantity) || 0) + 1 }
          : item,
      ),
    );
  };

  const handleDecrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, (Number(item.quantity) || 1) - 1) }
          : item,
      ),
    );
  };

  const handleQuantityChange = (id, value) => {
    const cleanVal = value.replace(/[^0-9]/g, "");
    if (cleanVal === "") {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: "" } : item)),
      );
    } else {
      const num = parseInt(cleanVal, 10);
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: num < 1 ? 1 : num } : item,
        ),
      );
    }
  };

  const handleQuantityBlur = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && (!item.quantity || Number(item.quantity) < 1)
          ? { ...item, quantity: 1 }
          : item,
      ),
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItemsCount = cartItems.reduce(
    (acc, item) => acc + (Number(item.quantity) || 0),
    0,
  );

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
              <div className="total_items">
                <p>
                  {totalItemsCount} {totalItemsCount === 1 ? "Item" : "Items"}{" "}
                  Added
                </p>
                <Button
                  classname="primary-border"
                  buttonText="Add more items"
                  linkHref="/product-listing"
                />
              </div>
              <div className="cart_list">
                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div className="cart_col" key={item.id}>
                      <Link href={item.link} className="figure">
                        <Image
                          src={item.image}
                          width={120}
                          height={120}
                          alt="product-img"
                        />
                      </Link>
                      <figcaption>
                        <Link className="pro_name" href={item.link}>
                          {item.name}
                        </Link>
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
                          <li>
                            <div className="icon">
                              <Image
                                src="/icon/box.svg"
                                width={22}
                                height={22}
                                alt="weight"
                              ></Image>
                            </div>
                            <p>Non-Returnable</p>
                          </li>
                        </ul>
                        <div className="lower_wrap">
                          <div className="quantity_wrap">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => handleDecrement(item.id)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                              >
                                <path
                                  fill="none"
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeWidth={2}
                                  d="M20 12H4"
                                />
                              </svg>
                            </button>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={item.quantity}
                              onChange={(e) =>
                                handleQuantityChange(item.id, e.target.value)
                              }
                              onBlur={() => handleQuantityBlur(item.id)}
                              aria-label="Quantity"
                            />
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => handleIncrement(item.id)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                              >
                                <path
                                  fill="none"
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeWidth={2}
                                  d="M12 20v-8m0 0V4m0 8h8m-8 0H4"
                                />
                              </svg>
                            </button>
                          </div>
                          <button
                            type="button"
                            className="deleteBtn"
                            aria-label="Delete item"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={18}
                              height={18}
                              viewBox="0 0 32 32"
                            >
                              <path
                                fill="currentColor"
                                d="M13.5 6.5V7h5v-.5a2.5 2.5 0 0 0-5 0m-2 .5v-.5a4.5 4.5 0 1 1 9 0V7H28a1 1 0 1 1 0 2h-1.508L24.6 25.568A5 5 0 0 1 19.63 30h-7.26a5 5 0 0 1-4.97-4.432L5.508 9H4a1 1 0 0 1 0-2zM9.388 25.34a3 3 0 0 0 2.98 2.66h7.263a3 3 0 0 0 2.98-2.66L24.48 9H7.521zM13 12.5a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0v-10a1 1 0 0 1 1-1m7 1a1 1 0 1 0-2 0v10a1 1 0 1 0 2 0z"
                              ></path>
                            </svg>
                          </button>
                        </div>
                      </figcaption>
                      <div className="price_wrap">
                        <h6 className="price">
                          ₹
                          {formatPrice(
                            item.price * (Number(item.quantity) || 1),
                          )}
                        </h6>
                        <div className="lower_wrap">
                          <div className="available_wrap">
                            <p>
                              Availibility{" "}
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={16}
                                height={16}
                                viewBox="0 0 1024 1024"
                              >
                                <path
                                  fill="currentColor"
                                  d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372"
                                ></path>
                                <path
                                  fill="currentColor"
                                  d="M464 336a48 48 0 1 0 96 0a48 48 0 1 0-96 0m72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8"
                                ></path>
                              </svg>
                            </p>
                            <div className="dropdown">
                              <p>
                                Availability based on estimated pickup times
                                from your local dealer store. Please call the
                                ordering store if you need help expediting this
                                order sooner than listed.
                              </p>
                            </div>
                          </div>
                          <div className="stock">In stock</div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty_cart">
                    <p>Your bag is currently empty.</p>
                    <Button
                      classname="primary-border"
                      buttonText="Shop Now"
                      linkHref="/product-listing"
                    />
                  </div>
                )}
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
                buttonText="Proceed to Checkout"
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
