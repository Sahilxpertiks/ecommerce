import React from "react";
import { IoMdClose } from "react-icons/io";

const EditColorModal = ({ isOpen, onClose, color, onSave }) => {
  const [formValues, setFormValues] = React.useState(color || {});

  React.useEffect(() => {
    if (color) setFormValues(color);
  }, [color]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formValues);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-[400px] p-6 relative">
        {/* --- Header with Close Button --- */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Edit Color</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600 transition"
          >
            <IoMdClose size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block text-sm font-medium">Color Name</label>
            <input
              type="text"
              name="name"
              value={formValues.name || ""}
              onChange={handleChange}
              className="w-full border px-3 py-2  focus:outline-none focus:ring-2 focus:ring-[#D10024] rounded"
              required
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium">Color Code</label>
            <input
              type="text"
              name="colorCode"
              value={formValues.colorCode || ""}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              required
              pattern="^#[0-9A-Fa-f]{6}$"
            />
          </div>

          <div className="flex justify-end space-x-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#D10024] text-white rounded hover:bg-red-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditColorModal;
