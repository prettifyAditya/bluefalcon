"use client";
import { useState } from "react";
import { useModal } from "@/hooks/useModal";
import Input from "../../atoms/Input";
import Button from "../../atoms/Button";

export default function AddressPop() {
  const { closeModal, isModal } = useModal();
  const [formData, setFormData] = useState({
    name: "",
    pincode: "",
    companyName: "",
    phone: "",
    address: "",
    locality: "",
    city: "",
    state: "",
    gst: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <div
      className={`model address-pop ${isModal === "addressPop" ? "is-open" : ""}`}
    >
      <button
        type="button"
        className="close"
        aria-label="Close menu"
        onClick={closeModal}
      >
        <svg
          width={26}
          height={26}
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.5 0.5L25.5 25.5M0.5 25.5L25.5 0.5"
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="model-body">
        <div className="title">
          <h4>Add New Address</h4>
        </div>
        <div className="form">
          <div className="form-grid">
            <Input
              placeholder="Name"
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              placeholder="Pin Code"
              type="text"
              name="pincode"
              id="pincode"
              value={formData.pincode}
              onChange={handleChange}
            />
            <Input
              placeholder="Company Name"
              type="text"
              name="companyName"
              id="companyName"
              value={formData.companyName}
              onChange={handleChange}
            />
            <Input
              placeholder="Phone"
              type="text"
              name="phone"
              id="phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <Input
              placeholder="Locality/ Town"
              type="text"
              name="locality"
              id="locality"
              value={formData.locality}
              onChange={handleChange}
            />
            <Input
              placeholder="City/ District"
              type="text"
              name="city"
              id="city"
              value={formData.city}
              onChange={handleChange}
            />
            <Input
              placeholder="State"
              type="text"
              name="state"
              id="state"
              value={formData.state}
              onChange={handleChange}
            />
            <Input
              placeholder="GST No. (optional)"
              type="text"
              name="gst"
              id="gst"
              value={formData.gst}
              onChange={handleChange}
            />
            <Input
              classname="full"
              placeholder="Address ( House No, Building, Street, Area)"
              type="text"
              name="address"
              id="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
          <div className="disclaimer">
            <div className="check-box">
              <input type="checkbox" name="default" />
              <div className="in-bx"></div>
            </div>
            <p>Make this my default address</p>
          </div>
          <Button classname="solid-primary" buttonText="add address" />
        </div>
      </div>
    </div>
  );
}
