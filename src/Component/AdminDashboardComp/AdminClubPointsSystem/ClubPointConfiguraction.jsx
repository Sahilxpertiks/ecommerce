import React, { useState } from "react";

const ClubPointConfiguration = () => {
  const [points, setPoints] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can send the `points` value to an API here
    console.log("Submitted points:", points);
  };

  return (
    <div className="p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded shadow">
          <div className="border-b px-6 py-4">
            <h5 className="text-lg font-semibold">Convert Point To Wallet</h5>
          </div>

          <div className="p-6">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col sm:flex-row items-center mb-4">
                <div className="sm:w-1/3 w-full mb-2 sm:mb-0">
                  <label className="block font-medium">Set Point For $1.000</label>
                </div>

                <div className="sm:w-1/2 w-full">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="form-input border border-gray-300 rounded px-4 py-2 w-full"
                    placeholder="100"
                    value={points}
                    onChange={(e) => setPoints(e.target.value)}
                    required
                  />
                </div>

                <div className="sm:w-1/6 w-full text-center mt-2 sm:mt-0">
                  <label className="block font-medium">Points</label>
                </div>
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </form>

            <p className="text-sm mt-4 text-gray-600">
              <b>Note:</b> You need to activate the wallet option first before using the club point add-on.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClubPointConfiguration;
