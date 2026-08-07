export default function InspirationCard({ image, currentIndex }) {
  return (
    <div
      className="absolute bottom-2.5 left-2.5 w-57 flex flex-col items-center bg-white/60 py-2.5 px-3 text-center backdrop-blur-8
        xl:bottom-2.5 xl:left-2.5 xl:p-3 2xl:bottom-6 2xl:left-6 2xl:py-7.875 2xl:px-6.25
      "
    >
      <div className="flex items-center gap-2 text-xs font-medium text-text-secondary xl:text-xs 2xl:text-base">
        <span>{String(currentIndex + 1).padStart(2, "0")}</span>

        <span className="h-px w-6.75 bg-text-secondary" />

        <span>{image.category}</span>
      </div>

      <h3 className="text-sm font-semibold text-primary xl:text-base 2xl:text-[1.75rem]">
        {image.title}
      </h3>
    </div>
  );
}
