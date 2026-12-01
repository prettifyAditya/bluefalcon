import Link from "next/link";
import Image from "next/image";
import Button from "../atoms/Button";
import Overlay from "./Overlay";
import EquipmentPop from "../molecules/EquipmentPop";
import LoginPop from "./LoginPop";

export default function Footer() {
  return (
    <>
      <footer>
        <div className="upper_footer">
          <div className="container">
            <div className="main_wrapper">
              <div className="colA">
                <ul>
                  <li>
                    <div className="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 28 28"
                      >
                        <path
                          fill="currentColor"
                          d="m7.92 2.645l1.66-.5a3.25 3.25 0 0 1 3.903 1.779l1.033 2.298a3.25 3.25 0 0 1-.748 3.71l-1.805 1.683a.3.3 0 0 0-.054.073c-.189.386.098 1.417.997 2.975c1.014 1.756 1.797 2.45 2.16 2.343l2.369-.725a3.25 3.25 0 0 1 3.585 1.207l1.468 2.033a3.25 3.25 0 0 1-.4 4.262l-1.263 1.195a3.75 3.75 0 0 1-3.342.949c-3.517-.732-6.668-3.564-9.48-8.434C5.19 12.62 4.313 8.47 5.443 5.057a3.75 3.75 0 0 1 2.478-2.412m.434 1.436a2.25 2.25 0 0 0-1.487 1.447c-.974 2.941-.185 6.677 2.435 11.215c2.618 4.535 5.456 7.085 8.487 7.715a2.25 2.25 0 0 0 2.005-.57l1.262-1.194a1.75 1.75 0 0 0 .216-2.295l-1.468-2.034a1.75 1.75 0 0 0-1.93-.65l-2.375.727c-1.314.391-2.55-.704-3.892-3.03c-1.137-1.968-1.531-3.39-1.045-4.383q.142-.29.378-.511l1.805-1.683a1.75 1.75 0 0 0 .403-1.998L12.115 4.54a1.75 1.75 0 0 0-2.102-.958z"
                        ></path>
                      </svg>
                    </div>
                    <div className="info">
                      <h6>Call us or WhatsApp </h6>
                      <Link href="tel:+91-000000000">+91-000000000</Link>
                    </div>
                  </li>
                  <li>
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
                          strokeLinejoin="round"
                          strokeWidth={1.2}
                          d="m4 10l6.108 4.612l.002.002c.678.497 1.017.746 1.389.842a2 2 0 0 0 1.002 0c.372-.096.712-.346 1.392-.844L20 10m-.2-.96l-5.599-4.483c-.695-.557-1.043-.835-1.43-.946a2 2 0 0 0-1.046-.014c-.389.1-.744.368-1.454.905L4.27 9.04c-.466.352-.699.528-.867.75a2 2 0 0 0-.327.658C3 10.716 3 11.008 3 11.592V17.8c0 1.12 0 1.68.218 2.108c.192.377.497.682.874.874c.427.218.987.218 2.105.218h11.606c1.118 0 1.677 0 2.104-.218c.377-.192.683-.498.875-.874c.218-.427.218-.987.218-2.105v-6.276c0-.558 0-.838-.071-1.097a2 2 0 0 0-.31-.642c-.159-.22-.378-.396-.819-.749"
                        ></path>
                      </svg>
                    </div>
                    <div className="info">
                      <h6>Email Us</h6>
                      <Link href="mailto:info@website.com">
                        info@website.com
                      </Link>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="colB">
                <div className="btn_wrap">
                  <Button buttonText="Track Order" classname="solid-primary" />
                  <Button
                    buttonText="Become a Vendor"
                    classname="solid-secondary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="main_footer">
          <div className="container">
            <div className="main_wrapper">
              <div className="colA">
                <Link href="/" className="logo">
                  <Image width={166} height={62} src="/logo.svg" alt="logo" />
                </Link>
                <div className="desc">
                  <p>
                    We make it easier to find the right parts for your equipment
                    connecting you with quality components from trusted
                    manufacturers and verified vendors. Our platform brings
                    together OEM, genuine, and reliable replacement parts,
                    giving you the flexibility to compare options and source
                    what you need with confidence.
                  </p>
                </div>
                <Link href="/" className="read_more">
                  Read more..
                </Link>
              </div>
              <div className="colB">
                <div className="list_wrapper">
                  <div className="list">
                    <h6>Quick Links</h6>
                    <ul>
                      <li>
                        <Link href="/product-listing">Shop By Category</Link>
                      </li>
                      <li>
                        <Link href="/">About Us</Link>
                      </li>
                      <li>
                        <Link href="/">Blogs</Link>
                      </li>
                      <li>
                        <Link href="/">Contact Us</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="list">
                    <h6>Support</h6>
                    <ul>
                      <li>
                        <Link href="/become-a-vendor">Find Your Dealer</Link>
                      </li>
                      <li>
                        <Link href="/">Privacy Policy</Link>
                      </li>
                      <li>
                        <Link href="/">Warranty & Returns</Link>
                      </li>
                      <li>
                        <Link href="/">Terms & Conditions</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="colC">
                <ul className="social_icons">
                  <li>
                    <a href="">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill="currentColor"
                          d="M9.294 6.928L14.357 1h-1.2L8.762 6.147L5.25 1H1.2l5.31 7.784L1.2 15h1.2l4.642-5.436L10.751 15h4.05zM7.651 8.852l-.538-.775L2.832 1.91h1.843l3.454 4.977l.538.775l4.491 6.47h-1.843z"
                        />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 640 640"
                      >
                        <path
                          fill="currentColor"
                          d="M240 363.3V576h116V363.3h86.5l18-97.8H356v-34.6c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4.4 37 1.2V71.9C451.4 68 416.4 64 396.2 64C289.3 64 240 114.5 240 223.4v42.1h-66v97.8z"
                        />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="currentColor"
                          d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"
                        />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="currentColor"
                          d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"
                        />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="lower_footer">
          <div className="container">
            <div className="main_wrapper">
              <div className="copywite">
                <p>© Blue Falcon. All rights reserved.</p>
                <p className="pret">
                  Made by passion
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.prettifycreative.com/"
                  >
                    <img
                      src="/icon/prettify-black.svg"
                      width={43}
                      height={16}
                      alt="prettify_logo"
                    />
                  </Link>
                </p>
              </div>
              <ul className="payment_methods">
                {paymentOptions.map((item, index) => (
                  <li key={index}>
                    <Image
                      src={item.imgSrc}
                      width={54}
                      height={30}
                      alt="payment_img"
                    ></Image>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
      <Overlay />
      <EquipmentPop />
      <LoginPop />
    </>
  );
}

const paymentOptions = [
  {
    imgSrc: "/icon/payment1.png",
  },
  {
    imgSrc: "/icon/payment2.png",
  },
  {
    imgSrc: "/icon/payment3.png",
  },
  {
    imgSrc: "/icon/payment4.png",
  },
  {
    imgSrc: "/icon/payment5.png",
  },
  {
    imgSrc: "/icon/payment6.png",
  },
  {
    imgSrc: "/icon/payment7.png",
  },
  {
    imgSrc: "/icon/payment8.png",
  },
  {
    imgSrc: "/icon/payment9.png",
  },
  {
    imgSrc: "/icon/payment10.png",
  },
];
