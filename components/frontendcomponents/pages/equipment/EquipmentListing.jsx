import Link from "next/link";
import Button from "../../atoms/Button";
import EquipmentCol from "../../molecules/EquipmentCol";

export default function EquipmentListing() {
  return (
    <section>
      <div className="equipment_listing">
        <div className="container">
          <ul className="breadcrumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/equipment" className="active">
                Equipment
              </Link>
            </li>
          </ul>
          <div className="title">
            <h2>
              My Equipment <span>(8)</span>
            </h2>
            <div className="search_wrapper">
              <input
                type="text"
                name="searchEquip"
                id="searchEquip"
                placeholder="Search your Equipments"
                className="search_input"
              />
              <Button
                classname="addEquipBtn solid-primary"
                buttonText="Add Equipment"
                svgpath={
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
                      d="M4 12h16m-8 8V4"
                    ></path>
                  </svg>
                }
              />
            </div>
          </div>
          <div className="main_wrapper">
            {equipmentData.map((item, index) => (
              <EquipmentCol
                key={index}
                imgSrc={item.imgSrc}
                proname={item.proname}
                linkHref={item?.linkHref}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const equipmentData = [
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "50 Hydraulic Control",
    linkHref: "/product-listing",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "205 Excavator",
    linkHref: "/product-listing",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "773 Off-Highway Truck",
    linkHref: "/product-listing",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "D10 Dozer",
    linkHref: "/product-listing",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "50 Hydraulic Control",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "205 Excavator",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "773 Off-Highway Truck",
  },
  {
    imgSrc: "/images/others/equipment_image.png",
    proname: "D10 Dozer",
  },
];
