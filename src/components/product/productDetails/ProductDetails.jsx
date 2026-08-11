import { useParams } from "react-router-dom";
import { useProduct } from "@/hooks/useProduct";
import ProductInfo from "./ProductInfo";
import ProductPreview from "./ProductPreview";
import { Spinner } from "@/components/ui/spinner";

export default function ProductDetails() {
  const { productId } = useParams();
  const { data: product, isPending, isError } = useProduct(productId);

  if (isPending) {
    return (
      <div className="flex min-h-125 text-primary items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex min-h-125 items-center justify-center">
        <p className="text-lg font-medium text-text-secondary">
          Failed to load product.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-10 px-2.5 pb-18.5 pt-4 md:px-12.5 md:py-4.5 lg:px-20 xl:flex-nowrap xl:items-start xl:justify-start xl:gap-20.5 2xl:pl-23.75">
      <ProductPreview mainImg={product.mainImage} gallery={product.gallery} />
      <ProductInfo product={product} />
    </div>
  );
}
