const images = [
  "/src/assets/images/product/product-details/product-details-1.png",
  "/src/assets/images/product/product-details/product-details-2.png",
  "/src/assets/images/product/product-details/product-details-3.png",
  "/src/assets/images/product/product-details/product-details-4.png",
];
export default function ProductThumbnails() {
  return (
    <div className="flex flex-row justify-evenly md:justify-start gap-0 md:flex-col md:gap-8">
      {images.map((image, index) => (
        <div
          key={index}
          className="w-19 h-20 bg-background-secondary rounded-[10px]"
        >
          <img
            className="w-full h-full object-contain"
            src={image}
            alt={`product image ${index}`}
          ></img>
        </div>
      ))}
    </div>
  );
}
