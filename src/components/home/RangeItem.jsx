import { Link } from "react-router-dom";

export default function RangeItem({ image, label }) {
  return (
    <Link to={`/shop?category=${label.toLowerCase()}`}>
      <div className="flex-[0_1_23.8125rem] max-w-[23.8125rem] min-w-0 w-full md:w-auto">
        <img
          src={image}
          alt={label}
          className="w-full h-[30rem] object-cover"
        />
        <p className="text-[1.25rem] font-bold text-heading mt-[1.875rem]">
          {label}
        </p>
      </div>
    </Link>
  );
}
