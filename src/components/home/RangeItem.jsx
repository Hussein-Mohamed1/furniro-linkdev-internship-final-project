export default function RangeItem({ image, label }) {
  return (
    <div className="flex-[0_1_381px] max-w-[381px] min-w-0 w-full md:w-auto">
      <img
        src={image}
        alt={label}
        className="w-full h-[480px] object-cover"
      />
      <p className="text-[20px] font-bold text-[#333333] mt-[30px]">
        {label}
      </p>
    </div>
  );
}