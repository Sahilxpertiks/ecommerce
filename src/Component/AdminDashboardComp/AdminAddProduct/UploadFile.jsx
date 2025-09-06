import React, { useState } from "react";
import * as XLSX from "xlsx";

const UploadFile = () => {
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState(null);

  const handleChange = (e) => {
    const selected = e.target.files[0];

    if (selected) {
      const allowedTypes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
        "application/vnd.ms-excel", // .xls
        "text/csv", // .csv
      ];

      if (!allowedTypes.includes(selected.type)) {
        alert("Only .xlsx, .xls, and .csv files are allowed!");
        e.target.value = null;
        setFile(null);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        setParsedData(jsonData);
        console.log("Parsed Excel/CSV Data:", jsonData);
      };

      reader.readAsArrayBuffer(selected);
      setFile(selected);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file && parsedData) {
      console.log("Submitted File:", file);
      console.log("Submitted Data:", parsedData);
    } else {
      alert("Please upload a valid file first.");
    }
  };

  return (
    <div className="p-6 w-full  mx-auto bg-white rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-6">Upload Product List</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="file"
            name="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleChange}
            className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default UploadFile;
