import ProductInfo from "./ProductInfo";
import ProductPreview from "./ProductPreview";

export default function ProductDetails() {
  return (
    <div className="flex gap-20.5 pt-4 pr-26 pb-18.5 pl-23.75">
      <ProductPreview />
      <ProductInfo />
    </div>
  );
}
