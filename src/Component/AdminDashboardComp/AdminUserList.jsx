import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaEdit, FaTrash } from "react-icons/fa";
import Pagination from "../PaginationComp/Pagination";
import { fetchUsers, deleteAllUsers } from "../../Redux/slices/userSlice";

const AdminUserList = () => {
  const dispatch = useDispatch();
  const { allUsers, loading, error } = useSelector((state) => state.users);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete ALL users?")) {
      dispatch(deleteAllUsers());
    }
  };

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filteredUsers = allUsers.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  if (loading)
    return <p className="text-center py-10 text-gray-500">Loading users...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">User List</h2>
        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Search by name, email or role"
            className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:border-[#D10024]"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button
            className={`px-4 py-2 rounded transition ${
              filteredUsers.length === 0
                ? "bg-red-300 text-white cursor-not-allowed"
                : "bg-red-500 text-white hover:bg-red-700"
            }`}
            onClick={handleDeleteAll}
            disabled={filteredUsers.length === 0}
          >
            Delete All
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border">
          <thead className="text-md bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Email</th>
              <th className="p-3 font-medium">Role</th>
              <th className="p-3 font-medium">Created At</th>
              <th className="p-3 font-medium text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b text-sm hover:bg-gray-50 cursor-pointer"
              >
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3">
                  {new Date(user.createdAt)
                    .toLocaleDateString("en-GB")
                    .replace(/\//g, "-")}
                </td>
                <td className="p-3 flex justify-center gap-2">
                  <button className="text-blue-500 hover:text-blue-700 p-2 rounded-full bg-blue-100">
                    <FaEdit size={15} />
                  </button>
                  <button className="text-red-500 hover:text-red-700 p-2 rounded-full bg-red-100">
                    <FaTrash size={15} />
                  </button>
                </td>
              </tr>
            ))}
            {currentUsers.length === 0 && (
              <tr>
                <td colSpan="5" className="py-6 px-6 text-center text-gray-500">
                  No users found.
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
        itemsPerPageOptions={generateItemsPerPageOptions(filteredUsers.length)}
      />
    </div>
  );
};

export default AdminUserList;
