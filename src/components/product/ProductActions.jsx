import { useState } from "react";
import QuantitySelector from "./QuantitySelector";

export default function ProductActions({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    if (quantity < product.maxQuantity) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      quantity,
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-2.5">
      <QuantitySelector
        quantity={quantity}
        maxQuantity={product.maxQuantity}
        onIncrease={increase}
        onDecrease={decrease}
      />

      <button
        onClick={handleAddToCart}
        className="rounded-[15px] border font-primary font-normal border-black px-12 py-4 text-xl"
      >
        Add To Cart
      </button>

      <button className="rounded-[15px] border font-primary font-normal border-black px-12 py-4 text-xl">
        + Compare
      </button>
    </div>
  );
}
