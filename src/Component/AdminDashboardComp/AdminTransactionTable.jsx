import React, { useState } from "react";
import Pagination from "../PaginationComp/Pagination";
import { FaEye } from "react-icons/fa";
import { RiRefund2Fill } from "react-icons/ri";
import TransactionDetails from "./TransactionDetails";

const transactionsData = [
  {
    id: "TXN1001",
    email: "jane.doe@example.com",
    orderId: "ORD12345",
    paymentMethod: "Credit Card",
    status: "Success",
    amount: 99.99,
    date: "2025-05-20",
  },
  {
    id: "TXN1002",
    email: "john.smith@example.com",
    orderId: "ORD12346",
    paymentMethod: "PayPal",
    status: "Failed",
    amount: 45.5,
    date: "2025-05-21",
  },
  {
    id: "TXN1003",
    email: "alice.wonderland@example.com",
    orderId: "ORD12347",
    paymentMethod: "Stripe",
    status: "Pending",
    amount: 75.0,
    date: "2025-05-22",
  },
  {
    id: "TXN1004",
    email: "bob.builder@example.com",
    orderId: "ORD12348",
    paymentMethod: "Credit Card",
    status: "Success",
    amount: 150.25,
    date: "2025-05-23",
  },
  {
    id: "TXN1005",
    email: "clark.kent@example.com",
    orderId: "ORD12349",
    paymentMethod: "Bank Transfer",
    status: "Failed",
    amount: 120.0,
    date: "2025-05-24",
  },
  {
    id: "TXN1006",
    email: "bruce.wayne@example.com",
    orderId: "ORD12350",
    paymentMethod: "PayPal",
    status: "Success",
    amount: 200.0,
    date: "2025-05-25",
  },
  {
    id: "TXN1007",
    email: "diana.prince@example.com",
    orderId: "ORD12351",
    paymentMethod: "Stripe",
    status: "Pending",
    amount: 180.75,
    date: "2025-05-26",
  },
];

const AdminTransactionTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) {
      options.push(nextOption);
    }
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filteredTransaction = transactionsData.filter((txn) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      txn.id.toLowerCase().includes(lowerSearch) ||
      txn.email.toLowerCase().includes(lowerSearch) ||
      txn.orderId.toLowerCase().includes(lowerSearch) ||
      txn.paymentMethod.toLowerCase().includes(lowerSearch) ||
      txn.status.toLowerCase().includes(lowerSearch)
    );
  });

  const totalPages = Math.ceil(filteredTransaction.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentTransactions = filteredTransaction.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };
  const handleView = (txnId) => {
    const txn = transactionsData.find((t) => t.id === txnId);
    setSelectedTransaction(txn);
  };
  const handleBack = () => {
    setSelectedTransaction(null);
  };
  return (
    <div className="p-6 bg-white shadow-lg rounded-xl">
      {selectedTransaction ? (
        <>
          <TransactionDetails back={handleBack}/>
        </>
      ) : (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Transactions Details
            </h2>
            <input
              type="text"
              placeholder="Search by email status orderID"
              className="border border-gray-300 rounded-md px-4 py-2 w-74 focus:outline-none focus:border-[#D10024]"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <div className="overflow-x-auto rounded-md">
            <table className="min-w-full text-sm text-left text-gray-700 border">
              <thead className="text-md bg-gray-100 text-gray-600 border-b">
                <tr>
                  <th className="p-3">Txn ID</th>
                  <th className="p-3">Customer Email</th>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Payment Method</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentTransactions.map((txn) => (
                  <tr
                    key={txn.id}
                    className="border-b hover:bg-gray-50 text-sm"
                  >
                    <td className="p-3">{txn.id}</td>
                    <td className="p-3">{txn.email}</td>
                    <td className="p-3">{txn.orderId}</td>
                    <td className="p-3">{txn.paymentMethod}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-white text-xs font-medium
            ${
              txn.status === "Success"
                ? "bg-green-500"
                : txn.status === "Failed"
                ? "bg-red-500"
                : "bg-yellow-500"
            }`}
                      >
                        {txn.status}
                      </span>
                    </td>
                    <td className="p-3">${txn.amount.toFixed(2)}</td>
                    <td className="p-3">{txn.date}</td>
                    <td className="p-3">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded hover:rounded-full hover:bg-red-500 text-[#D10024] hover:text-white transition-colors"
                            aria-label=" View transaction"
                            onClick={() => handleView(txn.id)}
                          >
                            <FaEye size={18} />
                          </button>
                          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                            View transaction
                          </span>
                        </div>

                        <div className="relative">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded hover:rounded-full hover:bg-red-500 text-gray-700 hover:text-white transition-colors"
                            aria-label="Refund"
                            onClick={() => handleRefund(txn.id)}
                          >
                            <RiRefund2Fill size={18} />
                          </button>
                          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                            Refund
                          </span>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="py-6 px-6 text-center text-gray-500"
                    >
                      No transactions found.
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
              filteredTransaction.length
            )}
          />
        </>
      )}
    </div>
  );
};

export default AdminTransactionTable;
