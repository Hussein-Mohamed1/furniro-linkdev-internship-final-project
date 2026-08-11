import Stars from "@/components/common/Stars";
import ProductActions from "./ProductActions";
import ProductColors from "./ProductColors";
import ProductSizes from "./ProductSizes";
import { useCart } from "@/hooks/useCart";

const productData = {
  id: "1",
  title: "Asgaard sofa",
  price: 25000,
  stars: 4.5,
  reviewsCount: 5,
  description:
    "Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.",
  sizes: ["L", "XL", "XS"],
  colors: ["#816dfa", "#000000", "#B88E2F"],
  maxQuantity: 10,
};

export default function ProductInfoContent() {
  const { data: cartItems } = useCart();
  const cartItem = cartItems?.find(
    (item) => String(item.productId) === String(productData.id),
  );

  return (
    <div className="flex flex-col items-center text-center xl:items-start xl:text-start">
      <div className="flex flex-wrap items-center justify-center gap-4 xl:justify-start">
        <h2 className="font-primary font-normal text-[2.625rem]">
          {productData.title}
        </h2>
        {cartItem && cartItem.quantity > 0 && (
          <div className="flex items-center gap-1.5 rounded-full bg-background-secondary px-4 py-1.5 text-sm font-medium text-primary">
            <i className="icon-cart text-lg" />
            <span>{cartItem.quantity} in cart</span>
          </div>
        )}
      </div>
      <p className="font-primary font-medium text-2xl text-text-footer mb-2.5">
        RS. {productData.price}
      </p>
      <div className="flex items-center gap-4.5 mb-3.25">
        <Stars stars={productData.stars} />
        <span className="w-px h-7.5 bg-text-footer mr-1"></span>
        <span className="font-primary font-normal text-sm text-text-footer">
          {productData.reviewsCount} Customer Review
        </span>
      </div>
      <p className="font-primary font-normal text-[0.8125rem] w-full sm:w-106">
        {productData.description}
      </p>
      <ProductSizes sizes={productData.sizes} />
      <ProductColors colors={productData.colors} />
      <ProductActions product={productData} />
    </div>
  );
}
