"use client";
import Image from "next/image";
import { useModal } from "@/hooks/useModal";

export default function PartsDiagram() {
  const { openModal } = useModal();
  return (
    <section>
      <div className="parts_diagram">
        <div className="main_wrapper flex">
          <figcaption>
            <h4>Parts diagram for 645-9414</h4>
            <p>View Detailed Parts Diagrams</p>
            <button
              type="button"
              className="equipBtn"
              onClick={() => openModal("addEquipmentPop")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 12h16m-8 8V4"
                ></path>
              </svg>
              Enter your equipment serial number
            </button>
          </figcaption>
          <figure>
            <Image
              src="/images/product/diagram_part.png"
              width={700}
              height={232}
              alt="part_diagram"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
