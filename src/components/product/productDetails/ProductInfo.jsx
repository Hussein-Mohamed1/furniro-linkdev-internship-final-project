import ProductInfoContent from "./ProductInfoContent";
import ProductMeta from "./ProductMeta";

function ProductInfo({ product }) {
  const productContent = {
    id: product.id,
    title: product.name,
    price: product.price,
    stars: product.rating,
    reviewsCount: product.reviews.length,
    description: product.description,
    sizes: product.sizes,
    colors: product.colors,
    maxQuantity: product.maxQuantity,
  };
  return (
    <div>
      <ProductInfoContent productContent={productContent} />
      <ProductMeta metaData={product.meta} />
    </div>
  );
}

export default ProductInfo;
