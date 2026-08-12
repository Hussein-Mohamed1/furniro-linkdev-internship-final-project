import { useRemoveFromCart } from "@/hooks/useCart";
import { useCurrency } from "@/context/CurrencyContext";
import { toast } from "sonner";

function CartItem({ product }) {
  const { formatPrice } = useCurrency();
  const { mutate: removeItem, isPending } = useRemoveFromCart();
  const handleRemove = () => {
    removeItem(product.id, {
      onSuccess: () => toast.success("Item removed from cart"),
      onError: () => toast.error("Failed to remove item"),
    });
  };
  return (
    <div className="flex items-center gap-8 pt-10.5">
      <img
        src={product.image}
        alt={product.name}
        className="h-25 w-25 rounded-[6px] object-fill"
      />

      <div className="flex flex-col gap-1">
        <span className="text-[16px] font-normal text-black">
          {product.name}
        </span>

        <div className="flex items-center gap-3.75">
          <span className="text-base text-black">{product.quantity}</span>

          <span className="text-xs text-black">X</span>

          <span className="text-xs font-medium text-primary">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>

      <span
        className="icon-del-item ml-auto cursor-pointer text-xl text-text-footer"
        onClick={handleRemove}
        disabled={isPending}
      ></span>
    </div>
  );
}

export default CartItem;
