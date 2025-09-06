import React from "react";
import { FaCheck } from "react-icons/fa";

const DeliveryOrderDeatils = ({ back }) => {
  const steps = [
    {
      id: 10,
      icon: <FaCheck />,
      time: "05:43 AM",
      label: "Receiving orders",
      completed: true,
    },
    {
      id: 2,
      icon: <FaCheck />,
      time: "09:23 PM",
      label: "Order processing",
      completed: true,
    },
    { id: 3, label: "Being delivered", completed: false },
    { id: 4, label: "Delivered", completed: false },
  ];
  return (
    <>
      <div className={`mb-2 flex justify-between items-center border-b `}>
        <h5 className="font-semibold text-xl  ">Track Order</h5>
        <div className="mb-2 flex gap-4  justify-between items-center">
          <button className="px-3 py-1 bg-gray-300 rounded-lg" onClick={back}>
            Back
          </button>
          <button className="px-3 py-1 bg-[#D10024] text-[#ffff] rounded-lg">
            Delete
          </button>
        </div>
      </div>

      <div className="my-12 flex justify-between  items-center gap-0">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center w-full">
            {/* Circle + Label */}
            <div className="flex flex-col items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full text-white font-bold
                ${step.completed ? "bg-red-500" : "bg-green-500"}`}
              >
                {step.icon || step.id}
              </div>
              <div
                className={`mt-2 text-sm font-medium  ${
                  step.completed ? "text-black" : "text-gray-400"
                }`}
              >
                {step.label}
              </div>
              <span
                className={`text-[10px] ${
                  step.completed ? "text-black" : "text-gray-400"
                }`}
              >
                {step.time}
              </span>
            </div>

            {/* Line to next step */}
            {index !== steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 w-[200px] -mt-6 
                ${step.completed ? "bg-red-500" : "bg-gray-300"}`}
              ></div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default DeliveryOrderDeatils;
