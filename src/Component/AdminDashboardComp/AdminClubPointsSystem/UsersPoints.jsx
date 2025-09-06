import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaEye } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    orderCode: "ORD-1001",
    points: 120,
    customerName: "John Doe",
    convertStatus: "Converted",
    earnedAt: "2025-06-12 14:30",
    published: true,
  },
  {
    id: 2,
    orderCode: "ORD-1002",
    points: 80,
    customerName: "Jane Smith",
    convertStatus: "Pending",
    earnedAt: "2025-06-13 10:20",
    published: false,
  },
];

const UsersPoints = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const [products, setProducts] = useState(initialProducts);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filtered = products.filter(
    (prod) =>
      prod.orderCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(prod.points).includes(searchTerm) ||
      prod.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const togglePublished = (id) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, published: !prod.published } : prod
      )
    );
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Users Points</h2>
        <input
          type="text"
          placeholder="Search by order code, points, or customer"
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
              <th className="p-3">ID</th>
              <th className="p-3">Order Code</th>
              <th className="p-3">Points</th>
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

                  <td className="p-3">{prod.id}</td>
                  <td className="p-3">{prod.orderCode}</td>
                  <td className="p-3">{prod.points}</td>
                  <td className="p-3 flex gap-4 ">
                    <button
                      onClick={() => toggleDetails(prod.id)}
                      className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                    >
                      <FaEye size={14} />
                    </button>
                  </td>
                </tr>

                {expandedId === prod.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={4} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Customer Name:</span>
                          {prod.customerName}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Convert Status:</span>
                          {prod.convertStatus}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Earned At:</span>
                          {prod.earnedAt}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="5" className="py-6 px-6 text-center text-gray-500">
                  No products found.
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

export default UsersPoints;
