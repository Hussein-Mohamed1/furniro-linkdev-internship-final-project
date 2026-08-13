import { Spinner } from "@/components/ui/spinner";
import { useAddToCart, useCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { useState } from "react";
import QuantitySelector from "./QuantitySelector";

export default function ProductActions({ product }) {
  const [quantity, setQuantity] = useState(1);

  const { data: cartItems } = useCart();
  const { mutate: addToCart, isPending } = useAddToCart();

  if (!cartItems) return;

  const cartItem = cartItems?.find(
    (item) => String(item.productId) === String(product.id),
  );
  const cartQuantity = cartItem?.quantity || 0;
  const remainingQuantity = Math.max(0, product.maxQuantity - cartQuantity);
  const isOverQuantity = cartQuantity + quantity > product.maxQuantity;

  const increase = () => {
    if (quantity < remainingQuantity) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    // console.log(product.id, quantity);
    addToCart(
      {
        productId: product.id,
        quantity,
      },
      {
        onSuccess: () => {
          toast.success("Product added to cart");
          setQuantity(1);
        },
        onError: () => {
          toast.error("Failed to add product to cart");
        },
      },
    );
  };

  return (
    <div className="flex flex-col gap-2.5 md:flex-row">
      <QuantitySelector
        quantity={quantity}
        maxQuantity={remainingQuantity}
        onIncrease={increase}
        onDecrease={decrease}
      />

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isPending || remainingQuantity === 0 || isOverQuantity}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-[15px] border border-black px-12 py-4 font-primary text-xl font-normal disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending && <Spinner />}
        {isPending
          ? "Adding..."
          : remainingQuantity === 0
            ? "No More Available"
            : "Add To Cart"}
      </button>

      <button
        type="button"
        className="rounded-[15px] border border-black px-12 py-4 font-primary text-xl font-normal"
      >
        + Compare
      </button>
    </div>
  );
}
