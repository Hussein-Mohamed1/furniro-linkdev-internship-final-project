import { Link } from "react-router-dom";
import MetaItem from "./MetaItem";
const productData = {
  meta: [
    {
      title: "SKU",
      value: "SS001",
    },
    {
      title: "Category",
      value: "Sofas",
    },
    {
      title: "Tags",
      value: "Sofa, Chair, Home, Shop",
    },
  ],
};
export default function ProductMeta() {
  return (
    <>
      <hr className="mt-15 mb-10.25 h-px border-none bg-product-separator" />

      <div className="flex flex-col gap-3 font-primary font-normal text-base">
        {productData.meta.map((item, index) => (
          <MetaItem key={index} title={item.title} value={item.value} />
        ))}

        <MetaItem title="Share">
          <div className="flex items-center gap-5">
            <Link to="#" aria-label="Facebook">
              <span className="icon-facebook cursor-pointer text-xl text-black" />
            </Link>

            <Link to="#" aria-label="LinkedIn">
              <span className="icon-linkedin cursor-pointer text-[1.625rem] text-black" />
            </Link>

            <Link to="#" aria-label="X">
              <span className="icon-X cursor-pointer text-xl text-black" />
            </Link>
          </div>
        </MetaItem>
      </div>
    </>
  );
}
