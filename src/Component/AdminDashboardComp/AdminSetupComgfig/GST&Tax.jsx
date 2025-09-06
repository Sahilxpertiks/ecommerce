import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaEye, FaTrash } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    name: "GST",
    amount: "$120.00",
    method: "Credit Card",
    txnID: "TXN123456",
    reciept: "https://placeholder.co/400x400",
    status: true,
    date: "2025-07-22",
  },
  {
    id: 2,
    name: "Tax",
    amount: "$85.00",
    method: "PayPal",
    txnID: "TXN654321",
    reciept: "https://placeholder.co/400x400",
    status: false,
    date: "2025-07-21",
  },
];
const GSTTax = () => {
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
  return (
    <div>
      <div className="p-4 bg-white shadow-lg rounded-xl">
        <div className="flex justify-between items-center mb-4 gap-2">
          <h2 className="text-xl font-medium text-gray-600">All Taxes
</h2>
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
                        <th className="p-3">Tax Type </th>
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
    </div>
  );
};

export default GSTTax;
