import React from "react";
import { NavLink } from "react-router-dom";

const BulkImport = () => {
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Bulk Import </h2>
      </div>
      <div className="bg-red-100 text-red-600 border border-red-300 p-3 mt-2">
        <strong>Step 1:</strong>
        <p>1. Download the skeleton file and fill it with proper data.</p>
        <p>
          2. You can download the example file to understand how the data must
          be filled.
        </p>
        <p>
          3. Once you have downloaded and filled the skeleton file, upload it in
          the form below and submit.
        </p>
        <p>
          4. After uploading products you need to edit them and set product's
          images and choices.
        </p>
      </div>

      <div className="mt-4">
        <NavLink
          to="/"
          download
        >
          <button className="bg-[#D10024] hover:bg-red-600 text-white px-4 py-2 rounded">
            Download CSV
          </button>
        </NavLink>
      </div>

      {/* Step 2 */}
      <div className="bg-red-100 text-red-600 border border-red-300 p-3 mt-4">
        <strong>Step 2:</strong>
        <p>1. Category and Brand should be in numerical id.</p>
        <p>2. You can download the pdf to get Category and Brand id.</p>
      </div>

      <div className="my-4 flex gap-2 flex-wrap">
        <NavLink
          to="/"
        >
          <button className="bg-[#D10024] hover:bg-red-600 text-white px-4 py-2 rounded">
            Download Category
          </button>
        </NavLink>
        <NavLink
          to="/"
          download
        >
          <button className="bg-[#D10024] hover:bg-red-600 text-white px-4 py-2 rounded">
            Download Brand
          </button>
        </NavLink>
      </div>
      <div className="bg-white shadow rounded">
        {/* Header */}
        <div className="border-b px-4 py-2">
          <h5 className="text-lg font-semibold">
            <strong>Upload Product File</strong>
          </h5>
        </div>

        {/* Body */}
        <div className="p-4">
          <form
            className="space-y-4"
            method="POST"
            encType="multipart/form-data"
          >
            <input
              type="hidden"
              name="_token"
              value="bjstQxrtdwKvEsAyLwmPsLy9jxCx9ewSN5fg3ItY"
              autoComplete="off"
            />

            <div className="flex flex-col">
              <label className="block text-sm font-medium text-gray-700">
                Choose File
              </label>
              <input
                type="file"
                name="bulk_file"
                required
                className="mt-1 block w-full border rounded px-3 py-2 text-sm"
              />
            </div>

            <div>
              <button
                type="submit"
                className="bg-[#D10024] hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Upload CSV
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BulkImport;
