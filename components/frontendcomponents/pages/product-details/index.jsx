import ProductInfo from "./ProductInfo";
import PartsDiagram from "./PartsDiagram";
import ProductDescription from "./ProductDescription";
import MoreProducts from "./MoreProducts";
import StoreLocation from "./StoreLocation";
import "@/uploads/sass/product/product.css";

export default function ProductDetailsPage() {
  return (
    <main>
      <ProductInfo />
      <PartsDiagram />
      <ProductDescription />
      <MoreProducts />
      <StoreLocation />
    </main>
  );
}
