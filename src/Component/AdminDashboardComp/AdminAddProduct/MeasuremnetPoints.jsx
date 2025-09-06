import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaEdit } from "react-icons/fa";
import { HiOutlineTrash } from "react-icons/hi2";
import Inputfilled from "../../InputFilledComp/Inputfilled";

const MeasurementPoints = () => {
  const usersData = [
    {
      id: 1,
      name: "John",
    },
    {
      id: 2,
      name: "Jane",
    },
    {
      id: 3,
      name: "Alice",
    },
   
  ];
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedUser, setSelectedUser] = useState(null);
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this with your API submission logic
    console.log("Submitted Name:", name);
  };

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
    const name = user.name.toLowerCase();
    return name.includes(searchTerm.toLowerCase());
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

  const fields = [
    {
      label: "Name",
      name: "Name",
      placeholder: "Enter Name",
      required: true,
    }
  ];

  const handleInputChange = (values) => {
    console.log("Current Form Values:", values);
  };
  return (
    <div className="p-6 w-[100%] bg-white shadow-lg rounded-xl ">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">All Measurement Points</h2>
        <input
          type="text"
          placeholder="Search by color name"
          className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      <div className="flex gap-4 justify-between items-start">
        <div className="w-[60%]">
          <div className="overflow-x-auto rounded-md">
            <table className="min-w-full text-sm text-left text-gray-700 border ">
              <thead className="text-md bg-gray-100 text-gray-600 border-b">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Options</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b text-sm hover:bg-gray-50"
                  >
                    <td className="p-3 font-medium  ">{user.name}</td>

                    <td className="p-3">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded-full hover:rounded-fullbg-[#f1fafd] hover:bg-[#4a89c8] text-[#4a89c8] hover:text-white transition-colors"
                            aria-label="Block User"
                            onClick={() => handleBlock(user.id)}
                          >
                            <FaEdit size={18} />
                          </button>
                          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                            Edit Attribute
                          </span>
                        </div>

                        <div className="relative">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded-full hover:rounded-full bg-[#fff4f8] hover:bg-[#D10024] text-[#D10024] hover:text-white transition-colors"
                            aria-label="Delete User"
                            onClick={() => handleDelete(user.id)}
                          >
                            <HiOutlineTrash size={18} />
                          </button>
                          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                            Delete Attribute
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
        </div>

        <div className="w-[40%] shadow-md rounded-md  border  mx-auto">
          <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
            <h5 className="text-lg font-semibold">Add New Measurement Point</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 px-4 py-3">
              <Inputfilled
                data={fields}
                onChange={handleInputChange}
                width="w-[100%]"
              />
            </div>

            <div className="text-right  px-4 pb-4">
              <button
                type="submit"
                className="bg-[#D10024] text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MeasurementPoints;
