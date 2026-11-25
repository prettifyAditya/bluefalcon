"use client";
import Image from "next/image";
import { useState } from "react";

export default function HowItWorks() {
  const [activeWork, setActiveWork] = useState(worksData[0].id);
  return (
    <section>
      <div className="how_it_works sec-pad">
        <div className="container">
          <div className="heading">
            <h2>How it Works</h2>
          </div>
          <div className="main_wrapper flex">
            <figure>
              <Image
                src="/images/vendor/how_works.jpg"
                width={400}
                height={275}
                alt="how_works"
              />
            </figure>
            <figcaption>
              <ul>
                {worksData.map((item, index) => {
                  const isActive = activeWork === item.id;
                  return (
                    <li
                      key={index}
                      className={isActive ? "active" : ""}
                      onClick={() =>
                        setActiveWork((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                    >
                      <div className="icon">
                        <Image
                          src={item.iconSrc}
                          width={28}
                          height={28}
                          alt="icon"
                        ></Image>
                      </div>
                      <div className="info">
                        <h6>{item.title}</h6>
                        <article>
                          <div className="article_wrap">
                            <div className="desc">
                              <p>{item.desc}</p>
                            </div>
                          </div>
                        </article>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </figcaption>
          </div>
        </div>
      </div>
    </section>
  );
}

const worksData = [
  {
    id: 1,
    iconSrc: "/images/vendor/works1.svg",
    title: "Sign Up",
    desc: "Create your vendor account in just a few simple steps. Add your business name, contact details, category, and basic information to get started.",
  },
  {
    id: 2,
    iconSrc: "/images/vendor/works2.svg",
    title: "Build Your Profile",
    desc: "Create your vendor account in just a few simple steps. Add your business name, contact details, category, and basic information to get started.",
  },
  {
    id: 3,
    iconSrc: "/images/vendor/works3.svg",
    title: "Get Verified",
    desc: "Create your vendor account in just a few simple steps. Add your business name, contact details, category, and basic information to get started.",
  },
  {
    id: 4,
    iconSrc: "/images/vendor/works4.svg",
    title: "Get Discovered & Grow",
    desc: "Create your vendor account in just a few simple steps. Add your business name, contact details, category, and basic information to get started.",
  },
];
