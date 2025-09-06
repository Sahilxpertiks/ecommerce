import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaEdit } from "react-icons/fa";

import { HiOutlineTrash } from "react-icons/hi2";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import { useDispatch } from "react-redux";
import EditColorModal from "./EditColorModal";

import {
  createColor,
  getColors,
  deleteColor,
  updateColor,
} from "../../../Redux/slices/colorSlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const Color = () => {
  const dispatch = useDispatch();
  const { colors, loading, error } = useSelector((state) => state.colors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingColor, setEditingColor] = useState(null);
  const [formValues, setFormValues] = useState({});
  useEffect(() => {
    dispatch(getColors());
  }, [dispatch]);

  const handleInputChange = (updatedValues) => {
    setFormValues((prev) => ({
      ...prev,
      ...updatedValues,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createColor(formValues))
      .unwrap()
      .then(() => {
        alert("Color created successfully!");
        setFormValues({});
      })
      .catch((err) => {
        alert("Failed to create color: " + err.message);
      });
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [colorsPerPage, setcolorsPerPage] = useState(5);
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
    if (window.confirm("Are you sure you want to delete this color?")) {
      dispatch(deleteColor(id))
        .unwrap()
        .then(() => {
          alert("Color deleted successfully!");
        })
        .catch((err) => {
          alert("Failed to delete color: " + err);
        });
    }
  };
  const handleEdit = (color) => {
    setEditingColor(color);
    setIsModalOpen(true);
  };
  const handleSaveEdit = (updatedColor) => {
    dispatch(updateColor(updatedColor))
      .unwrap()
      .then(() => {
        alert("Color updated successfully!");
        setIsModalOpen(false);
        setEditingColor(null);
      })
      .catch((err) => {
        alert("Failed to update color: " + err.message);
      });
  };
  const filteredColors = Array.isArray(colors)
    ? colors.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const totalPages = Math.ceil(filteredColors.length / colorsPerPage);
  const indexOfLastUser = currentPage * colorsPerPage;
  const indexOfFirstUser = indexOfLastUser - colorsPerPage;
  const currentColors = filteredColors.slice(indexOfFirstUser, indexOfLastUser);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
  };
  const fields = [
    {
      label: "Color Name",
      name: "name",
      placeholder: "Enter color name",
      required: true,
      value: formValues.name,
      pattern: /^[A-Za-z\s]*$/,
    },
    {
      label: "Color Code",
      name: "colorCode",
      placeholder: "Enter color code (#Hex)",
      required: true,
      value: formValues.colorCode,
      pattern: /^#[0-9A-Fa-f]{6}$/,
    },
  ];

  return (
    <div className="p-6 w-[100%] bg-white shadow-lg rounded-xl ">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">All Colors</h2>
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
                {currentColors.map((user) => (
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
                            onClick={() => handleEdit(user)}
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
                {currentColors.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="py-6 px-6 text-center text-gray-500"
                    >
                      No matching colors found.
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
            itemsPerPage={colorsPerPage}
            onItemsPerPageChange={(value) => {
              setcolorsPerPage(value);
              setCurrentPage(1);
            }}
            itemsPerPageOptions={generateItemsPerPageOptions(
              filteredColors.length
            )}
          />
        </div>

        <div className="w-[40%] shadow-md rounded-md mx-auto">
          <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
            <h5 className="text-lg font-semibold">Add New Color</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 px-4 py-3">
              <Inputfilled
                data={fields}
                onChange={handleInputChange}
                width="w-[100%]"
              />
            </div>

            <div className="text-right px-4 pb-4">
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
      <EditColorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        color={editingColor}
        onSave={handleSaveEdit}
      />
    </div>
  );
};

export default Color;
