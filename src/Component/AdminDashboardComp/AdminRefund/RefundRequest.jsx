import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaUndo, FaTrash } from "react-icons/fa";

const salesOrder = [
  {
    id: 1,
    orderCode: "ORD123",
    refundStatus: "not paid",
    userDetails: {
      name: "Filon Asset Store",
      product: "Berne Men's Heritage Thermal-Lined Full-Zip Hoodie",
      productImage:
        "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/1HygXEMAIzeApDoe5bFqGaWf4UeSFmxzNhtRIj44.webp",
      email: "seller@example.com",
      amount: "12.50",
      pending: "Pending",
    },
  },
  {
    id: 2,
    orderCode: "ORD11123",
    refundStatus: "not paid",
    userDetails: {
      name: "Filon Asset Store",
      product: "Berne Men's Heritage Thermal-Lined Full-Zip Hoodie",
      productImage:
        "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/1HygXEMAIzeApDoe5bFqGaWf4UeSFmxzNhtRIj44.webp",
      email: "seller@example.com",
      amount: "12.50",
      pending: "Pending",
    },
  },
];

const RefundRequest = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filteredSalesOrder = salesOrder.filter((order) =>
    order.orderCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredSalesOrder.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentOrders = filteredSalesOrder.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const toggleOrderDetails = (id) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Refund Requests</h2>
        <input
          type="text"
          placeholder="Search by order code"
          className="border border-gray-300 rounded-md px-4 py-1 w-72 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border">
          <thead className="text-md bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3 w-12"></th>
              <th className="p-3">ID</th>
              <th className="p-3">Order Code</th>
              <th className="p-3">Refund Status</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((order) => (
              <React.Fragment key={order.id}>
                <tr className="border-b text-sm hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleOrderDetails(order.id)}
                      className={`text-white p-1 rounded-full 
    ${
      expandedOrderId === order.id
        ? "bg-[#D10024] hover:bg-[#b8001f]" // Dark color when expanded (minus)
        : "bg-[#EC6C81] hover:bg-[#e04564]" // Light color when collapsed (plus)
    }`}
                    >
                      {expandedOrderId === order.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.orderCode}</td>
                  <td className="p-3">
                    <button className="px-3 py-1 bg-[#FFC700] text-gray-700 rounded text-sm hover:bg-yellow-500">
                      {order.refundStatus}
                    </button>
                  </td>
                </tr>

                {expandedOrderId === order.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={3} className="p-4">
                      <div className="space-y-4 text-sm text-gray-700">
                        {/* Seller Name */}
                        <div className="flex gap-16 justify-start items-start">
                          <span className="font-semibold">Seller Name: </span>
                          {order.userDetails.name}
                        </div>

                        {/* Product */}
                        <div className="flex gap-24 justify-start items-start">
                          <span className="font-semibold">Product: </span>
                          <div className="flex gap-3">
                            <img
                              src={order.userDetails.productImage}
                              alt={order.userDetails.product}
                              className="w-12 h-12 object-cover rounded border"
                            />
                            <span className="self-center">
                              {order.userDetails.product}
                            </span>
                          </div>
                        </div>

                        {/* Email */}
                        <div className="flex gap-28 justify-start items-start">
                          <span className="font-semibold">Email: </span>
                          {order.userDetails.email}
                        </div>

                        {/* Price */}
                        <div className="flex gap-28 justify-start items-start">
                          <span className="font-semibold">Price: </span>$
                          {order.userDetails.amount}
                        </div>

                        {/* Seller Approval */}
                        <div className="flex gap-10 justify-start items-start">
                          <span className="font-semibold">
                            Seller Approval:{" "}
                          </span>
                          <span
                            className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                              order.userDetails.pending === "Pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {order.userDetails.pending}
                          </span>
                        </div>

                        {/* Options */}
                        <div className="flex gap-24 justify-start items-start ">
                          <span className="font-semibold">Option: </span>
                          <div className="flex justify-between items-center gap-4">
                            <button
                              title="Refund Now"
                              className="bg-green-100 text-green-600 hover:bg-green-200 rounded-full p-2"
                              onClick={() => console.log("Refund Now")}
                            >
                              <FaUndo size={16} />
                            </button>

                            <button
                              title="Reject Refund"
                              className="bg-red-100 text-red-600 hover:bg-red-200 rounded-full p-2"
                              onClick={() => console.log("Reject Refund")}
                            >
                              <FaTrash size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {currentOrders.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 px-6 text-center text-gray-500">
                  No orders found.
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
        itemsPerPageOptions={generateItemsPerPageOptions(
          filteredSalesOrder.length
        )}
      />
    </div>
  );
};

export default RefundRequest;
