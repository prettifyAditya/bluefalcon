"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useModal } from "@/hooks/useModal";
import Button from "@/components/frontendcomponents/atoms/Button";

export default function StoreLocation() {
  const { closeModal } = useModal();
  const { isModal } = useSelector((state) => state.modal);
  return (
    <div
      className={`model store_location ${isModal === "storePop" ? "is-open" : ""}`}
    >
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
        <div className="title">
          <h2>Select Store Location</h2>
          <p>
            Enter your location below to find price and availability information
            from local dealers.
          </p>
          <div className="search_box">
            <input
              type="text"
              name="search"
              id="search"
              placeholder="New Delhi, Delhi, India"
              className="search_input"
            />
            <button type="button" className="searchBtn">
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
                  d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z"
                ></path>
              </svg>
            </button>
          </div>
        </div>
        <ul className="store_listing">
          {storeData.map((item, index) => (
            <li key={index}>
              <input
                type="radio"
                name="storeSelect"
                id={`storeSelect${index}`}
              />
              <div className="in-bx"></div>
              <div className="store_details">
                <h6>{item.storeName}</h6>
                <p className="store_city">{item.storeCity}</p>
                <p className="store_add">{item.storeAdd}</p>
              </div>
              <div className="store_distance">
                <p>{item.storeDistance}</p>
                <button type="button" className="selectBtn">
                  Select
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const storeData = [
  {
    storeName: "Gainwell Commosales Private Limited",
    storeCity: "Greater Noida (Non Mining)",
    storeAdd: "1-C/1 Eco Tech -2, Udyog Vihar, U.P. 201306",
    storeDistance: "28.7 km",
  },
  {
    storeName: "Gainwell Commosales Private Limited",
    storeCity: "Greater Noida (Non Mining)",
    storeAdd: "1-C/1 Eco Tech -2, Udyog Vihar, U.P. 201306",
    storeDistance: "28.7 km",
  },
  {
    storeName: "Gainwell Commosales Private Limited",
    storeCity: "Greater Noida (Non Mining)",
    storeAdd: "1-C/1 Eco Tech -2, Udyog Vihar, U.P. 201306",
    storeDistance: "28.7 km",
  },
  {
    storeName: "Gainwell Commosales Private Limited",
    storeCity: "Greater Noida (Non Mining)",
    storeAdd: "1-C/1 Eco Tech -2, Udyog Vihar, U.P. 201306",
    storeDistance: "28.7 km",
  },
];
