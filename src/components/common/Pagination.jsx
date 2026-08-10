export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-center gap-[38px] mt-8">
      {pages.map((page) => (
        <span
          key={page}
          onClick={() => onPageChange(page)}
          className={`flex items-center justify-center w-[60px] h-[60px] rounded-[10px] cursor-pointer font-normal text-[20px] ${
            currentPage === page
              ? "bg-[#B88E2F] text-white"
              : "bg-[#F9F1E7] text-[#3a3a3a]"
          }`}
        >
          {page}
        </span>
      ))}
      <span
        onClick={handleNext}
        className="flex items-center justify-center w-[98px] h-[60px] rounded-[10px] bg-[#F9F1E7] text-[#3a3a3a] font-light text-[20px] cursor-pointer"
      >
        Next
      </span>
    </div>
  );
}