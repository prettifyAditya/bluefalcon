"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useModal } from "@/hooks/useModal";
import Button from "../atoms/Button";
import "@/uploads/sass/header/header.css";

export default function Header() {
  const { openModal } = useModal();
  const [activeSubCat, setActiveSubCat] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const handleMouseEnter = (index) => {
    setActiveSubCat(index);
  };

  const handleMouseLeave = () => {
    setActiveSubCat(null);
  };
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <header className={`${isScrolled ? "header-fixed" : ""}`}>
      <div className="header-container">
        <div className="container-fluid">
          <div className="colA">
            <button type="button" className="ham-btn">
              <span></span>
              <span></span>
              <span></span>
            </button>
            <Link href="/" className="logo">
              <Image width={166} height={62} src="/logo.svg" alt="logo" />
            </Link>
            <div className="search_wrapper">
              <div className="search_product">
                <div className="current_product">
                  <figure>
                    <Image
                      src="/images/others/header-product.png"
                      width={45}
                      height={22}
                      alt="product_img"
                    />
                  </figure>
                  <p>10-20B</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={12}
                    height={12}
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                    ></path>
                  </svg>
                </div>
              </div>
              <div className="search_box">
                <input
                  type="text"
                  name="search"
                  id="search"
                  placeholder="Search for part number"
                  className="search-input"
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
          </div>
          <div className="colB">
            <div className="nav-items">
              <li>
                <div className="btn_wrap">
                  <Button
                    buttonText="My Equipment"
                    classname="secondary-border"
                    onClick={() => openModal("equipmentPop")}
                  />
                  <Button
                    classname="becomeVendor solid-primary"
                    buttonText="Become a Vendor"
                    svgpath={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 1024 1024"
                      >
                        <path
                          fill="currentColor"
                          d="M858.5 763.6a374 374 0 0 0-80.6-119.5a375.6 375.6 0 0 0-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1c-.4.2-.8.3-1.2.5c-44.8 18.9-85 46-119.5 80.6a375.6 375.6 0 0 0-80.6 119.5A371.7 371.7 0 0 0 136 901.8a8 8 0 0 0 8 8.2h60c4.4 0 7.9-3.5 8-7.8c2-77.2 33-149.5 87.8-204.3c56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 0 0 8-8.2c-1-47.8-10.9-94.3-29.5-138.2M512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362s17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362s-17.9 89.1-50.4 121.6S557.9 534 512 534"
                        ></path>
                      </svg>
                    }
                  />
                </div>
              </li>
              <li>
                <button type="button" className="store_loc">
                  <div className="icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                      >
                        <circle cx={12} cy={10} r={3}></circle>
                        <path d="M12 2a8 8 0 0 0-8 8c0 1.892.402 3.13 1.5 4.5L12 22l6.5-7.5c1.098-1.37 1.5-2.608 1.5-4.5a8 8 0 0 0-8-8"></path>
                      </g>
                    </svg>
                  </div>
                  <div className="info">
                    <h6>Store Locator</h6>
                    <p>Gurgaon Sec. 50</p>
                  </div>
                </button>
              </li>
              <li className="myAccount" onClick={() => openModal("loginPop")}>
                <button type="button">
                  <div className="icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 1024 1024"
                    >
                      <path
                        fill="currentColor"
                        d="M858.5 763.6a374 374 0 0 0-80.6-119.5a375.6 375.6 0 0 0-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1c-.4.2-.8.3-1.2.5c-44.8 18.9-85 46-119.5 80.6a375.6 375.6 0 0 0-80.6 119.5A371.7 371.7 0 0 0 136 901.8a8 8 0 0 0 8 8.2h60c4.4 0 7.9-3.5 8-7.8c2-77.2 33-149.5 87.8-204.3c56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 0 0 8-8.2c-1-47.8-10.9-94.3-29.5-138.2M512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362s17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362s-17.9 89.1-50.4 121.6S557.9 534 512 534"
                      ></path>
                    </svg>
                  </div>
                  <div className="info">
                    <p>Sign in</p>
                  </div>
                </button>
                <div className="dropdown-menu">
                  <ul>
                    <li>
                      <Link href="/">My Account</Link>
                    </li>
                    <li>
                      <Link href="/">My Order</Link>
                    </li>
                    <li>
                      <Link href="/">My Wishlist</Link>
                    </li>
                    <li>
                      <button type="button">Log Out</button>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <button type="button" className="wishlist">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 1024 1024"
                  >
                    <path
                      fill="currentColor"
                      d="M923 283.6a260 260 0 0 0-56.9-82.8a264.4 264.4 0 0 0-84-55.5A265.3 265.3 0 0 0 679.7 125c-49.3 0-97.4 13.5-139.2 39q-15 9.15-28.5 20.1q-13.5-10.95-28.5-20.1c-41.8-25.5-89.9-39-139.2-39c-35.5 0-69.9 6.8-102.4 20.3c-31.4 13-59.7 31.7-84 55.5a258.4 258.4 0 0 0-56.9 82.8c-13.9 32.3-21 66.6-21 101.9c0 33.3 6.8 68 20.3 103.3c11.3 29.5 27.5 60.1 48.2 91c32.8 48.9 77.9 99.9 133.9 151.6c92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3c56-51.7 101.1-102.7 133.9-151.6c20.7-30.9 37-61.5 48.2-91c13.5-35.3 20.3-70 20.3-103.3c.1-35.3-7-69.6-20.9-101.9M512 814.8S156 586.7 156 385.5C156 283.6 240.3 201 344.3 201c73.1 0 136.5 40.8 167.7 100.4C543.2 241.8 606.6 201 679.7 201c104 0 188.3 82.6 188.3 184.5c0 201.2-356 429.3-356 429.3"
                    ></path>
                  </svg>
                </button>
                <span className="dot-noti">3</span>
              </li>
              <li>
                <Link className="cart" href="/checkout-bag">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 512 512"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={36}
                      d="M80 176a16 16 0 0 0-16 16v216c0 30.24 25.76 56 56 56h272c30.24 0 56-24.51 56-54.75V192a16 16 0 0 0-16-16Zm80 0v-32a96 96 0 0 1 96-96h0a96 96 0 0 1 96 96v32"
                    ></path>
                  </svg>
                </Link>
                <span className="dot-noti">7</span>
              </li>
            </div>
          </div>
        </div>
      </div>
      <nav>
        <ul className="container-fluid">
          {navData?.map((item, index) => (
            <li
              className="hasDropdown"
              key={index}
              onMouseLeave={() => setActiveSubCat(null)}
            >
              <Link href={item.linkHref} className="category_anchor">
                {item.label}{" "}
                {item.submenu && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                    ></path>
                  </svg>
                )}
              </Link>
              {item.submenu && (
                <div className="dropdown-menu">
                  <div className="dropdown-menu-wrap">
                    <div className="flex">
                      <div className="colA-md">
                        <ul className="subcat-ul">
                          {item.submenu.map((item, subIndex) => {
                            const key = `${index}-${subIndex}`;
                            return (
                              <li
                                className={`subcat-li ${activeSubCat === key ? "active" : ""}`}
                                onMouseEnter={() => handleMouseEnter(key)}
                                key={subIndex}
                              >
                                <Link
                                  href={item.linkHref}
                                  className="subcat-li-anchr"
                                >
                                  {item.label}
                                  {item.subsubmenu?.length > 0 && (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={16}
                                      height={16}
                                      viewBox="0 0 16 16"
                                    >
                                      <path
                                        fill="currentColor"
                                        fillRule="evenodd"
                                        d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                                      ></path>
                                    </svg>
                                  )}
                                </Link>
                                {item.subsubmenu?.length > 0 && (
                                  <div className="col-sub-menu">
                                    <ul className="subsubcat-ul">
                                      {item.subsubmenu?.map((item, index) => (
                                        <li
                                          className="subsubcat-li"
                                          key={index}
                                        >
                                          <Link
                                            href={item.linkHref}
                                            className="subsubcat-li-anchr"
                                          >
                                            {item.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

const navData = [
  {
    label: "Attachments",
    linkHref: "/",
    submenu: [
      {
        label: "Adapters",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Augers",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Backhhoes",
        linkHref: "/",
      },
      {
        label: "Bale Grabs",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Bale Spears",
        linkHref: "/",
      },
      {
        label: "Blade",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Brooms",
        linkHref: "/",
      },
      {
        label: "Brushcutters",
        linkHref: "/",
      },
    ],
  },
  {
    label: "Attachments",
    linkHref: "/",
    submenu: [
      {
        label: "Attachments",
        linkHref: "/",
      },
      {
        label: "Attachments",
        linkHref: "/",
      },
      {
        label: "Attachments",
        linkHref: "/",
      },
      {
        label: "Attachments",
        linkHref: "/",
      },
      {
        label: "Attachments",
        linkHref: "/",
      },
    ],
  },
  {
    label: "Drivetrain",
    linkHref: "/",
    submenu: [
      {
        label: "Drivetrain",
        linkHref: "/",
      },
      {
        label: "Drivetrain",
        linkHref: "/",
      },
      {
        label: "Drivetrain",
        linkHref: "/",
      },
      {
        label: "Drivetrain",
        linkHref: "/",
      },
      {
        label: "Drivetrain",
        linkHref: "/",
      },
    ],
  },
  {
    label: "Electrical & Electronics",
    linkHref: "/",
    submenu: [
      {
        label: "Electrical & Electronics",
        linkHref: "/",
      },
      {
        label: "Electrical & Electronics",
        linkHref: "/",
      },
      {
        label: "Electrical & Electronics",
        linkHref: "/",
      },
      {
        label: "Electrical & Electronics",
        linkHref: "/",
      },
      {
        label: "Electrical & Electronics",
        linkHref: "/",
      },
    ],
  },
  {
    label: "Engine",
    linkHref: "/",
    submenu: [
      {
        label: "Engine",
        linkHref: "/",
      },
      {
        label: "Engine",
        linkHref: "/",
      },
      {
        label: "Engine",
        linkHref: "/",
      },
      {
        label: "Engine",
        linkHref: "/",
      },
      {
        label: "Engine",
        linkHref: "/",
      },
    ],
  },
  {
    label: "Equipment Upgrades",
    linkHref: "/",
    submenu: [
      {
        label: "Equipment Upgrades",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Equipment Upgrades",
        linkHref: "/",
      },
      {
        label: "Equipment Upgrades",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Equipment Upgrades",
        linkHref: "/",
      },
      {
        label: "Equipment Upgrades",
        linkHref: "/",
      },
    ],
  },
  {
    label: "Filters & Fluids",
    linkHref: "/",
    submenu: [
      {
        label: "Filters & Fluids",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Filters & Fluids",
        linkHref: "/",
      },
      {
        label: "Filters & Fluids",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
      {
        label: "Filters & Fluids",
        linkHref: "/",
      },
      {
        label: "Filters & Fluids",
        linkHref: "/",
        subsubmenu: [
          {
            label: "Angel Blades",
            linkHref: "/",
          },
          {
            label: "Box Blades",
            linkHref: "/",
          },
          {
            label: "Dozer Blades",
            linkHref: "/",
          },
          {
            label: "Grader Blades",
            linkHref: "/",
          },
        ],
      },
    ],
  },
  {
    label: "More",
    linkHref: "/",
    submenu: [
      {
        label: "More",
        linkHref: "/",
      },
      {
        label: "More",
        linkHref: "/",
      },
      {
        label: "More",
        linkHref: "/",
      },
      {
        label: "More",
        linkHref: "/",
      },
      {
        label: "More",
        linkHref: "/",
      },
    ],
  },
];
