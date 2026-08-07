import ArrowButton from "./ArrowButton";
import InspirationCard from "./InspirationCard";
import InspirationDots from "./InspirationDots";

export default function InspirationGallery({
  images,
  currentIndex,
  onNext,
  onPrevious,
  onSelect,
}) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === images.length - 1;

  const currentImage = images[currentIndex];

  return (
    <div
      className="relative font-primary flex w-full flex-col flex-wrap items-center gap-3.5 mt-5 xl:gap-5
    2xl:w-auto 2xl:flex-row 2xl:flex-nowrap 2xl:items-start 2xl:gap-6 2xl:ml-10.5
  "
    >
      {/* Main image */}
      <div className="relative h-145.5 w-full max-w-105 xl:max-w-none xl:w-101">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.image}
            alt={image.title}
            className={`absolute top-0 left-0 h-full w-full object-cover transition-opacity duration-300
          ${
            index === currentIndex
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }
          2xl:h-145.5
          2xl:w-101
        `}
          />
        ))}

        <InspirationCard image={currentImage} currentIndex={currentIndex} />

        {/* Arrow on image */}
        <span
          className="absolute right-0 left-59.5 bottom-2.5 flex h-9 w-9 items-center justify-center bg-primary text-white
        xl:right-auto xl:bottom-2.5 xl:h-10 xl:w-10 2xl:bottom-6 2xl:left-63 2xl:h-12 2xl:w-12"
        >
          <span className="icon-arrow-right text-2xl" />
        </span>
      </div>

      {/* Right gallery */}
      <div className="relative h-auto w-full overflow-hidden 2xl:h-121.5 2xl:w-108.25">
        {images.map((image, index) => {
          const relativeIndex =
            (index - currentIndex + images.length) % images.length;

          let positionClass = "translate-x-[433px] opacity-0";

          if (relativeIndex === 1) {
            positionClass = "translate-x-0 opacity-100 2xl:w-[372px]";
          } else if (relativeIndex === 2) {
            positionClass = "translate-x-[396px] opacity-100 2xl:w-[37px]";
          }

          return (
            <img
              key={index}
              src={image.image}
              alt={image.title}
              className={`pointer-events-none absolute top-0 left-0 h-121.5 object-cover transition-all duration-300
                            ${positionClass}
                            max-2xl:opacity-0
                        `}
            />
          );
        })}
      </div>

      <ArrowButton
        direction="right"
        onClick={onNext}
        disabled={isLast}
        ariaLabel="Next inspiration"
      />

      <ArrowButton
        direction="left"
        onClick={onPrevious}
        disabled={isFirst}
        ariaLabel="Previous inspiration"
      />

      <InspirationDots
        total={images.length}
        currentIndex={currentIndex}
        onSelect={onSelect}
      />
    </div>
  );
}
