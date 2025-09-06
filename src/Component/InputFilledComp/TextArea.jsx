import React from "react";

const TextArea = ({ areas, onChange, width }) => {
  return (
    <div className={`space-y-4 mb-4 ${width}`}>
      {areas.map((area, index) => (
        <div key={index} className="flex flex-col">
          <label className="mb-1 font-medium text-sm text-gray-700">
            {area.label}
          </label>
          <textarea
            placeholder={area.placeholder}
            value={area.value || ""}   // ✅ controlled by parent
            onChange={(e) => onChange(index, e.target.value)}
            className="border rounded-md p-2 w-full min-h-[80px] focus:outline-none focus:ring-2 focus:ring-[#D10024]"
          />
        </div>
      ))}
    </div>
  );
};

export default TextArea;
