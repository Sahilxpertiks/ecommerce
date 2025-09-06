import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import DeliveryOrderDeatils from "./DeliveryOrderDeatils";

const deliveredOrders = [
  {
    id: 1,
    orderId: "ORD123",
    trackingId: "TRK001",
    image: "https://placehold.co/300x300",
    username: "John Doe",
    email: "john@example.com",
    phone: "1234567890",
    address: "123 Main St, City, Country",
  },
  {
    id: 2,
    orderId: "ORD124",
    trackingId: "TRK002",
    image: "https://placehold.co/300x300",
    username: "Jane Smith",
    email: "jane@example.com",
    phone: "0987654321",
    address: "456 Another St, City, Country",
  },
];

const Delivered = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedTrackOrder, setSelectedTrackOrder] = useState(null);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];

    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);

    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filteredDelivery = deliveredOrders.filter((user) => {
    const email = user.email.toLowerCase();
    const phone = user.phone;
    const orderId = user.orderId;
    return (
      email.includes(searchTerm.toLowerCase()) ||
      phone.includes(searchTerm) ||
      orderId.includes(searchTerm)
    );
  });

  const totalPages = Math.ceil(filteredDelivery.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstProduct = indexOfLastUser - usersPerPage;
  const currentProducts = filteredDelivery.slice(
    indexOfFirstProduct,
    indexOfLastUser
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleUserClick = (order) => {
    setSelectedTrackOrder(order);
  };

  const handleBack = () => {
    setSelectedTrackOrder(null);
  };
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      {selectedTrackOrder ? (
        <>
        <DeliveryOrderDeatils back={handleBack}/>
        </>
      ) : (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              Delivery Details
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
                  <th className="p-3">Track ID</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((order, index) => (
                  <tr
                    key={order.id}
                    className="border-b text-sm hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.orderId}
                    </td>
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.email}
                    </td>
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.phone}
                    </td>
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.address}
                    </td>
                    <td className="p-3" onClick={() => handleUserClick(order)}>
                      {order.trackingId || "N/A"}
                    </td>{" "}
                    {/* NEW */}
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                          shipping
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
              filteredDelivery.length
            )}
          />
        </>
      )}
    </div>
  );
};

export default Delivered;
