"use client";
import { useState } from "react";
import Input from "../../atoms/Input";
import Textarea from "../../atoms/Textarea";
import Button from "../../atoms/Button";

export default function BlogOverview({ websiteContent = "" }) {
  const [formData, setFormData] = useState({
    companyName: "",
    phone: "",
    email: "",
    message: "",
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
    <div className="blog_overview sec-pad-all">
      <div className="container">
        <div className="main_wrapper flex">
          <div className="colA">
            <div
              className="website-content"
              dangerouslySetInnerHTML={{ __html: websiteContent }}
            ></div>
          </div>
          <div className="colB">
            <div className="enquire_form">
              <form action="" className="form">
                <div className="heading">
                  <h3>Enquire Today for the Parts Your Equipment Needs</h3>
                </div>
                <div className="form-grid">
                  <Input
                    type="text"
                    label="Company Name *"
                    name="companyName"
                    id="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    required
                  />
                  <Input
                    type="email"
                    label="Email *"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <Textarea
                    label="Message *"
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
                <div className="submit-grp">
                  <Button
                    classname="solid-primary"
                    buttonText="Enquire Now"
                  ></Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
