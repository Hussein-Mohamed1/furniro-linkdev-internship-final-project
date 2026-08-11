import ProductInfo from "./ProductInfo";
import ProductPreview from "./ProductPreview";

export default function ProductDetails({ product }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10 px-2.5 pb-18.5 pt-4 md:px-12.5 md:py-4.5 lg:px-20 xl:flex-nowrap xl:items-start xl:justify-start xl:gap-20.5 2xl:pl-23.75">
      <ProductPreview mainImg={product?.mainImage} gallery={product?.gallery} />
      <ProductInfo product={product} />
    </div>
  );
}
