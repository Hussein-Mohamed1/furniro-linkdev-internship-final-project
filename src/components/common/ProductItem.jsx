import { Link } from "react-router-dom";
import { useCurrency } from "@/context/CurrencyContext";
import { useAddToCart, useCart } from "@/hooks/useCart";
import { toast } from "sonner";

export default function ProductItem({ product }) {
  const { id, name, subtitle, price, oldPrice, mainImage, isNewArrival } =
    product;
  const discountPercent = oldPrice
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : null;
  const { formatPrice } = useCurrency();
  const { data: cartItems } = useCart();
  const { mutate: addToCart, isPending } = useAddToCart();

  if (!cartItems) return;

  const cartItem = cartItems?.find(
    (item) => String(item.productId) === String(product.id),
  );

  const isInCart = cartItem?.productId === product.id;

  const handleAddToCart = () => {
    addToCart(
      {
        productId: id,
        quantity: 1,
      },
      {
        onSuccess: () => {
          toast.success("Product added to cart");
        },
        onError: () => {
          toast.error("Failed to add product to cart");
        },
      },
    );
  };

  return (
    <Link to={`/product/${id}`}>
      <div className="relative group w-[17.8125rem] bg-white text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
        <img
          src={mainImage}
          alt={name}
          className="w-full h-[18.8125rem] object-cover"
        />

        {discountPercent && (
          <span className="absolute top-6 right-6 w-12 h-12 rounded-full bg-discount text-white text-base font-medium flex items-center justify-center">
            -{discountPercent}%
          </span>
        )}

        {isNewArrival && (
          <span className="absolute top-6 right-6 w-12 h-12 rounded-full bg-new text-white text-base font-medium flex items-center justify-center">
            New
          </span>
        )}

        <h3 className="text-xl font-semibold text-text-dark leading-tight px-4 pt-4 pb-2">
          {name}
        </h3>
        <p className="text-sm font-medium text-text-light-gray px-4 pb-2">
          {subtitle}
        </p>
        <div className="flex items-center gap-2 px-4 pb-4">
          <span className="font-semibold text-text-dark">
            {formatPrice(price)}
          </span>
          {oldPrice && (
            <span className="text-base font-normal text-old-price line-through">
              {formatPrice(oldPrice)}
            </span>
          )}
        </div>
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            className={`w-[12.625rem] h-12 text-primary font-semibold text-base ${
              isInCart || isPending
                ? "bg-surface/65 cursor-not-allowed"
                : "bg-surface cursor-pointer"
            }`}
            disabled={isInCart || isPending}
            onClick={(e) => {
              e.preventDefault();
              handleAddToCart();
            }}
          >
            {isPending
              ? "Adding..."
              : isInCart
                ? "Already in Cart"
                : "Add to cart"}
          </button>
          <div className="flex gap-5">
            <span className="flex items-center gap-1 text-white font-semibold text-base cursor-pointer">
              <i className="icon-product_share"></i> Share
            </span>
            <span className="flex items-center gap-1 text-white font-semibold text-base cursor-pointer">
              <i className="icon-product-compare"></i> Compare
            </span>
            <span className="flex items-center gap-1 text-white font-semibold text-base cursor-pointer">
              <i className="icon-heart"></i> Like
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
