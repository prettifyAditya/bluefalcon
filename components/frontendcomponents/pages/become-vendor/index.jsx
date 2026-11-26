import HeroSection from "./HeroSection";
import GetDiscovered from "./GetDiscovered";
import Network from "./Network";
import HowItWorks from "./HowItWorks";
import "../../../../uploads/sass/vendor/vendor.css";
import TrustedVendors from "./TrustedVendors";

export default function BecomeVendorPage() {
  return (
    <main>
      <HeroSection />
      <GetDiscovered />
      <HowItWorks />
      <Network />
      <TrustedVendors />
    </main>
  );
}
