export default function InspirationDots({ total, currentIndex, onSelect }) {
  return (
    <div className="static gap-5 flex translate-x-0 2xl:absolute 2xl:bottom-10.5 2xl:left-122 2xl:-translate-x-1/2">
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === currentIndex;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Go to inspiration ${index + 1}`}
            className={`size-3 cursor-pointer rounded-full transition-all hover:bg-primary
              ${
                isActive
                  ? "bg-primary outline-1 outline-primary outline-offset-8"
                  : "bg-slider"
              }
            `}
          />
        );
      })}
    </div>
  );
}
