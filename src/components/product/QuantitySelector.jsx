export default function QuantitySelector({
  quantity,
  maxQuantity,
  onIncrease,
  onDecrease,
}) {
  return (
    <div className="flex items-center justify-evenly font-primary font-medium text-base gap-8.75 rounded-[10px] border border-text-footer px-3.75 py-4.75 md:justify-start">
      <button
        onClick={onDecrease}
        disabled={quantity === 1}
        className="cursor-pointer font-normal disabled:cursor-not-allowed disabled:opacity-50"
      >
        -
      </button>

      <span>{quantity}</span>

      <button
        onClick={onIncrease}
        disabled={quantity === maxQuantity}
        className="cursor-pointer font-normal disabled:cursor-not-allowed disabled:opacity-50"
      >
        +
      </button>
    </div>
  );
}
