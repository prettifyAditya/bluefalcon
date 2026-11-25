"use client";
import Image from "next/image";
import Button from "../../atoms/Button";
import { useModal } from "@/hooks/useModal";

export default function SelectedProduct({
  imgSrc = "",
  title = "",
  desc = "",
}) {
  const { openModal } = useModal();
  return (
    <div className="selected_product">
      <div className="product_details">
        <figure>
          <Image src={imgSrc} width={80} height={60} alt="product_img" />
        </figure>
        <figcaption>
          <h6>{title}</h6>
          <p>{desc}</p>
          <Button
            classname="secondary-border"
            buttonText="Change"
            onClick={() => openModal("addEquipmentPop")}
          />
        </figcaption>
      </div>
      <div className="check_box">
        <div className="in-bx"></div>
        <p>
          Refining results for <span>303.5</span>
        </p>
        <input type="checkbox" name="results" id="results" />
      </div>
    </div>
  );
}
