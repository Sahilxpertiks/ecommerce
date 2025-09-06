import React from 'react';

const Coupon = ({ data }) => {
  return (
    <div className="flex flex-wrap gap-8">
      {data.map((val, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row border shadow-md p-4 rounded-lg w-full max-w-md"
        >
          {/* Left Section */}
          <div className="flex-1 flex flex-col justify-center items-center p-4 border-r md:border-r border-b md:border-b-0">
            <h1 className="text-2xl font-bold text-red-500">{val.offer}</h1>
            <p className="text-sm font-semibold text-gray-500 mt-2">Use Code:</p>
            <p className="text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1 rounded-md mt-1">{val.code}</p>

            <button className="mt-4 bg-red-500 text-white py-2 px-4 rounded-full font-bold hover:bg-red-600 transition duration-300">
              Redeem Now
            </button>
          </div>

          {/* Right Section */}
          <div className="flex-1 flex flex-col justify-center items-center p-4">
            <p className="text-sm font-semibold text-gray-500">Use Code:</p>
            <p className="text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1 rounded-md">{val.code}</p>
            <p className="text-xs text-gray-400 mt-2">Expires: {val.expiry}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Coupon;
