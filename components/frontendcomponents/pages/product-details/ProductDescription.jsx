import Image from "next/image";
import Link from "next/link";

export default function ProductDescription() {
  return (
    <div className="product_description sec-pad-all">
      <div className="container">
        <div className="main_wrapper flex">
          <div className="colA">
            <div className="website-content">
              <h3>Description for part number 645-9414</h3>
              <p>
                An Engine Barring Tool is designed to facilitate manual rotation
                of the engine crankshaft. This rotation is necessary for
                different maintenance tasks, such as setting engine timing,
                adjusting valve clearances, and inspecting internal components.
                By manually turning the crankshaft, technicians can position
                pistons and valves correctly, ensuring proper engine operation
                and performance.
              </p>
              <h6>Attributes</h6>
              <ul>
                <li>Resilient against impact and vibrations.</li>
                <li>Resistant to wear and tear.</li>
                <li>Built with high-strength materials.</li>
                <li>Designed to withstand high loads and repeated use.</li>
              </ul>
              <h6>Applications</h6>
              <p>
                An Engine Barring Tool is used to allow manual rotation for
                maintenance and timing adjustments and it provides a secure
                means to manually rotate the engine without causing damage,
                facilitating accurate positioning for maintenance tasks.
              </p>
            </div>
            <div className="warning_col">
              <p>
                <span>Warning:</span> This product can expose you to chemicals
                including Titanium dioxide (airborne, unbound particles of
                respirable size), which is known to the State of California to
                cause cancer. For more information go to{" "}
                <Link href="www.P65Warnings.ca.gov.">
                  www.P65Warnings.ca.gov.
                </Link>
              </p>
            </div>
          </div>
          <div className="colB">
            <div className="compatibility_details">
              <div className="upper_sec">
                <div className="title">
                  <div className="icon">
                    <Image
                      src="/icon/primary_tick.svg"
                      width="31"
                      height="31"
                      alt="tick"
                    ></Image>
                  </div>
                  <h4>Equipment Compatibility</h4>
                </div>
                <div className="desc">
                  <p>
                    This part is designed to fit your Cat equipment based on the
                    manufacturer’s specifications.
                  </p>
                  <p>
                    Any changes to the manufacturer’s configuration might result
                    in the product not fitting your Cat equipment. Please
                    consult your Cat Dealer before purchasing to ensure that
                    this part is appropriate for your Cat equipment in its
                    current condition and assumed configuration. This indicator
                    cannot guarantee compatibility for all parts.
                  </p>
                </div>
              </div>
              <div className="lower_sec">
                <ul>
                  <li>
                    <div className="icon">
                      <Image
                        src="/icon/non_returnable.svg"
                        width={30}
                        height={30}
                        alt="icon"
                      ></Image>
                    </div>
                    <p>Non-Returnable</p>
                  </li>
                  <li>
                    <div className="icon">
                      <Image
                        src="/icon/replaced.svg"
                        width={30}
                        height={30}
                        alt="icon"
                      ></Image>
                    </div>
                    <p>Replaced</p>
                  </li>
                  <li>
                    <div className="icon">
                      <Image
                        src="/icon/kit.svg"
                        width={30}
                        height={30}
                        alt="icon"
                      ></Image>
                    </div>
                    <p>Kit</p>
                  </li>
                  <li>
                    <div className="icon">
                      <Image
                        src="/icon/remanufactured.svg"
                        width={30}
                        height={30}
                        alt="icon"
                      ></Image>
                    </div>
                    <p>Remanufactured</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
