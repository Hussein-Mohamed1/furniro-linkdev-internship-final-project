import Stars from "@/components/common/Stars";
import ProductActions from "./ProductActions";
import ProductColors from "./ProductColors";
import ProductSizes from "./ProductSizes";
import { useCart } from "@/hooks/useCart";
import { useCurrency } from "@/context/CurrencyContext";

export default function ProductInfoContent({ productContent }) {
  const { data: cartItems } = useCart();
  const { formatPrice } = useCurrency();
  const cartItem = cartItems?.find(
    (item) => String(item.productId) === String(productContent.id),
  );

  return (
    <div className="flex flex-col items-center text-center xl:items-start xl:text-start">
      <div className="flex flex-wrap items-center justify-center gap-4 xl:justify-start">
        <h2 className="font-primary font-normal text-[2.625rem]">
          {productContent.title}
        </h2>
        {cartItem && cartItem.quantity > 0 && (
          <div className="flex items-center gap-1.5 rounded-full bg-background-secondary px-4 py-1.5 text-sm font-medium text-primary">
            <i className="icon-cart text-lg" />
            <span>{cartItem.quantity} in cart</span>
          </div>
        )}
      </div>
      <p className="font-primary font-medium text-2xl text-text-footer mb-2.5">
        {formatPrice(productContent.price)}
      </p>
      <div className="flex items-center gap-4.5 mb-3.25">
        <Stars stars={productContent.stars} />
        <span className="w-px h-7.5 bg-text-footer mr-1"></span>
        <span className="font-primary font-normal text-sm text-text-footer">
          {productContent.reviewsCount} Customer Review
        </span>
      </div>
      <p className="font-primary font-normal text-[0.8125rem] w-full sm:w-106">
        {productContent.description}
      </p>
      <ProductSizes sizes={productContent.sizes} />
      <ProductColors colors={productContent.colors} />
      <ProductActions product={productContent} />
    </div>
  );
}
