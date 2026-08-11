import { useState } from "react";

export default function ProductSizes({ sizes }) {
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  return (
    <div className="mt-5.5">
      <span className="text-sm text-text-footer font-normal font-primary">
        Size
      </span>

      <div className="mt-3 mb-4.5 flex gap-4">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`flex size-7.5 cursor-pointer font-primary font-normal items-center justify-center rounded-[5px] text-[0.8125rem] transition-colors
              ${
                selectedSize === size
                  ? "bg-primary text-white"
                  : "bg-background-secondary hover:bg-primary/50"
              }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
