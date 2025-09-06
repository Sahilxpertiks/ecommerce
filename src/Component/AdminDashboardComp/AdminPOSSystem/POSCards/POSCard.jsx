import React from "react";
import { FaPlus } from "react-icons/fa";

const POSCard = ({ data }) => {
  return (
    <div className="flex flex-wrap justify-start items-start gap-4 h-screen  overflow-y-scroll">
      {data.map((product) => (
        <div
          key={product.id}
          className="bg-white h-[250px] w-full md:w-[23%]  cursor-pointer relative rounded shadow hover:shadow-md transition-all group overflow-hidden"
        >
          {/* Image & Badges */}
          <div className="relative">
            {/* Top Left: Stock Badge */}
            <span className="absolute top-1 left-1 z-10">
              <span className="inline-block bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                In stock: {product.stock}
              </span>
            </span>

            {/* Bottom Left: Variant Badge */}
            <span className="absolute bottom-1 left-1 z-10">
              <span className="inline-block bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded truncate max-w-[120px]">
                {product.variant}
              </span>
            </span>

            {/* Product Image */}
            <div className="h-[180px] flex items-center justify-center bg-white">
              <img
                src={product?.image}
                alt="image"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="p-2 md:p-3">
            <div className="truncate font-semibold text-sm mb-2">
              {product.title}
            </div>
            <div className="text-black font-medium">${product.price}</div>
          </div>

          {/* Hover Overlay with Plus Icon */}
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <FaPlus size={30} color="#ffffff" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default POSCard;
