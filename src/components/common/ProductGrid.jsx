import ProductItem from "./ProductItem";

export default function ProductGrid({ products }) {
  return (
    <div className="flex font-primary flex-wrap justify-center gap-8">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}
