import React, { useState, useEffect } from "react";

const DropDown = ({ field, options = [], onSelect, width, value }) => {
  const [isOpen, setIsOpen] = useState(false);

  const displayLabel = value || field.placeholder;

  const handleSelect = (option) => {
    setIsOpen(false);
    onSelect && onSelect(option);
  };

  return (
    <div className={`relative mb-4 ${width}`}>
      <label className="block font-medium mb-1 text-sm text-gray-700">
        {field.label}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 text-left bg-white border rounded focus:outline-none"
      >
        {displayLabel}
      </button>
      {isOpen && (
        <ul className="absolute z-10 w-full mt-1 bg-white border rounded shadow max-h-60 overflow-y-auto">
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DropDown;
