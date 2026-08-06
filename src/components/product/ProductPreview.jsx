import ProductThumbnails from "./ProductThumbnails";

export default function ProductPreview() {
  return (
    <div className="flex flex-col md:flex-row gap-7.75">
      <ProductThumbnails />
      <div className="w-full h-full sm:w-105.75 sm:h-125 bg-background-secondary rounded-[10px]">
        <img
          className="w-full h-full object-contain sm:object-none"
          src="/src/assets/images/product/product-details/product-details-main.png"
          alt="Asgaard sofa"
        ></img>
      </div>
    </div>
  );
}
