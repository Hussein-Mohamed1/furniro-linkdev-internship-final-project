export default function ProductItem({ product }) {
  const { name, subtitle, price, oldPrice, mainImage, isNewArrival } = product;

  const discountPercent = oldPrice
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : null;

  return (
    <div className="relative group w-[285px] bg-white text-left">
      <img
        src={mainImage}
        alt={name}
        className="w-full h-[301px] object-cover"
      />

      {discountPercent && (
        <span className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#e97171] text-white text-base font-medium flex items-center justify-center">
          -{discountPercent}%
        </span>
      )}

      {isNewArrival && (
        <span className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#2ec1ac] text-white text-base font-medium flex items-center justify-center">
          New
        </span>
      )}

      <h3 className="text-xl font-semibold text-[#3a3a3a] leading-tight px-4 pt-4 pb-2">
        {name}
      </h3>
      <p className="text-sm font-medium text-[#898989] px-4 pb-2">
        {subtitle}
      </p>
      <div className="flex items-center gap-2 px-4 pb-4">
        <span className="font-semibold text-[#3a3a3a]">Rp {price.toLocaleString()}</span>
        {oldPrice && (
          <span className="text-base font-normal text-[#b0b0b0] line-through">
            Rp {oldPrice.toLocaleString()}
          </span>
        )}
      </div>

      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button className="w-[202px] h-12 bg-white text-[#b88e2f] font-semibold text-base">
          Add to cart
        </button>
        <div className="flex gap-5">
          <span className="flex items-center gap-1 text-white font-semibold text-base cursor-pointer">
            <i className="icon-product_share"></i> Share
          </span>
          <span className="flex items-center gap-1 text-white font-semibold text-base cursor-pointer">
            <i className="icon-product-compare"></i> Compare
          </span>
          <span className="flex items-center gap-1 text-white font-semibold text-base cursor-pointer">
            <i className="icon-heart"></i> Like
          </span>
        </div>
      </div>
    </div>
  );
}