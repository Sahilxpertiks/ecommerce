import React, { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";

const EditModal = ({
  show,
  title,
  fields,
  initialValues,
  onSave,
  onClose,
  loading,
}) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setFormData(initialValues || {});
  }, [initialValues]);

  if (!show) return null;

  const handleChange = (e, name) => {
    setFormData({ ...formData, [name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg  font-[500]">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-red-500"
          >
            <IoMdClose size={22} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block  font-[500] mb-1">{field.label}</label>
              <input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(e, field.name)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                placeholder={field.placeholder}
                required={field.required ?? true}
              />
            </div>
          ))}
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-[#D10024] text-white px-4 py-2 rounded hover:bg-red-700 transition "
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
