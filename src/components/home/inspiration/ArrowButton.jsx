export default function ArrowButton({
  direction = "right",
  onClick,
  disabled = false,
  ariaLabel,
}) {
  const isLeft = direction === "left";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`absolute cursor-pointer top-1/2 h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary
        shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-70 hidden 2xl:flex
        ${isLeft ? "-left-6" : "left-194"}  
      `}
    >
      <span
        className={`icon-chevron-right text-2xl ${
          isLeft ? "-scale-x-100" : ""
        }`}
      />
    </button>
  );
}
