import React from 'react';
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
  onItemsPerPageChange,
  itemsPerPageOptions
}) => {
  const handleClick = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-4 gap-4">
      
      {/* Items per page selector */}
      <div className="flex items-center gap-2">
        <label className="text-lg font-medium text-gray-700">Show:</label>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="border border-gray-300 rounded px-2 py-1 text-sm"
        >
          {itemsPerPageOptions.map((count) => (
            <option key={count} value={count}>
              {count}
            </option>
          ))}
        </select>
        <span className="text-lg text-gray-700">per page</span>
      </div>

      {/* Page navigation buttons */}
      <div className="flex items-center">
        <button
          onClick={() => handleClick(currentPage - 1)}
          disabled={currentPage === 1}
          className="rounded-bl-lg rounded-tl-lg p-2"
        >
          <div className="flex items-center gap-[3px]">
            <MdKeyboardArrowLeft size="20px" />
            <span className="text-black">Previous</span>
          </div>
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => handleClick(index + 1)}
            className={`h-8 mx-[2px] border-2 w-8 rounded-[6px] ${
              currentPage === index + 1
                ? 'border-none text-[#DCFCE7] bg-[#D10024]'
                : 'text-black'
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => handleClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="rounded-br-lg rounded-tr-lg p-2"
        >
          <div className="flex items-center gap-[3px]">
            <span className="text-black">Next</span>
            <MdOutlineKeyboardArrowRight size="20px" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default Pagination;
