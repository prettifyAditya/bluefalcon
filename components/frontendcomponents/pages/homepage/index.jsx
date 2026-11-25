import HeroBanner from "./HeroBanner";
import PopularEquipments from "./PopularEquipments";
import BrowseCategories from "./BrowseCategories";
import FindPart from "./FindPart";
import PartsMake from "./PartsMake";
import EquipEnquirePart from "./EquipEnquirePart";
import Insights from "./Insights";
import "@/uploads/sass/home/home.css";

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <PopularEquipments />
      <BrowseCategories />
      <FindPart />
      <PartsMake />
      <EquipEnquirePart />
      <Insights />
    </main>
  );
}
