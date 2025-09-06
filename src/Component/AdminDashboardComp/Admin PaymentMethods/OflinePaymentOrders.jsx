import React, { useState } from "react";
import { FaTrash, FaEye } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { MdDownload } from "react-icons/md";
import { GoBell } from "react-icons/go";
import Pagination from "../../PaginationComp/Pagination";

const initialProducts = [
  {
    id: 1,
    orderCode: "ORD123",
    product: 3,
    customer: "John Doe",
    seller: "Shop A",
    amount: "$120.00",
    deliveryStatus: "Delivered",
    paymentMethod: "Credit Card",
    paymentStatus: "paid",
    refund: "No",
  },
  {
    id: 2,
    orderCode: "ORD124",
    product: 2,
    customer: "Alice Smith",
    seller: "Shop B",
    amount: "$85.00",
    deliveryStatus: "Pending",
    paymentMethod: "PayPal",
    paymentStatus: "unpaid",
    refund: "Pending",
  },
];

const OfflinePaymentOrders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const [products, setProducts] = useState(initialProducts);


  const filtered = products.filter(
    (prod) =>
      prod.orderCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prob.amount.toLowerCase().include(searchTerm.toLowerCase()) ||
      prob.paymentSatus.toLowerCase().include(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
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
        <h2 className="text-xl font-medium text-gray-600">
          {" "}
          offline Payment Orders
        </h2>
        <input
          type="text"
          placeholder="Search Order,amount, paymentStatus"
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
              <th className="p-3">OrderCode: </th>
              <th className="p-3">Num.ofProducts </th>
              <th className="p-3">Customer</th>
              <th className="p-3">Seller</th>
              <th className="p-3">Amount</th>
              <th className="p-3">DeliveryStatus </th>
              <th className="p-3">Paymentmethod </th>
              <th className="p-3">PaymentStatus </th>
              <th className="p-3">Refund </th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {current.map((prod) => (
              <tr className="border-b text-sm hover:bg-gray-50">
                <td className="p-3">{prod.orderCode}</td>
                <td className="p-3">{prod.product}</td>
                <td className="p-3">{prod.customer}</td>
                <td className="p-3">{prod.seller}</td>
                <td className="p-3">{prod.amount}</td>
                <td className="p-3">{prod.deliveryStatus}</td>
                <td className="p-3">{prod.paymentMethod}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded text-sm ${
                      prod.paymentStatus === "unpaid"
                        ? "bg-[#D10024] text-white"
                        : "bg-green-500 text-white"
                    }`}
                  >
                    {prod.paymentStatus === "unpaid" ? "Unpaid" : "Paid"}
                  </span>
                </td>
                <td className="p-3">{prod.refund}</td>

                <td className="p-3 flex gap-4 ">
                  <button
                    onClick={() => toggleDetails(prod.id)}
                    className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                  >
                    <FaEye size={14} />
                  </button>
                  <button
                    onClick={() => toggleDetails(prod.id)}
                    className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                  >
                    <GoBell size={14} />
                  </button>

                  <button className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full">
                    <FaTrash size={14} />
                  </button>
                  <button className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full">
                    <MdDownload size={14} />
                  </button>
                </td>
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

export default OfflinePaymentOrders;
