import ProductGrid from "./ProductGrid";

export default function OurProducts({ products }) {
  return (
    <div className="text-center px-5 pt-10 pb-20">
      <h2 className="text-[2rem] font-bold text-heading mb-8">
        Our Products
      </h2>

      <ProductGrid products={products} />

      <button className="flex items-center justify-center w-[15.3125rem] h-12 mt-8 mx-auto bg-transparent border border-primary text-primary font-semibold text-base cursor-pointer">
        Show More
      </button>
    </div>
  );
}