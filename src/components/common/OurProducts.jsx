import { Link } from "react-router-dom";
import { Spinner } from "../ui/spinner";
import ProductGrid from "./ProductGrid";
import { useProducts } from "@/hooks/useProducts";

export default function OurProducts({ category, isRelated = false }) {
  const { data: products, isPending } = useProducts(category);
  if (isPending) {
    return (
      <div className="flex min-h-125 items-center text-primary justify-center">
        <Spinner className="size-20" />
      </div>
    );
  }
  const displayProducts = products.slice(0, 8);

  return (
    <div className="text-center px-5 pt-10 pb-20 font-primary">
      <h2 className="text-[2rem] font-bold text-heading mb-8">{isRelated ? "Related" : "Our"} Products</h2>

      <ProductGrid products={displayProducts} />

      <Link
        to="/shop"
        className="flex items-center justify-center w-[15.3125rem] h-12 mt-8 mx-auto bg-transparent border border-primary text-primary font-semibold text-base cursor-pointer"
      >
        Show More
      </Link>
    </div>
  );
}
