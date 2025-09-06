import React from "react";

const ImageUpload = ({ data, width, onImageSelect, required }) => {
  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      console.log(`Selected image for "${fieldName}":`, file);
      onImageSelect && onImageSelect(fieldName, file);
    }
  };
  return (
    <div className={`space-y-4 mb-4 ${width}`}>
      {data.map((field, idx) => (
        <div key={idx} className="w-full">
          <label
            htmlFor={`file_input_${idx}`}
            className="block mb-2 text-sm font-medium text-gray-700 dark:text-white"
          >
            {field.label}
          </label>
          <input
            id={`file_input_${idx}`}
            type="file"
            name={field.name}
            required={required}
            className="w-full text-slate-500 font-medium text-sm bg-gray-100 
                       file:cursor-pointer cursor-pointer file:border-0 
                       file:py-2 file:px-4 file:mr-4 
                       file:bg-gray-800 file:hover:bg-gray-700 
                       file:text-white rounded"
            onChange={(e) => handleFileChange(e, field.name)}
          />
        </div>
      ))}
    </div>
  );
};

export default ImageUpload;
