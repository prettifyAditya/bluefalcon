import HeroSection from "./HeroSection";
import GetDiscovered from "./GetDiscovered";
import Network from "./Network";
import HowItWorks from "./HowItWorks";
import "../../../../uploads/sass/vendor/vendor.css";

export default function BecomeVendorPage() {
  return (
    <main>
      <HeroSection />
      <GetDiscovered />
      <HowItWorks />
      <Network />
    </main>
  );
}
