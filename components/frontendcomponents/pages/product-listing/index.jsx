import ListingWrapper from "./ListingWrapper";
import SelectedProduct from "./SelectedProduct";
import "../../../../uploads/sass/product/product.css";

export default function ProductListingPage() {
  return (
    <main>
      <ListingWrapper />
      <SelectedProduct
        imgSrc="/images/others/selected_product.png"
        title="303.5 Mini Mini Mini"
        desc="Change Add serial number to get an exact fit."
      />
    </main>
  );
}
