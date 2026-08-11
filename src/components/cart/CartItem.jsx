import { useCurrency } from "../../context/CurrencyContext";
import { useRemoveFromCart } from "@/hooks/useCart";
import { toast } from "sonner";

import defaultSofaImg from "../../assets/images/product/product-details/product-details-main.png";

export default function CartItem({ item }) {
  const { formatPrice } = useCurrency();
  const removeMutation = useRemoveFromCart();

  if (!item) return null;

  const {
    id,
    name = "Asgaard sofa",
    price = 250000,
    quantity = 1,
    image,
  } = item;

  const itemSubtotal = Number(price) * Number(quantity);
  const imageSrc = image || defaultSofaImg;

  const handleRemove = async () => {
    try {
      await removeMutation.mutateAsync(id);

      toast.success("Item removed from cart");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const handleImgError = (e) => {
    e.currentTarget.src = defaultSofaImg;
  };

  return (
    <div className="w-full py-2 font-primary">
      {/* Desktop */}
      <div className="hidden items-center gap-2 md:grid md:grid-cols-[3fr_2fr_1.5fr_2fr_0.5fr]">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <img
            src={imageSrc}
            alt={name}
            onError={handleImgError}
            className="h-26.25 w-26.25 shrink-0 rounded-[10px] bg-background-secondary object-cover"
          />

          <span className="text-base text-text-footer">{name}</span>
        </div>

        <div className="text-center text-base text-text-footer">
          {formatPrice(price)}
        </div>

        <div className="flex justify-center">
          <input
            type="number"
            min="1"
            value={quantity}
            readOnly
            className="h-10 w-10 rounded-[5px] border border-cart-border text-center text-base text-text-dark outline-none [appearance:textfield]"
          />
        </div>

        <div className="text-center text-base font-medium text-text-dark">
          {formatPrice(itemSubtotal)}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={handleRemove}
            disabled={removeMutation.isPending}
            className="cursor-pointer border-none bg-transparent text-xl text-primary transition-opacity duration-200 hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Remove item"
          >
            {removeMutation.isPending ? (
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
          <div className="flex items-center gap-3">
            <img
              src={imageSrc}
              alt={name}
              onError={handleImgError}
              className="h-20 w-20 shrink-0 rounded-[10px] bg-background-secondary object-cover"
            />

            <div>
              <h3 className="text-base font-semibold text-text-dark">{name}</h3>

              <p className="text-sm text-text-footer">{formatPrice(price)}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            disabled={removeMutation.isPending}
            className="p-2 text-primary hover:opacity-70 disabled:opacity-50"
            aria-label="Remove item"
          >
            {removeMutation.isPending ? (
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
              type="number"
              min="1"
              value={quantity}
              readOnly
              className="h-8 w-10 rounded border border-cart-border text-center text-xs font-semibold outline-none [appearance:textfield]"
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
