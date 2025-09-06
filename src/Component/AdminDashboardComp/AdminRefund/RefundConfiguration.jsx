import React, { useState } from "react";

const RefundConfiguration = () => {
  const [refundTime, setRefundTime] = useState(10);
  const [stickerFile, setStickerFile] = useState(null);

  const handleTimeSubmit = (e) => {
    e.preventDefault();
    console.log("Refund Time:", refundTime);
  };

  const handleStickerSubmit = (e) => {
    e.preventDefault();
    console.log("Sticker File:", stickerFile);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Set Refund Time */}
        <div className="bg-gray-50 rounded shadow">
          <div className="border-b px-4 py-2">
            <h5 className="text-lg font-medium">Set Refund Time</h5>
          </div>
          <form onSubmit={handleTimeSubmit} className="p-4 space-y-4">
            <div className="flex flex-col lg:flex-row items-center gap-4">
              <label className="lg:w-1/3 font-medium">
                Set Time for sending Refund Request
              </label>
              <div className="lg:w-1/3">
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={refundTime}
                  onChange={(e) => setRefundTime(e.target.value)}
                  placeholder=""
                  className="border rounded px-3 py-2 w-full"
                />
              </div>
              <div className="lg:w-1/3">
                <span className="block border rounded px-3 py-2 text-center">
                  days
                </span>
              </div>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-1 rounded text-sm"
              >
                Save
              </button>
            </div>
          </form>
        </div>

        {/* Set Refund Sticker */}
        <div className="bg-gray-50 rounded shadow">
          <div className="border-b px-4 py-2">
            <h5 className="text-lg font-medium">Set Refund Sticker</h5>
          </div>
          <form onSubmit={handleStickerSubmit} className="p-4 space-y-4">
            <div className="flex flex-col lg:flex-row items-center gap-4">
              <label className="lg:w-1/4 font-medium">Sticker</label>
              <div className="lg:w-3/4">
                <input
                  type="file"
                  onChange={(e) => setStickerFile(e.target.files[0])}
                  className="border rounded px-3 py-2 w-full"
                />
              </div>
            </div>

            {stickerFile && (
              <div className="flex justify-center">
                <img
                  src={URL.createObjectURL(stickerFile)}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded border"
                />
              </div>
            )}

            <div className="text-right">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-1 rounded text-sm"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RefundConfiguration;
