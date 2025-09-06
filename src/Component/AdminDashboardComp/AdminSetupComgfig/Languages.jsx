import React, { useState } from "react";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import DropDown from "../../InputFilledComp/DropDown";
import ImageUpload from "../../InputFilledComp/ImageUpload";
import Pagination from "../../PaginationComp/Pagination";
import { NavLink } from "react-router-dom";
import { FaEye, FaTrash } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    name: "John Doe",
    amount: "$120.00",
    method: "Credit Card",
    txnID: "TXN123456",
    reciept: "https://placeholder.co/400x400",
    status: true,
    date: "2025-07-22",
  },
  {
    id: 2,
    name: "Alice Smith",
    amount: "$85.00",
    method: "PayPal",
    txnID: "TXN654321",
    reciept: "https://placeholder.co/400x400",
    status: false,
    date: "2025-07-21",
  },
];
const Languages = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [products, setProducts] = useState(initialProducts);

  const filtered = products.filter((prod) =>
    prod.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const handleApprovalToggle = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  const handleSubmit = () => {
    console.log("datatata");
  };

  const dropdownFields = {
    label: "Default Language",
    placeholder: "Choose language",
  };
  const options = ["English", "Hindi", "Arabic"];

  const handleDropdownSelect = (value) => {
    console.log("Selected:", value);
  };
  const uploads = [
    {
      label: "English Trasnlation File",
      name: "English Trasnlation File",
    },
  ];
  const handleImageSelect = (fieldName, file) => {
    console.log(`Image selected for ${fieldName}:`, file);
    // Example: you can preview the image URL
    console.log("Preview URL:", URL.createObjectURL(file));
  };
  return (
    <>
      <div className="mb-6 flex gap-4 justify-between items-start ">
        <div className="w-[50%]">
          <div className="w-[100%] bg-white  shadow-md rounded-md  border  mx-auto">
            <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
              <h5 className="text-lg font-semibold">Default Language</h5>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4 px-4 py-3">
                <DropDown
                  field={dropdownFields}
                  options={options}
                  onSelect={handleDropdownSelect}
                  width="w-[100%]"
                />
              </div>

              <div className="text-right  px-4 pb-4">
                <button
                  type="submit"
                  className="bg-[#D10024] text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  Save
                </button>
              </div>
            </form>
          </div>

          <div className="w-[100%] bg-white  shadow-md rounded-md  border  mx-auto">
            <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
              <h5 className="text-lg font-semibold">Import App Translations</h5>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4 px-4 py-3">
                <ImageUpload
                  data={uploads}
                  width="w-[50%]"
                  onImageSelect={handleImageSelect}
                />
              </div>

              <div className="text-right  px-4 pb-4">
                <button
                  type="submit"
                  className="bg-[#D10024] text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  Import
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className=" w-[50%] mb-1 pb-0 bg-red-50 border border-red-200 p-4 rounded-md">
          <h6 className="text-info text-red-600 font-semibold mb-2">
            Language Settings Instructions
          </h6>
          <ul className="list-disc pl-5 text-sm text-[#D10024] space-y-1">
            <li>
              To create a new language, click <strong>Add New Language</strong>.
            </li>
            <li>
              Enter the <strong>Language Name</strong>,{" "}
              <strong>Language Code</strong> (short form), and{" "}
              <strong>Flutter App Lang Code</strong>.
            </li>
            <li>
              Click <strong>Save</strong>. The page will redirect to the
              language listing page.
            </li>
            <li>
              You can select any language from the list as the{" "}
              <strong>System Default Language</strong> and click Save.
            </li>
            <li>
              To import app translation files, select the file and click{" "}
              <strong>Import</strong>.
            </li>
          </ul>

          <h6 className="text-info text-red-600 font-semibold mt-4 mb-2">
            Translation Settings Instructions
          </h6>
          <ul className="list-disc pl-5 text-sm text-red-700 space-y-1 pb-1 mb-3">
            <li>
              Click the <strong>“Translation”</strong> option next to the
              language you want to edit.
            </li>
            <li>
              On the Translation page, <strong>“Translate By Google”</strong>{" "}
              button to automatically translate your website content.
            </li>
            <li>
              To sync translations for the mobile app, click{" "}
              <strong>“Sync Translation For App”</strong>.
            </li>
            <li>
              To export the translation file, click{" "}
              <strong>“Export arb File”</strong>.
            </li>
            <li>
              To manually update any translation value, edit the value fields
              and click <strong>Save</strong>.
            </li>
            <li>
              To copy all keys into the value fields, click{" "}
              <strong>“Copy Translations”</strong>, then click Save.
            </li>
            <li>Google Translate won't override your custom translations.</li>
          </ul>
        </div>
      </div>

      <div className="p-4 bg-white shadow-lg rounded-xl">
        <div className="flex justify-between items-center mb-4 gap-2">
          <h2 className="text-xl font-medium text-gray-600">Language</h2>
          <input
            type="text"
            placeholder="Search by name,amount,approval"
            className="border border-gray-300 rounded-md px-4 py-1 w-72 focus:outline-none focus:border-[#D10024]"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          {/* <NavLink
            to="/admin/setup-configuration/add-new-language"
            className="text-white bg-[#D10024] px-4 py-2 rounded-lg"
          >
            Add New Language
          </NavLink> */}
        </div>

        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full text-sm text-left text-gray-700 border overflow-s-scroll">
            <thead className="text-md bg-gray-100 text-gray-600 border-b">
              <tr>
                <th className="p-3">Name </th>
                <th className="p-3">Status</th>
                <th className="p-3">Options</th>
              </tr>
            </thead>
            <tbody>
              {current.map((prod, index) => (
                <tr key={index} className="border-b text-sm hover:bg-gray-50">
                  <td className="p-3">{prod.name}</td>

                  <td className="p-3">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={prod.status}
                        onChange={() => handleApprovalToggle(prod.id)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:bg-green-500 relative transition">
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-full"></div>
                      </div>
                    </label>
                  </td>
                  <td className="p-3 flex gap-4 ">
                    <button className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full">
                      <FaEye size={14} />
                    </button>
                    <button className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full">
                      <FaTrash size={14} />
                    </button>
                  </td>
                </tr>
              ))}

              {current.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="py-6 px-6 text-center text-gray-500"
                  >
                    No staff found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
          itemsPerPage={usersPerPage}
          onItemsPerPageChange={(value) => {
            setUsersPerPage(value);
            setCurrentPage(1);
          }}
          itemsPerPageOptions={generateItemsPerPageOptions(filtered.length)}
        />
      </div>
    </>
  );
};

export default Languages;
