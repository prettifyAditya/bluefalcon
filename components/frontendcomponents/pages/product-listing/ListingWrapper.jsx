"use client";
import Link from "next/link";
import { useState } from "react";
import { Range, getTrackBackground } from "react-range";
import Select from "../../atoms/Select";
import ProductCard from "../../molecules/ProductCard";

const MIN = 0;
const MAX = 10000;

export default function ListingWrapper() {
  const [price, setPrice] = useState([MIN, MAX]);
  const [selectValue, setSelectValue] = useState({
    metric: specificationOptions[0].value,
    sortBy: partNumberOptions[0].value,
  });

  const [openCols, setOpenCols] = useState({ price: true });

  const [selected, setSelected] = useState({});

  const toggleCol = (key) =>
    setOpenCols((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setSelectValue((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheck = (groupKey, label) => {
    setSelected((prev) => {
      const current = prev[groupKey] || [];
      return {
        ...prev,
        [groupKey]: current.includes(label)
          ? current.filter((l) => l !== label)
          : [...current, label],
      };
    });
  };

  const clearAll = () => {
    setPrice([MIN, MAX]);
    setSelected({});
  };

  // Renders one accordion group
  const renderCheckboxGroup = ({ key, title, filterList }) => (
    <div className={`col ${openCols[key] ? "active" : ""}`} key={key}>
      <div
        className="title"
        role="button"
        tabIndex={0}
        aria-expanded={!!openCols[key]}
        onClick={() => toggleCol(key)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleCol(key);
          }
        }}
      >
        <h6>{title}</h6>
        <div className="icon"></div>
      </div>
      <article>
        <div className="col_wrap">
          <ul>
            {filterList.map((item) => {
              const id = `${key}-${item.label}`;
              return (
                <li key={id}>
                  <div className="in-bx"></div>
                  <p>{item.label}</p>
                  <input
                    type="checkbox"
                    name={key}
                    id={id}
                    checked={(selected[key] || []).includes(item.label)}
                    onChange={() => handleCheck(key, item.label)}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </article>
    </div>
  );

  return (
    <section>
      <div className="product_listing_container">
        <div className="container">
          <ul className="breadcrumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/product-listing">All Categories</Link>
            </li>
            <li>
              <Link href="/product-listing" className="active">
                Filters & Fluids
              </Link>
            </li>
          </ul>

          <div className="main_wrapper flex">
            <div className="colA listing_filter">
              <div className="filter_wrap">
                <div className="filter_title">
                  <h6>Filters</h6>
                  <button type="button" className="clearAll" onClick={clearAll}>
                    Clear all
                  </button>
                </div>

                <div className="search_wrapper">
                  <div className="icon">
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
                  </div>
                  <input
                    type="text"
                    className="category_search"
                    placeholder="Search Category..."
                    name="categorySearch"
                    id="categorySearch"
                  />
                </div>

                <div className="filter_options accordion">
                  {/* Price Range */}
                  <div className={`col ${openCols.price ? "active" : ""}`}>
                    <div
                      className="title"
                      role="button"
                      tabIndex={0}
                      aria-expanded={!!openCols.price}
                      onClick={() => toggleCol("price")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleCol("price");
                        }
                      }}
                    >
                      <h6>Price Range</h6>
                      <div className="icon"></div>
                    </div>
                    <article>
                      <div className="col_wrap">
                        <div className="product-price-range">
                          <div className="product-range-slider-range">
                            <Range
                              step={100}
                              min={MIN}
                              max={MAX}
                              values={price}
                              onChange={setPrice}
                              renderTrack={({ props, children }) => (
                                <div
                                  {...props}
                                  style={{
                                    ...props.style,
                                    height: "3px",
                                    margin: "30px 10px",
                                    borderRadius: "5px",
                                    background: getTrackBackground({
                                      values: price,
                                      colors: ["#EAEAEA", "#5FD2E6", "#EAEAEA"],
                                      min: MIN,
                                      max: MAX,
                                    }),
                                  }}
                                >
                                  {children}
                                </div>
                              )}
                              renderThumb={({ props }) => {
                                const { key, ...rest } = props;
                                return (
                                  <div
                                    key={key}
                                    {...rest}
                                    style={{
                                      ...props.style,
                                      height: "20px",
                                      width: "20px",
                                      background:
                                        "linear-gradient(0deg, #097689, #08A7C3)",
                                      borderRadius: "50%",
                                      outline: "none",
                                    }}
                                  />
                                );
                              }}
                            />
                          </div>
                          <div className="price-range-input-wrap">
                            <div className="price-range-input">
                              <span>&#8377;</span>
                              {price[0]}
                            </div>
                            <div className="price-range-input">
                              <span>&#8377;</span>
                              {price[1]}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Filters + Fluids */}
                  {groupsTop.map(renderCheckboxGroup)}

                  {/* Specifications select */}
                  <div className="col form section_title">
                    <div className="title">
                      <h4>Specifications</h4>
                      <Select
                        classname="metric_type border selectbox"
                        name="specification"
                        id="specification"
                        value={selectValue.metric}
                        options={specificationOptions}
                        onChange={handleSelectChange}
                      />
                    </div>
                  </div>

                  {/* Diameter, Height, Length, ... */}
                  {groupsSpecs.map(renderCheckboxGroup)}
                </div>
              </div>
            </div>
            <div className="colB">
              <div className="top_nav">
                <h6>
                  <span>1-16 </span>
                  of
                  <span> 198 </span>
                  results for
                  <span> 303.5 Mini Hyd Excavator</span>
                </h6>
                <div className="sort_wrapper form">
                  <Select
                    classname="metric_type border selectbox"
                    name="metric"
                    id="metric"
                    value={selectValue.metric}
                    options={specificationOptions}
                    onChange={handleSelectChange}
                  />
                  <p>Sort by</p>
                  <Select
                    classname="part_type border selectbox"
                    name="partNumber"
                    id="partNumber"
                    value={selectValue.sortBy}
                    options={partNumberOptions}
                    onChange={handleSelectChange}
                  />
                </div>
              </div>
              <div className="main_wrapper">
                {productData.map((item, index) => (
                  <ProductCard data={item} key={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const groupsTop = [
  {
    key: "filters",
    title: "Filters",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "fluids",
    title: "Fluids",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
];

const groupsSpecs = [
  {
    key: "diameter",
    title: "Diameter (in)",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "height",
    title: "Height (in)",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "length",
    title: "Length (in)",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "outsideDiameter",
    title: "Outside Diameter (in)",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "overallDepth",
    title: "Overall Depth (in)",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "shape",
    title: "Shape",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "type",
    title: "Type",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
  {
    key: "width",
    title: "Width (in)",
    filterList: [
      { label: "Air Cleaners" },
      { label: "Air Filters" },
      { label: "Engine Oil Filters & Components" },
      { label: "Fuel Filters & Fluid Separators" },
      { label: "Hydraulic & Transmission Filters" },
      { label: "Screens" },
    ],
  },
];

const specificationOptions = [
  { label: "US", value: "US" },
  { label: "Metric", value: "Metric" },
];

const partNumberOptions = [
  { label: "Part Number", value: "Part Number" },
  { label: "Name", value: "Name" },
  { label: "Relevance", value: "Relevance" },
];

const productData = [
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
      {
        title: "Operation",
        value: "13446",
      },
      {
        title: "other",
        value: "57383",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
  {
    linkHref: "/",
    imgSrc: "/images/others/product1.png",
    proname: "156-1200: Fuel/Water Separator",
    proinfo: [
      {
        title: "Diameter (in)",
        value: "3.272",
      },
      {
        title: "Length (in)",
        value: "4.614",
      },
    ],
    price: "₹2,229.17 INR",
    stock: "In stock",
  },
];
