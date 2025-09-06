import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { NavLink } from "react-router-dom";

const initialProducts = [
  {
    id: 1,
    name: "John Doe",
    amount: "$120.00",
    method: "Credit Card",
    txnID: "TXN123456",
    reciept: "https://placeholder.co/400x400",
    approval: true,
    date: "2025-07-22",
  },
  {
    id: 2,
    name: "Alice Smith",
    amount: "$85.00",
    method: "PayPal",
    txnID: "TXN654321",
    reciept: "https://placeholder.co/400x400",
    approval: false,
    date: "2025-07-21",
  }
];

const OfflineCustomerPackage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [products, setProducts] = useState(initialProducts);


  const filtered = products.filter(
    (prod) =>
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prob.amount.toLowerCase().include(searchTerm.toLowerCase()) ||
      prob.approval.toLowerCase().include(searchTerm.toLowerCase())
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
        item.id === id ? { ...item, approval: !item.approval } : item
      )
    );
  };
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2">
        <h2 className="text-xl font-medium text-gray-600">
          {" "}
          Offline Customer Package Payment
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
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border overflow-s-scroll">
          <thead className="text-md bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3">Name </th>
              <th className="p-3">Amount</th>
              <th className="p-3">Method</th>
              <th className="p-3">TXN ID </th>
              <th className="p-3">Reciept </th>
              <th className="p-3">Approval </th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {current.map((prod, index) => (
              <tr key={index} className="border-b text-sm hover:bg-gray-50">
                <td className="p-3">{prod.name}</td>
                <td className="p-3">{prod.amount}</td>
                <td className="p-3">{prod.method}</td>
                <td className="p-3">{prod.txnID}</td>
                <td className="p-3">
                 <NavLink
                    to={prod.reciept}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm hover:underline"
                  >
                    View Receipt
                  </NavLink>
                </td>
                <td className="p-3">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={prod.approval}
                      onChange={() => handleApprovalToggle(prod.id)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:bg-green-500 relative transition">
                      <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-full"></div>
                    </div>
                  </label>
                </td>
                <td className="p-3">{prod.date}</td>
              </tr>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 px-6 text-center text-gray-500">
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
  );
};

export default OfflineCustomerPackage;
