import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../../PaginationComp/Pagination";
import EditModal from "./EditAttributeModal";
import { useNavigate } from "react-router-dom";
import {
  fetchAttributes,
  createAttribute,
  clearState,
  deleteAttribute,
  updateAttribute,
} from "../../../Redux/slices/attributeSlice";
import { FaEdit } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { HiOutlineTrash } from "react-icons/hi2";

const Attribute = () => {
  const dispatch = useDispatch();
  const { attributes, loading, error } = useSelector(
    (state) => state.attributes
  );
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [name, setName] = useState("");
  const [showAttrModal, setShowAttrModal] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState(null);

  useEffect(() => {
    dispatch(fetchAttributes());
    return () => dispatch(clearState());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(createAttribute(name)).then(() => setName(""));
    }
  };
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this attribute?")) {
      dispatch(deleteAttribute(id));
    }
  };
  const handleEdit = (attr) => {
    setSelectedAttribute(attr);
    setShowAttrModal(true);
  };
  const handleSave = (data) => {
    dispatch(updateAttribute({ id: selectedAttribute.id, data }))
      .unwrap()
      .then(() => {
        setShowAttrModal(false);
      })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  };
  const handleBlock = (id) => {
    navigate(`/admin/products/attribute/${id}`);
  };

  const filteredAttributes = attributes.filter((attr) => {
    const attrName = attr.name?.toLowerCase() || "";
    const values = (attr.values || [])
      .map((v) => v.value?.toLowerCase())
      .join(", ");
    return (
      attrName.includes(searchTerm.toLowerCase()) ||
      values.includes(searchTerm.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredAttributes.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentAttributes = filteredAttributes.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  return (
    <div className="p-6 w-[100%] bg-white shadow-lg rounded-xl ">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Attributes List</h2>
        <input
          type="text"
          placeholder="Search by name or value"
          className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="flex gap-4 justify-between items-start">
        <div className="w-[70%]">
          <>
            <div className="overflow-x-auto rounded-md">
              <table className="min-w-full text-sm text-left text-gray-700 border ">
                <thead className="text-md bg-gray-100 text-gray-600 border-b">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Values</th>
                    <th className="p-3">Options</th>
                  </tr>
                </thead>
                <tbody>
                  {currentAttributes.map((attr) => (
                    <tr
                      key={attr.id}
                      className="border-b text-sm hover:bg-gray-50"
                    >
                      <td className="p-3 font-medium">{attr.name}</td>
                      <td className="p-3">
                        {attr.values && attr.values.length > 0
                          ? attr.values.map((v) => v.value).join(", ")
                          : "-"}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <button
                              className="peer p-2 rounded-full hover:bg-[#ac7bf1] text-[#ac7bf1] hover:text-white transition-colors"
                              onClick={() => handleBlock(attr.id)}
                            >
                              <IoSettingsOutline size={18} />
                            </button>
                            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1">
                              Attribute Setting
                            </span>
                          </div>

                          <div className="relative">
                            <button
                              className="peer p-2 rounded-full hover:bg-[#4a89c8] text-[#4a89c8] hover:text-white transition-colors"
                              onClick={() => handleEdit(attr)}
                            >
                              <FaEdit size={18} />
                            </button>
                            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1">
                              Edit Attribute
                            </span>
                          </div>

                          <div className="relative">
                            <button
                              className="peer p-2 rounded-full hover:bg-[#D10024] text-[#D10024] hover:text-white transition-colors"
                              onClick={() => handleDelete(attr.id)}
                            >
                              <HiOutlineTrash size={18} />
                            </button>
                            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1">
                              Delete Attribute
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {currentAttributes.length === 0 && (
                    <tr>
                      <td
                        colSpan="5"
                        className="py-6 px-6 text-center text-gray-500"
                      >
                        No matching attributes found.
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
                filteredAttributes.length
              )}
            />
          </>
        </div>

        <div className="w-[30%] shadow-md rounded-md border mx-auto">
          <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
            <h5 className="text-lg font-semibold">Add New Attribute</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 px-4 py-3">
              <label
                htmlFor="name"
                className="block text-gray-600 font-medium mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value.trimStart())}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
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
      <EditModal
        show={showAttrModal}
        title="Edit Attribute"
        fields={[
          {
            name: "name",
            label: "Name",
            placeholder: "Enter name",
            required: true,
          },
        ]}
        initialValues={selectedAttribute || { name: "" }}
        onSave={handleSave}
        onClose={() => setShowAttrModal(false)}
        loading={loading}
      />
    </div>
  );
};

export default Attribute;
