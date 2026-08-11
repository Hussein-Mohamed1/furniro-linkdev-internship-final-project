import ProductDetails from "@/components/product/productDetails/ProductDetails";
import Tabs from "../components/product/description/Tabs";
import { Spinner } from "@/components/ui/spinner";
import { useProduct } from "@/hooks/useProduct";
import { useParams } from "react-router-dom";

export default function ProductPage() {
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
    <>
      <ProductDetails product={product} />
      <Tabs
        description={product.description}
        images={product.descriptionImages}
        weight={product.weight}
        dimension={product.dimension}
        color={product.colorLabel}
        reviews={product.reviews}
        reviewsCount={product.reviewsCount}
      />
    </>
  );
}
