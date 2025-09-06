import React, { useState } from "react";

const AddNewNotes =() =>{
  const [noteType, setNoteType] = useState("refund");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      note_type: noteType,
      description,
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b">
          <h5 className="text-lg font-semibold mb-0">Note Information</h5>
        </div>

        <div className="px-6 py-4">
          <form onSubmit={handleSubmit}>

            {/* Type */}
            <div className="mb-4 flex flex-col md:flex-row md:items-center">
              <label className="md:w-1/3 font-medium">Type</label>
              <div className="md:w-2/3">
                <select
                  value={noteType}
                  onChange={(e) => setNoteType(e.target.value)}
                  required
                  className="border rounded w-full px-3 py-2"
                >
                  <option value="refund">Refund</option>
                  <option value="warranty">Warranty</option>
                  <option value="shipping">Shipping</option>
                  <option value="delivery">Delivery</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="mb-4 flex flex-col md:flex-row">
              <label className="md:w-1/3 font-medium">
                Description
                <p className="text-xs">(Max 900 characters)</p>
              </label>
              <div className="md:w-2/3">
                <textarea
                  rows={8}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={900}
                  className="border rounded w-full px-3 py-2"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="text-right">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNewNotes;
