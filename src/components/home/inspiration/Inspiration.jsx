import { useState } from "react";
import { inspirationData } from "@/data/inspirationData";
import InspirationContent from "./InspirationContent";
import InspirationGallery from "./InspirationGallery";

export default function Inspiration() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalImages = inspirationData.length;

  const handleNext = () => {
    if (currentIndex < totalImages - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <section
      className="flex flex-col items-center overflow-x-hidden bg-main-background px-4 py-8 text-center sm:px-6 sm:py-10 
    xl:justify-between xl:flex-row xl:px-15 xl:py-12 xl:text-left 2xl:justify-center 2xl:pr-0 2xl:pl-25"
    >
      <InspirationContent />

      <InspirationGallery
        images={inspirationData}
        currentIndex={currentIndex}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSelect={setCurrentIndex}
      />
    </section>
  );
}
