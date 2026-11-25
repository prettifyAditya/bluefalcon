"use client";
import { useState } from "react";
import Image from "next/image";
import Input from "../../atoms/Input";
import Textarea from "../../atoms/Textarea";
import Button from "../../atoms/Button";

export default function EquipEnquirePart() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    enquipmentModel: "",
    enquipmentMake: "",
    partNumber: "",
    partDescription: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <section>
      <div className="equip_enquire_sec sec-pad-all">
        <div className="container">
          <div className="main_wrapper flex">
            <figure>
              <Image
                src="/images/home/right_enquip.jpg"
                width={570}
                height={400}
                alt="right_part_img"
              />
            </figure>
            <div className="colB">
              <div className="contact_form">
                <div className="heading">
                  <h4>Find the Right Parts for Your Equipment</h4>
                </div>
                <div className="form form-grid">
                  <Input
                    classname="border"
                    placeholder="Name"
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                  <Input
                    classname="border"
                    placeholder="Email"
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                  <Input
                    classname="border"
                    placeholder="Mobile"
                    type="tel"
                    name="mobile"
                    id="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                  <Input
                    classname="border"
                    placeholder="Equipment Model"
                    type="text"
                    name="enquipmentModel"
                    id="enquipmentModel"
                    value={formData.enquipmentModel}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                  <Input
                    classname="border"
                    placeholder="Equipment Make"
                    type="text"
                    name="enquipmentMake"
                    id="enquipmentMake"
                    value={formData.enquipmentMake}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                  <Input
                    classname="border"
                    placeholder="Part Number"
                    type="text"
                    name="partNumber"
                    id="partNumber"
                    value={formData.partNumber}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                  <Textarea
                    classname="border full"
                    placeholder="Part Description"
                    name="partDescription"
                    id="partDescription"
                    value={formData.partDescription}
                    onChange={handleChange}
                    error="Please enter the details"
                  />
                </div>
                <div className="btn_wrap">
                  <Button
                    classname="solid-primary"
                    buttonText="Submit Quote Request"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
