import Image from "next/image";

export default function GetDiscovered() {
  return (
    <section>
      <div className="get_discovered">
        <div className="container">
          <div className="heading">
            <h2>Designed to Help You Get Discovered</h2>
          </div>
          <div className="main_wrapper">
            {discoverData.map((item, index) => (
              <div className="why_col" key={index}>
                <div className="icon">
                  <Image src={item.iconSrc} width={57} height={57} alt="" />
                </div>
                <h6>{item.title}</h6>
                <img src="/icon/plus_icon.svg" className="plus" alt="" />
                <div className="content_wrap">
                  <h6>{item.title}</h6>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const discoverData = [
  {
    iconSrc: "/images/vendor/why1.svg",
    title: "Reach More Buyers",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt nulla quam saepe commodi inventore vel!",
  },
  {
    iconSrc: "/images/vendor/why2.svg",
    title: "Increase Your Visibility",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt nulla quam saepe commodi inventore vel!",
  },
  {
    iconSrc: "/images/vendor/why3.svg",
    title: "More Enquiries",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt nulla quam saepe commodi inventore vel!",
  },
  {
    iconSrc: "/images/vendor/why4.svg",
    title: "Grow With Confidence",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt nulla quam saepe commodi inventore vel!",
  },
];
