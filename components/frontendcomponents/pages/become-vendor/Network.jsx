import Image from "next/image";
import Button from "../../atoms/Button";

export default function Network() {
  return (
    <section>
      <div className="grow_with_us sec-pad-all">
        <div className="container">
          <div className="main_wrapper flex">
            <div className="heading">
              <h2>A Growing Network of Vendors Across India</h2>
              <p>
                From established businesses to emerging suppliers, our vendor
                network brings together trusted businesses from across the
                country. Explore a diverse range of vendors, discover new
                products and solutions, and connect with the right businesses
                for your requirements—all through one growing marketplace.
              </p>
              <Button classname="solid-primary" buttonText="Become a Vendor" />
            </div>
            <div className="map_section">
              <Image
                className="map_image"
                src="/images/vendor/map_vector.svg"
                width={460}
                height={510}
                alt="map-image"
              />
              <div className="pointer pointer1">
                <div className="point_wrap">
                  <div className="icon">
                    <div className="dot" />
                  </div>
                  <span>Delhi</span>
                </div>
              </div>
              <div className="pointer pointer2">
                <div className="point_wrap">
                  <div className="icon">
                    <div className="dot" />
                  </div>
                  <span>Delhi</span>
                </div>
              </div>
              <div className="pointer pointer3">
                <div className="point_wrap">
                  <div className="icon">
                    <div className="dot" />
                  </div>
                  <span>Delhi</span>
                </div>
              </div>
              <div className="pointer pointer4">
                <div className="point_wrap">
                  <div className="icon">
                    <div className="dot" />
                  </div>
                  <span>Delhi</span>
                </div>
              </div>
              <div className="pointer pointer5">
                <div className="point_wrap">
                  <div className="icon">
                    <div className="dot" />
                  </div>
                  <span>Delhi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
