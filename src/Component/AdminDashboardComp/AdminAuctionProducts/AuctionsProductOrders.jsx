import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaEye, FaTrash } from "react-icons/fa";
import OrderDetails from "./OrderDetails";

const initialProducts = [
  {
    id: 1,
    orderCode: "300X300ADR1311",
    customer: "John Doe",
    email: "johndoe@gmail.com",
    phone: "9867542318",
    address:
      " 3947 West Side Avenue  Hackensack, NJ 07601, College, 1254, United States",
    amount: "$1200.99",
    deliveryStatus: "Delivered",
    paymentMethod: "Cash On Delivery",
    paymentStatus: "paid",
    refund: "2 Refund",
    tax: "30",
    shipping: "40",
  },
  {
    id: 2,
    orderCode: "400X400ADR1331",
    customer: "James Smith",
    email: "jomessmith@gmail.com",
    phone: "9867542318",
    address:
      " 3947 West Side Avenue  Hackensack, NJ 07601, College, 1254, United States",
    amount: "$999.99",
    deliveryStatus: "Pending",
    paymentMethod: "Wallet",
    paymentStatus: "unpaid",
    refund: "No Refund",
     tax: "30",
    shipping: "40",
  },
];

const AuctionsProductOrder = () => {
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

  const filtered = initialProducts.filter(
    (boy) =>
      boy.amount.toLowerCase().includes(searchTerm.toLowerCase()) ||
      boy.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      boy.deliveryStatus.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const handleViewOrderDetails = (order) => {
    setSelectedOrder(order);
  };

  const handleBack = () => {
    setSelectedOrder(null);
  };
  return (
    <>
      {selectedOrder ? (
        <>
          <OrderDetails order={selectedOrder} back={handleBack} />
        </>
      ) : (
        <div className="p-4 bg-white shadow-lg rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-medium text-gray-600">
              {" "}
              Auctions Product Orders
            </h2>
            <input
              type="text"
              placeholder="Search by customer,payment status , amount"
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
                  <th className="p-3">Order Code: </th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Delivery Status </th>
                  <th className="p-3">Payment method </th>
                  <th className="p-3">Payment Status </th>
                  <th className="p-3">Refund</th>
                  <th className="p-3">Options</th>
                </tr>
              </thead>
              <tbody>
                {current.map((boy) => (
                  <tr className="border-b text-sm hover:bg-gray-50">
                    <td className="p-3">{boy.orderCode}</td>
                    <td className="p-3">{boy.customer}</td>
                    <td className="p-3">{boy.amount}</td>
                    <td className="p-3">{boy.deliveryStatus}</td>
                    <td className="p-3">{boy.paymentMethod}</td>
                    <td className="p-3">
                      {boy.paymentStatus === "unpaid" ? (
                        <button className="text-white hover:text-pink-700 bg-pink-500 px-2 py-1 rounded-lg">
                          Unpaid
                        </button>
                      ) : (
                        <button className="text-white hover:text-green-700 bg-green-500 px-2 py-1 rounded-lg">
                          Paid
                        </button>
                      )}
                    </td>
                    <td className="p-3">{boy.refund}</td>

                    <td className="p-3">
                      <td className="p-3 flex gap-4 ">
                        <button
                          onClick={() => handleViewOrderDetails(boy)}
                          className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                        >
                          <FaEye size={14} />
                        </button>
                        <button className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full">
                          <FaTrash size={14} />
                        </button>
                      </td>
                    </td>
                  </tr>
                ))}
                {current.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="py-6 px-6 text-center text-gray-500"
                    >
                      No affiliate users found.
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
      )}
    </>
  );
};

export default AuctionsProductOrder;
