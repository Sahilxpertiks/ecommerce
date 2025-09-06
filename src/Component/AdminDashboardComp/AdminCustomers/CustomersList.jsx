import React, { useState } from "react";
import AdminUserDetails from "../AdminUserDetaiks";
import Pagination from "../../PaginationComp/Pagination";
import { FaBan, FaTrash } from "react-icons/fa";

const CustomersList = () => {
  const usersData = [
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "1234567890",
      gender: "male",
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      phone: "9876543210",
      gender: "female",
    },
    {
      id: 3,
      firstName: "Alice",
      lastName: "Johnson",
      email: "alice@example.com",
      phone: "5556667777",
      gender: "male",
    },
    {
      id: 4,
      firstName: "Bob",
      lastName: "Brown",
      email: "bob@example.com",
      phone: "4445556666",
      gender: "female",
    },
    {
      id: 5,
      firstName: "Eva",
      lastName: "Green",
      email: "eva@example.com",
      phone: "7778889999",
      gender: "male",
    },
    {
      id: 6,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "1234567890",
      gender: "female",
    },
  ];
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedUser, setSelectedUser] = useState(null);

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

  const handleDelete = (id) => {
    console.log("Delete user with id:", id);
  };

  const handleBlock = (id) => {
    console.log("Block user with id:", id);
  };

  const filteredUsers = usersData.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const email = user.email.toLowerCase();
    const phone = user.phone;
    return (
      fullName.includes(searchTerm.toLowerCase()) ||
      email.includes(searchTerm.toLowerCase()) ||
      phone.includes(searchTerm)
    );
  });

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
  };

  const handleBack = () => {
    setSelectedUser(null);
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-xl">
      {!selectedUser ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-medium text-gray-600">
              Customers List
            </h2>
            <input
              type="text"
              placeholder="Search by name email number"
              className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:border-[#D10024]"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <div className="overflow-x-auto rounded-md">
            <table className="min-w-full text-sm text-left text-gray-700 border ">
              <thead className="text-md bg-gray-100 text-gray-600 border-b">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Phone Number</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b text-sm hover:bg-gray-50"
                  >
                    <td
                      className="p-3 font-medium cursor-pointer "
                      onClick={() => handleUserClick(user)}
                    >
                      {user.firstName} {user.lastName}
                    </td>
                    <td
                      className="p-3 cursor-pointer "
                      onClick={() => handleUserClick(user)}
                    >
                      {user.email}
                    </td>
                    <td
                      className="p-3 cursor-pointer "
                      onClick={() => handleUserClick(user)}
                    >
                      {user.phone}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded hover:rounded-full hover:bg-red-500 text-gray-700 hover:text-white transition-colors"
                            aria-label="Delete User"
                            onClick={() => handleDelete(user.id)}
                          >
                            <FaTrash size={18} />
                          </button>
                          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                            Delete User
                          </span>
                        </div>

                        <div className="relative">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded hover:rounded-full hover:bg-red-500 text-gray-700 hover:text-white transition-colors"
                            aria-label="Block User"
                            onClick={() => handleBlock(user.id)}
                          >
                            <FaBan size={18} />
                          </button>
                          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                            Block User
                          </span>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="py-6 px-6 text-center text-gray-500"
                    >
                      No matching users found.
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
              filteredUsers.length
            )}
          />
        </>
      ) : (
        <AdminUserDetails user={selectedUser} back={handleBack} />
      )}
    </div>
  );
};

export default CustomersList;
