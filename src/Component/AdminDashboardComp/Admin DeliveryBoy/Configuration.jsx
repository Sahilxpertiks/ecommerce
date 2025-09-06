import React, { useState } from "react";

const Configuration = () => {
  const [paymentType, setPaymentType] = useState("commission");
  const [salary, setSalary] = useState(0);
  const [commission, setCommission] = useState(10);
  const [mailNotification, setMailNotification] = useState(false);
  const [otpNotification, setOtpNotification] = useState(false);
  const [longitude, setLongitude] = useState("");
  const [latitude, setLatitude] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      paymentType,
      salary,
      commission,
      mailNotification,
      otpNotification,
      longitude,
      latitude,
    });
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
      {/* Payment Configuration */}
      <div className="col-span-1 mx-auto w-full">
        <div className="bg-gray-50  rounded shadow">
          <div className="border-b px-4 py-2">
            <h5 className="font-semibold text-gray-700">Payment Configuration</h5>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="font-medium">Monthly Salary</label>
                <input
                  type="radio"
                  name="paymentType"
                  value="salary"
                  checked={paymentType === "salary"}
                  onChange={() => setPaymentType("salary")}
                  className="accent-green-600"
                />
              </div>

              {paymentType === "salary" && (
                <div>
                  <label className="font-medium">Salary Amount</label>
                  <div className="flex mt-1">
                    <input
                      type="number"
                      className="border rounded-l px-2 py-1 w-full"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                    />
                    <span className="inline-flex items-center bg-gray-100 border px-3">
                      USD
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <label className="font-medium">Per Order Commission</label>
                <input
                  type="radio"
                  name="paymentType"
                  value="commission"
                  checked={paymentType === "commission"}
                  onChange={() => setPaymentType("commission")}
                  className="accent-green-600"
                />
              </div>

              {paymentType === "commission" && (
                <div>
                  <label className="font-medium">Commission Rate</label>
                  <div className="flex mt-1">
                    <input
                      type="number"
                      className="border rounded-l px-2 py-1 w-full"
                      value={commission}
                      onChange={(e) => setCommission(e.target.value)}
                    />
                    <span className="inline-flex items-center bg-gray-100 border px-3">
                      USD
                    </span>
                  </div>
                </div>
              )}

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-[#D10024] text-white px-6 py-2 rounded hover:bg-red-600 transition"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Notification Configuration */}
      <div className="col-span-1 mx-auto w-full">
        <div className="bg-gray-50  rounded shadow">
          <div className="border-b px-4 py-2">
            <h5 className="font-semibold text-gray-700">
              Notification Configuration
            </h5>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="font-medium">Send Mail</label>
                <input
                  type="checkbox"
                  checked={mailNotification}
                  onChange={(e) => setMailNotification(e.target.checked)}
                  className="accent-green-600"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="font-medium">Send OTP</label>
                <input
                  type="checkbox"
                  checked={otpNotification}
                  onChange={(e) => setOtpNotification(e.target.checked)}
                  className="accent-green-600"
                />
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-[#D10024] text-white px-6 py-2 rounded hover:bg-red-600 transition"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Pickup Location */}
      <div className="col-span-1 lg:col-span-2 mx-auto w-full">
        <div className="bg-gray-50  rounded shadow">
          <div className="border-b px-4 py-2">
            <h5 className="font-semibold text-gray-700">
              Pickup Location For Delivery Boy
            </h5>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-medium">Longitude</label>
                <input
                  type="text"
                  className="border w-full px-2 py-1 rounded mt-1"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                />
              </div>

              <div>
                <label className="font-medium">Latitude</label>
                <input
                  type="text"
                  className="border w-full px-2 py-1 rounded mt-1"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                />
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-[#D10024] text-white px-6 py-2 rounded hover:bg-red-600 transition"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Configuration;
