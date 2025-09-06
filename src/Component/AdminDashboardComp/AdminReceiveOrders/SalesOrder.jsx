import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import SalesOrderDetails from "./SalesOrderDetails";

const salesOrder = [
  {
    id: 1,
    orderId: "ORD123",
    image: "https://placehold.co/300x300",
    username: "John Doe",
    email: "john@example.com",
    phone: "1234567890",
    address: "123 Main St, City, Country",
  },
  {
    id: 2,
    orderId: "ORD124",
    image: "https://placehold.co/300x300",
    username: "Jane Smith",
    email: "jane@example.com",
    phone: "9876543210",
    address: "456 Elm St, Town, Country",
  },
];

const SalesOrder = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];

    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);

    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filteredSalesORder = salesOrder.filter((user) => {
    const email = user.email.toLowerCase();
    const phone = user.phone;
    const orderId = user.orderId;
    return (
      email.includes(searchTerm.toLowerCase()) ||
      phone.includes(searchTerm) ||
      orderId.includes(searchTerm)
    );
  });

  const totalPages = Math.ceil(filteredSalesORder.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstProduct = indexOfLastUser - usersPerPage;
  const currentProducts = filteredSalesORder.slice(
    indexOfFirstProduct,
    indexOfLastUser
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleUserClick = (order) => {
    setSelectedOrder(order);
  };

  const handleBack = () => {
    setSelectedOrder(null);
  };
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      {!selectedOrder ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Received Details
            </h2>
            <input
              type="text"
              placeholder="Search by orderId email  Number"
              className="border border-gray-300 rounded-md px-4 py-2 w-74 focus:outline-none focus:border-[#D10024]"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <div className="overflow-x-auto rounded-md">
            <table className="min-w-full text-sm text-left text-gray-700 border">
              <thead className="text-md bg-gray-100 text-gray-600 border-b">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Address</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((order, index) => (
                  <tr
                    key={order.id}
                    className="border-b text-sm hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="p-3"  onClick={() => handleUserClick(order)}>{order.orderId}</td>
                    
                    
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.email}
                    </td>
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.phone}
                    </td>
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.address}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                          InProcessing
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="py-6 px-6 text-center text-gray-500"
                    >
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
              filteredSalesORder.length
            )}
          />
        </>
      ) : (
        <SalesOrderDetails back={handleBack}/>
      )}
    </div>
  );
};

export default SalesOrder;
