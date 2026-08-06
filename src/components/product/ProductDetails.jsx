import ProductInfo from "./ProductInfo";
import ProductPreview from "./ProductPreview";

export default function ProductDetails() {
  return (
    <div className="flex gap-10 px-2.5 flex-wrap justify-center items-center pb-18.5 pt-4 md:py-4.5 md:px-12.5 lg:px-20 xl:gap-20.5 xl:flex-nowrap xl:items-start xl:justify-start 2xl:26 2xl:pl-23.75">
      <ProductPreview />
      <ProductInfo />
    </div>
  );
}
