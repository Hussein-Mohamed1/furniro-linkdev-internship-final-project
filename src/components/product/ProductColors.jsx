import { useState } from "react";

export default function ProductColors({ colors }) {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <div>
      <span className="text-sm text-text-footer font-primary font-normal">
        Color
      </span>

      <div className="mt-3 mb-8 flex gap-4">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => setSelectedColor(color)}
            className={`relative size-7.5 cursor-pointer rounded-full
              ${
                selectedColor === color
                  ? "after:absolute after:-inset-0.5 after:rounded-full after:border-2 after:border-primary after:content-['']"
                  : ""
              }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}
