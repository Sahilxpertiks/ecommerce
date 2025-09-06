import React, { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { BASE_URL } from "../../../apiConfig";

const EditWarrantyModal = ({ show, onClose, warranty, onSave }) => {
  const [warrantyText, setWarrantyText] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (warranty) {
      setWarrantyText(warranty.warrantyText || "");
      setFile(null);
      setPreview(warranty.logo ? `${BASE_URL}${warranty.logo}` : null);
    }
  }, [warranty]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) {
      setPreview(URL.createObjectURL(selected)); // show new file preview
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("warrantyText", warrantyText);

    if (file) {
      formData.append("warrantyLogo", file);
    } else {
      formData.append("existingLogo", warranty.logo || "");
    }

    onSave(warranty.id, formData);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg shadow-lg w-[500px] p-6 relative">
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-semibold">Edit Warranty</h2>
          <button
            className="text-gray-500 text-[18px] hover:text-gray-800"
            onClick={onClose}
          >
            <IoMdClose />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Warranty Text
            </label>
            <input
              type="text"
              value={warrantyText}
              onChange={(e) => setWarrantyText(e.target.value)}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024] "
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Logo (40x40)
            </label>
            <div className="flex items-center gap-2 bg-[#f3f4f6]">
              <label className="cursor-pointer bg-[#1f2937] px-4 py-2 rounded-tl-md rounded-bl-md text-white">
                Choose File
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <span
                className="text-gray-700 
               "
              >
                {file
                  ? file.name
                  : warranty.logo
                  ? warranty.logo.split("/").pop()
                  : "No file selected"}
              </span>
            </div>

            
            {preview && (
              <div className="mt-3">
                <p className="text-sm text-gray-700 font-medium mb-1">
                  Preview
                </p>
                <img
                  src={preview}
                  alt="Selected Logo Preview"
                  className="h-16 w-16 object-contain border rounded"
                />
              </div>
            )}
          </div>

        
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 rounded-md"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#D10024] text-white rounded hover:bg-red-700 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditWarrantyModal;
