import React, { useState } from "react";
import { FaMinus } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";

const Accordion = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full  mx-auto space-y-4">
      {data.map((item, index) => (
        <div key={index} className="border border-gray-300 rounded-lg">
          <button
            className="w-full uppercase text-left p-4 font-semibold bg-gray-100 hover:bg-gray-200 flex justify-between items-center"
            onClick={() => toggleAccordion(index)}
          >
            {item.title}
            <span>{openIndex === index ? <FaMinus/> : <IoMdAdd size={20}/>}</span>
          </button>
          {openIndex === index && (
            <div className="p-4 bg-white text-gray-700">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
