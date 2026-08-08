export default function ColorSelector({
  colors,
  selectedColor,
  setSelectedColor,
}) {
  return (
    <section className="flex flex-col gap-3.5">
      <span className="border-b pb-1.5 text-sm font-bold tracking-[1px] text-text-secondary uppercase">
        Primary Color
      </span>

      <div className="flex flex-wrap items-center gap-3">
        {colors.map((color) => (
          <button
            key={color.value}
            type="button"
            title={color.name}
            aria-label={`Select ${color.name}`}
            onClick={() => setSelectedColor(color.value)}
            className={`size-6 rounded-full
                                border-2 border-transparent
                                transition-all duration-200
                                hover:scale-120
                                ${
                                  selectedColor === color.value
                                    ? "scale-115 ring-2 ring-primary ring-offset-2"
                                    : ""
                                }`}
            style={{
              backgroundColor: color.value,
            }}
          />
        ))}
      </div>
    </section>
  );
}
