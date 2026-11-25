"use client";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useModal } from "../../../hooks/useModal";
import Button from "../atoms/Button";

export default function EquipmentPop() {
  const { closeModal } = useModal();
  const { isModal } = useSelector((state) => state.modal);
  const isOpen = isModal === "equipmentPop" || isModal === "addEquipmentPop";
  const [addEquipment, setAddEquipment] = useState(false);
  const [formValues, setFormValues] = useState({
    serialno: "",
    modelname: "",
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };
  useEffect(() => {
    if (isModal === "addEquipmentPop") setAddEquipment(true);
    else if (isModal === "equipmentPop") setAddEquipment(false);
  }, [isModal]);
  return (
    <div className={`model equipment_pop ${isOpen ? "is-open" : ""}`}>
      <button className="close" onClick={() => closeModal()}>
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.75 0.75L23.25 23.25M0.75 23.25L23.25 0.75"
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="model-body">
        <div className="upper_sec">
          {addEquipment && (
            <button
              type="button"
              className="backBtn"
              onClick={() => {
                setAddEquipment(false);
                setFormValues({ serialno: "", modelname: "" });
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="#000"
                  strokeWidth={2}
                  d="M17 2L7 12l10 10"
                ></path>
              </svg>
            </button>
          )}
          <div className="title">
            <h4>My Equipment {!addEquipment && <span>(4)</span>}</h4>
            <p>
              {addEquipment
                ? "Enter your serial number or model name to find your equipment and shop parts that fit."
                : "Select the Equipment you want to Shop Parts for "}
            </p>
          </div>
        </div>
        {!addEquipment && (
          <div className="equipment_search_listing">
            <div className="search_wrapper">
              <div className="search_box">
                <input
                  type="text"
                  name="search"
                  id="search"
                  placeholder="Search your Equipments"
                  className="search_input"
                />
                <button type="button" className="searchBtn">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="#00000061"
                      strokeLinecap="round"
                      strokeWidth={2}
                      d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z"
                    ></path>
                  </svg>
                </button>
              </div>
              <Button
                buttonText="Add"
                classname="addBtn solid-primary"
                onClick={() => setAddEquipment(true)}
                svgpath={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="#fff"
                      strokeLinecap="round"
                      strokeWidth={2}
                      d="M12 20v-8m0 0V4m0 8h8m-8 0H4"
                    ></path>
                  </svg>
                }
              />
            </div>
            <ul className="listing_wrapper">
              {listingData.map((item, index) => (
                <li key={index}>
                  <Link href={item.linkHref}>
                    <Image
                      src={item.imgSrc}
                      width={65}
                      height={40}
                      alt="product_img"
                    />
                    <p>{item.proname}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {addEquipment && (
          <div className="add_equipment_wrapper">
            <div className="equip-form-group">
              <label htmlFor="serialno">
                Serial Number{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 1024 1024"
                >
                  <path
                    fill="#666"
                    d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372"
                  ></path>
                  <path
                    fill="#666"
                    d="M464 336a48 48 0 1 0 96 0a48 48 0 1 0-96 0m72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8"
                  ></path>
                </svg>
              </label>
              <input
                type="text"
                placeholder="Enter Serial Number"
                name="serialno"
                id="serialno"
                className="form-input"
                value={formValues.serialno}
                onChange={handleInputChange}
              />
            </div>
            <div
              className={`equip-form-group ${
                formValues.modelname.trim() !== "" ? "active" : ""
              }`}
            >
              <label htmlFor="modelname">
                Model Name{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 1024 1024"
                >
                  <path
                    fill="#666"
                    d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372"
                  ></path>
                  <path
                    fill="#666"
                    d="M464 336a48 48 0 1 0 96 0a48 48 0 1 0-96 0m72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8"
                  ></path>
                </svg>
              </label>
              <input
                type="text"
                placeholder="Enter Model Number"
                name="modelname"
                id="modelname"
                className="form-input"
                value={formValues.modelname}
                onChange={handleInputChange}
              />
              <div className="dropdown-menu">
                <ul className="listing_wrapper">
                  {listingData.map((item, index) => (
                    <li key={index}>
                      <Link href={item.linkHref}>
                        <Image
                          src={item.imgSrc}
                          width={65}
                          height={40}
                          alt="product_img"
                        />
                        <p>{item.proname}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const listingData = [
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/search-product.png",
    proname: "CP-643 Vibratory Compactor",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/search-product.png",
    proname: "50 Hydraulic Control",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/search-product.png",
    proname: "CP-643 Vibratory Compactor",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/search-product.png",
    proname: "CP-643 Vibratory Compactor",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/search-product.png",
    proname: "CP-643 Vibratory Compactor",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/search-product.png",
    proname: "CP-643 Vibratory Compactor",
  },
];
