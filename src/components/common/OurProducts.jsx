import ProductGrid from "./ProductGrid";

export default function OurProducts({ products }) {
  return (
    <div className="text-center px-5 pt-10 pb-20">
      <h2 className="text-[32px] font-bold text-[#333333] mb-8">
        Our Products
      </h2>

      <ProductGrid products={products} />

      <button className="flex items-center justify-center w-[245px] h-12 mt-8 mx-auto bg-transparent border border-[#b88e2f] text-[#b88e2f] font-semibold text-base cursor-pointer">
        Show More
      </button>
    </div>
  );
}