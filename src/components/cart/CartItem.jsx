import { useCurrency } from "../../context/CurrencyContext";
import defaultSofaImg from "../../assets/images/product/product-details/product-details-main.png";

export default function CartItem({ item, onRemove, onUpdateQuantity }) {
  const { formatPrice } = useCurrency();

  if (!item) return null;

  const { name = "Asgaard sofa", price = 250000, quantity = 1, image } = item;
  const itemSubtotal = price * quantity;
  const imageSrc = image || defaultSofaImg;

  const handleQtyChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1) {
      onUpdateQuantity?.(val);
    }
  };

  const handleImgError = (e) => {
    e.currentTarget.src = defaultSofaImg;
  };

  return (
    <div className="font-primary py-2 w-full">
      {/* Desktop */}
      <div className="hidden md:grid md:grid-cols-[3fr_2fr_1.5fr_2fr_0.5fr] items-center gap-2">
        <div className="flex items-center gap-4 sm:gap-6 min-w-0">
          <img
            src={imageSrc}
            alt={name}
            onError={handleImgError}
            className="h-26.25 w-26.25 shrink-0 rounded-[10px] bg-background-secondary object-cover"
          />
          <span className="text-base text-text-footer">{name}</span>
        </div>
        <div className="text-center text-base text-text-footer">{formatPrice(price)}</div>
        <div className="flex justify-center">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={handleQtyChange}
            className="h-10 w-10 rounded-[5px] border border-cart-border text-center text-base text-text-dark outline-none [appearance:textfield]"
          />
        </div>
        <div className="text-center text-base font-medium text-text-dark">{formatPrice(itemSubtotal)}</div>
        <div className="text-center">
          <button
            type="button"
            onClick={onRemove}
            className="cursor-pointer border-none bg-transparent text-xl text-primary transition-opacity duration-200 hover:opacity-70"
            aria-label="Remove item"
          >
            <span className="icon-trush text-primary" />
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex md:hidden flex-col gap-3 p-3 bg-white rounded-xl border border-secondary shadow-2xs">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={imageSrc}
              alt={name}
              onError={handleImgError}
              className="h-20 w-20 shrink-0 rounded-[10px] bg-background-secondary object-cover"
            />
            <div>
              <h3 className="font-semibold text-text-dark text-base">{name}</h3>
              <p className="text-sm text-text-footer">{formatPrice(price)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="p-2 text-primary hover:opacity-70"
            aria-label="Remove item"
          >
            <span className="icon-trush text-xl text-primary" />
          </button>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-secondary">
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-footer font-medium">Qty:</span>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={handleQtyChange}
              className="h-8 w-10 rounded border border-cart-border text-center text-xs font-semibold outline-none [appearance:textfield]"
            />
          </div>
          <div className="text-right">
            <span className="text-xs text-text-footer block">Subtotal</span>
            <span className="text-base font-medium text-text-dark">{formatPrice(itemSubtotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
