import Link from "next/link";
import Image from "next/image";

export default function PopularEquipments() {
  return (
    <section>
      <div className="equipments_sec sec-pad-all">
        <div className="container">
          <div className="heading">
            <h2>Popular Equipment Types</h2>
          </div>
          <div className="main_wrapper">
            {equipmentData.map((item, index) => (
              <Link className="equip_col" href={item.linkHref} key={index}>
                <figure>
                  <Image
                    src={item.imgSrc}
                    width={135}
                    height={135}
                    alt="equip_img"
                  ></Image>
                </figure>
                <figcaption>
                  <p>{item.title}</p>
                </figcaption>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const equipmentData = [
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Excavator  Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Bulldozer Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Wheel Loader Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Backhoe Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "CTL Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Grader Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Rigid Dump Truck",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Scraper Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Skidder Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Skid Steer Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Wheel Loader Parts",
  },
  {
    linkHref: "/product-listing",
    imgSrc: "/images/others/equip1.png",
    title: "Grader Parts",
  },
];
