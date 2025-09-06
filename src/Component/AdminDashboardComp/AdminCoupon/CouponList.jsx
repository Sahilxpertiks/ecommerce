import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaTrash, FaEdit } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    code: "ewqrtgreswty",
    type: "Product",
    startDate: "2025-07-01",
    endDate: "2025-07-31",
    validationDays: "30",
    status: true,
  },
  {
    id: 2,
    code: "bvfdxsghfgnf",
    type: "Order",
    startDate: "2025-07-05",
    endDate: "2025-07-20",
    validationDays: "15",
    status: false,
  },
];

const CouponList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const [products, setProducts] = useState(initialProducts);

  const filtered = products.filter((prod) =>
    prod.code.toLowerCase().includes(searchTerm.toLowerCase())||
  prob.type.toLowerCase().include(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleStatus = (id) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, status: !prod.status } : prod
      )
    );
  };

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2">
        <h2 className="text-xl font-medium text-gray-600">All Coupons</h2>
        <input
          type="text"
          placeholder="Search by code,type"
          className="border border-gray-300 rounded-md px-4 py-1 w-72 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border">
          <thead className="text-md bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3 w-12"></th>
              <th className="p-3">Code</th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {current.map((prod) => (
              <React.Fragment key={prod.id}>
                <tr className="border-b text-sm hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(prod.id)}
                      className={`text-white p-1 rounded-full ${
                        expandedId === prod.id
                          ? "bg-[#D10024] hover:bg-[#b8001f]"
                          : "bg-[#EC6C81] hover:bg-[#e04564]"
                      }`}
                    >
                      {expandedId === prod.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>

                  <td className="p-3">{prod.code}</td>
                  <td className="p-3 flex gap-4 ">
                    <button
                      onClick={() => toggleDetails(prod.id)}
                      className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full">
                      <FaTrash size={14} />
                    </button>
                  </td>
                </tr>

                {expandedId === prod.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={3} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Type:</span>
                          {prod.type}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">
                            Start Date:
                          </span>
                          {prod.startDate}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">End Date:</span>
                          {prod.endDate}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">
                            Validation Days:
                          </span>
                          {prod.validationDays}
                        </div>
                        <div className="flex gap-6 p-2">
                          <span className="font-semibold w-40">Status:</span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={prod.status}
                              onChange={() => toggleStatus(prod.id)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 px-6 text-center text-gray-500">
                  No coupons found.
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
  );
};

export default CouponList;
