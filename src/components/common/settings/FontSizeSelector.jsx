export default function FontSizeSelector({
  fontSizes,
  selectedSize,
  setSelectedSize,
}) {
  return (
    <section className="flex flex-col gap-3.5">
      <span className="border-b pb-1.5 text-sm font-bold tracking-[1px] text-text-secondary uppercase">
        Font Size
      </span>

      <div className="flex gap-2">
        {fontSizes.map((size) => {
          const isActive = selectedSize === size.value;
          return (
            <button
              key={size.id}
              type="button"
              aria-label={`Select ${size.label} font size`}
              onClick={() => setSelectedSize(size.value)}
              className={`flex flex-1 cursor-pointer items-center border-2 justify-center rounded-lg px-2 py-1.5 text-xs font-medium transition-all duration-200
                      ${
                        isActive
                          ? "border-primary bg-primary/5"
                          : "border-transparent bg-background hover:border-primary/40"
                      }`}
              style={{ fontSize: size.value }}
            >
              {size.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
