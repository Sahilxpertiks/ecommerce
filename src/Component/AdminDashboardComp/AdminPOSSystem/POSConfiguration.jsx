import React, { useState } from "react";

const POSConfiguration = () => {
  const [posActivated, setPosActivated] = useState(true); // POS toggle switch
  const [printWidth, setPrintWidth] = useState(""); // Print width input

  const handleToggle = () => {
    setPosActivated(!posActivated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Print Width Submitted:", printWidth);
    console.log("POS Activated:", posActivated);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">
          POS Activation for Seller
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* POS Toggle */}
        <div className="bg-white shadow rounded">
          <div className="px-4 py-3 border-b bg-gray-100 text-gray-700">
            <h5 className="text-base font-semibold">
              POS Activation for Seller
            </h5>
          </div>
          <div className="p-4 text-center">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={posActivated}
                onChange={handleToggle}
                className="sr-only peer"
              />
              <div
                className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 relative 
                  after:content-[''] after:absolute after:top-0.5 after:left-[2px] 
                  after:bg-white after:border-gray-300 after:border after:rounded-full 
                  after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"
              ></div>
            </label>
            <p className="mt-2 text-sm text-gray-600">
              {posActivated ? "POS is Activated" : "POS is Deactivated"}
            </p>
          </div>
        </div>

        {/* Thermal Printer Size */}
        <div className="bg-white shadow rounded">
          <div className="px-4 py-3 border-b bg-gray-100 text-gray-700">
            <h5 className="text-base font-semibold">Thermal Printer Size</h5>
          </div>
          <div className="p-4 text-center">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center border rounded overflow-hidden">
                <input
                  type="text"
                  className="flex-grow px-3 py-2 outline-none"
                  placeholder="Print width in mm"
                  value={printWidth}
                  onChange={(e) => setPrintWidth(e.target.value)}
                />
                <span className="px-3 bg-gray-100 text-gray-600">mm</span>
              </div>
              <div className="text-right">
                <button
                  type="submit"
                  className="bg-[#D10024] text-white px-4 py-2 text-sm rounded hover:bg-red-600 transition"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSConfiguration;
