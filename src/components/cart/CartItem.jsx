import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../../context/CurrencyContext";
import { useRemoveFromCart, useUpdateCartItem } from "@/hooks/useCart";
import { toast } from "sonner";

import defaultSofaImg from "../../assets/images/product/product-details/product-details-main.png";

export default function CartItem({ item }) {
  const { formatPrice } = useCurrency();
  const { mutate: removeItem, isPending } = useRemoveFromCart();
  const { mutate: updateQuantity } = useUpdateCartItem();

  if (!item) return null;

  const {
    id,
    productId,
    name ,
    price ,
    quantity ,
    maxQuantity = 10,
    image,
  } = item;

  const [localQty, setLocalQty] = useState(quantity);
  useEffect(() => { setLocalQty(quantity); }, [quantity]);

  const targetProductId = productId || id;
  const itemSubtotal = Number(price) * Number(localQty);
  const imageSrc = image || defaultSofaImg;

  const handleQuantityChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    if (val === "") {
      setLocalQty("");
      return;
    }
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed >= 1) {
      const finalQty = Math.min(parsed, maxQuantity);
      setLocalQty(finalQty.toString());
      updateQuantity({ cartItemId: id, quantity: finalQty });
    }
  };

  const handleBlur = () => {
    const parsed = parseInt(localQty, 10);
    if (isNaN(parsed) || parsed < 1) {
      setLocalQty(quantity);
      updateQuantity({ cartItemId: id, quantity: 1 });
    }
  };

  const handleRemove = () => {
    removeItem(id, {
      onSuccess: () => toast.success("Item removed from cart"),
      onError: () => toast.error("Failed to remove item"),
    });
  };

  const handleImgError = (e) => {
    e.currentTarget.src = defaultSofaImg;
  };

  return (
    <div className="w-full py-2 font-primary">
      {/* Desktop */}
      <div className="hidden items-center gap-2 md:grid md:grid-cols-[3fr_2fr_1.5fr_2fr_0.5fr]">
        <Link
          to={`/product/${targetProductId}`}
          className="flex min-w-0 items-center gap-4 transition-opacity hover:opacity-80 sm:gap-6"
        >
          <img
            src={imageSrc}
            alt={name}
            onError={handleImgError}
            className="h-26.25 w-26.25 shrink-0 rounded-[10px] bg-background-secondary object-cover"
          />

          <span className="text-base text-text-footer transition-colors hover:text-primary">
            {name}
          </span>
        </Link>

        <div className="text-center text-base text-text-footer">
          {formatPrice(price)}
        </div>

        <div className="flex justify-center">
          <input
            type="text"
            inputMode="numeric"
            value={localQty}
            onChange={handleQuantityChange}
            onBlur={handleBlur}
            className="h-8 w-8 rounded-[5px] border border-cart-border text-center text-sm text-text-dark outline-none cursor-text focus:border-primary"
          />
        </div>

        <div className="text-center text-base font-medium text-text-dark">
          {formatPrice(itemSubtotal)}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={handleRemove}
            disabled={isPending}
            className="cursor-pointer border-none bg-transparent text-xl text-primary transition-opacity duration-200 hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Remove item"
          >
            {isPending ? (
              <span className="inline-block size-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
            ) : (
              <span className="icon-trush text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-3 rounded-xl border border-secondary bg-white p-3 shadow-2xs md:hidden">
        <div className="flex items-center justify-between gap-3">
          <Link
            to={`/product/${targetProductId}`}
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <img
              src={imageSrc}
              alt={name}
              onError={handleImgError}
              className="h-20 w-20 shrink-0 rounded-[10px] bg-background-secondary object-cover"
            />

            <div>
              <h3 className="text-base font-semibold text-text-dark transition-colors hover:text-primary">
                {name}
              </h3>

              <p className="text-sm text-text-footer">{formatPrice(price)}</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleRemove}
            disabled={isPending}
            className="p-2 text-primary hover:opacity-70 disabled:opacity-50"
            aria-label="Remove item"
          >
            {isPending ? (
              <span className="inline-block size-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
            ) : (
              <span className="icon-trush text-xl text-primary" />
            )}
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-secondary pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-text-footer">Qty:</span>

            <input
              type="text"
              inputMode="numeric"
              value={localQty}
              onChange={handleQuantityChange}
              onBlur={handleBlur}
              className="h-8 w-8 rounded border border-cart-border text-center text-xs font-semibold outline-none cursor-text focus:border-primary"
            />
          </div>

          <div className="text-right">
            <span className="block text-xs text-text-footer">Subtotal</span>

            <span className="text-base font-medium text-text-dark">
              {formatPrice(itemSubtotal)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
