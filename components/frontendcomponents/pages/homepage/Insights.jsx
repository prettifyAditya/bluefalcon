import Image from "next/image";

export default function Insights() {
  return (
    <section>
      <div className="insights_sec">
        <div className="container">
          <ul>
            {insightsData.map((item, index) => (
              <li key={index}>
                <div className="icon">
                  <Image
                    src={item.iconSrc}
                    width={45}
                    height={45}
                    alt="icon"
                  ></Image>
                </div>
                <h6>{item.title}</h6>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const insightsData = [
  {
    iconSrc: "/images/home/insights1.svg",
    title: "Secure Payment",
    desc: "Partnered with top secure payment solutions globally",
  },
  {
    iconSrc: "/images/home/insights2.svg",
    title: "Verified Vendors",
    desc: "Buy with confidence from trusted and verified sellers.",
  },
  {
    iconSrc: "/images/home/insights3.svg",
    title: "Fast & Reliable Delivery",
    desc: "Get your parts delivered quickly and securely.",
  },
  {
    iconSrc: "/images/home/insights4.svg",
    title: "Buyer Protection",
    desc: "Added protection for secure and confident purchasing.",
  },
];
