import { useState } from "react";
export default function Pagination({ products, itemsPerPage, children }) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const start = startIndex + 1;
  const end = Math.min(startIndex + itemsPerPage, products.length);
  const resultsText = `Showing ${start}–${end} of ${products.length} results`;
  const changePage = (page) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    if (currentPage > 1) changePage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) changePage(currentPage + 1);
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <>
      {children(currentProducts, resultsText)}

      <div className="flex items-center justify-center gap-[2.375rem] mt-8 font-primary">
        <span
          onClick={handlePrev}
          className={`flex items-center justify-center px-6 min-w-[6.125rem] h-[3.75rem] rounded-[0.625rem] font-light text-[1.25rem] transition-colors ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-background-secondary text-text-dark cursor-pointer hover:bg-primary hover:text-white"
          }`}
        >
          Prev
        </span>
        {pages.map((page) => (
          <span
            key={page}
            onClick={() => changePage(page)}
            className={`flex items-center justify-center w-[3.75rem] h-[3.75rem] rounded-[0.625rem] cursor-pointer font-normal text-[1.25rem] ${
              currentPage === page
                ? "bg-primary text-white"
                : "bg-background-secondary text-text-dark"
            }`}
          >
            {page}
          </span>
        ))}
        <span
          onClick={handleNext}
          className={`flex items-center justify-center px-6 min-w-[6.125rem] h-[3.75rem] rounded-[0.625rem] font-light text-[1.25rem] transition-colors ${
            currentPage === totalPages || totalPages === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-background-secondary text-text-dark cursor-pointer hover:bg-primary hover:text-white"
          }`}
        >
          Next
        </span>
      </div>
    </>
  );
}
