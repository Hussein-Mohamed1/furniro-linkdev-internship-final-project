import { products } from "@/data";
import ProductGrid from "./ProductGrid";
const homeProducts = products
  .slice(0, 8)
  .map((product) =>
    product.id === 1 ? { ...product, name: "Syltherine" } : product,
  );
export default function OurProducts() {
  return (
    <div className="text-center px-5 pt-10 pb-20">
      <h2 className="text-[2rem] font-bold text-heading mb-8">Our Products</h2>

      <ProductGrid products={homeProducts} />

      <button className="flex items-center justify-center w-61.25 h-12 mt-8 mx-auto bg-transparent border border-primary text-primary font-semibold text-base cursor-pointer">
        Show More
      </button>
    </div>
  );
}
