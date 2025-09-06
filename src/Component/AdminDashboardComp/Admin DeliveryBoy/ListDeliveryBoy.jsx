import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaEdit, FaTrash } from "react-icons/fa";

const deliveryBoys = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+123456789",
    earning: "$1200",
    collection: "$300",
    address: "123 Street, New York",
    assignedOrders: 12,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+987654321",
    earning: "$900",
    collection: "$150",
    address: "456 Avenue, Los Angeles",
    assignedOrders: 8,
  },
];

const ListDeliveryBoy = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filtered = deliveryBoys.filter((boy) =>
    boy.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Delivery Boys</h2>
        <input
          type="text"
          placeholder="Search by name"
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
              <th className="p-3">Name</th>
              <th className="p-3">Earning</th>
              <th className="p-3">Collection</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {current.map((boy) => (
              <React.Fragment key={boy.id}>
                <tr className="border-b text-sm hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(boy.id)}
                      className={`text-white p-1 rounded-full ${
                        expandedId === boy.id
                          ? "bg-[#D10024] hover:bg-[#b8001f]"
                          : "bg-[#EC6C81] hover:bg-[#e04564]"
                      }`}
                    >
                      {expandedId === boy.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>
                  <td className="p-3">{boy.name}</td>
                  <td className="p-3">{boy.earning}</td>
                  <td className="p-3">{boy.collection}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => console.log("Edit", boy.id)}
                      className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button
                      onClick={() => console.log("Delete", boy.id)}
                      className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full"
                    >
                      <FaTrash size={14} />
                    </button>
                  </td>
                </tr>

                {expandedId === boy.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={6} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                         <div className="flex gap-20 justify-start items-start p-2 border-b">
                          <span className="font-semibold">Phone: </span>
                          {boy.phone}
                        </div>
                        <div className="flex gap-20 justify-start items-start  p-2 border-b">
                          <span className="font-semibold">Email: </span>
                          {boy.email}
                        </div>
                        <div className="flex gap-16 justify-start items-start  p-2 border-b">
                          <span className="font-semibold">Address: </span>
                          {boy.address}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="7" className="py-6 px-6 text-center text-gray-500">
                  No delivery boys found.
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

export default ListDeliveryBoy;
