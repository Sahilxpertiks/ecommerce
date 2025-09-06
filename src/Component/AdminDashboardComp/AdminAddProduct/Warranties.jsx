import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaEdit } from "react-icons/fa";
import { HiOutlineTrash } from "react-icons/hi2";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import ImageUpload from "../../InputFilledComp/ImageUpload";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { BASE_URL } from "../../../apiConfig";
import EditWarrantyModal from "./EditWarrantyModal";
import {
  createWarranty,
  getAllWarranties,
  deleteWarranty,
  updateWarranty,
} from "../../../Redux/slices/warrantySlice";
import { useSelector } from "react-redux";

const Warranties = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedUser, setSelectedUser] = useState(null);
  const [name, setName] = useState("");
  const [uploadsOne, setUploadsOne] = useState([
    { label: "Logo (40x40)", name: "warrantyLogo", file: null, required: true },
  ]);
  const [fields, setFields] = useState([
    {
      label: "Warranty Text",
      name: "warrantyText",
      value: "",
      pattern: /.*/,
      required: true,
    },
  ]);
  const [selectedWarranty, setSelectedWarranty] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllWarranties());
  }, [dispatch]);
  const { warranties, loading, error } = useSelector((state) => state.warranty);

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
    if (window.confirm("Are you sure you want to delete this warranty?")) {
      dispatch(deleteWarranty(id))
        .unwrap()
        .then((res) => {
          alert("Warranty deleted successfully");
        })
        .catch((err) => {
          console.error("Delete failed:", err);
          alert(err.message || "Error deleting warranty");
        });
    }
  };

  const handleEditClick = (warranty) => {
    setSelectedWarranty(warranty);
    setShowModal(true);
  };

  const handleSave = (id, formData) => {
    dispatch(updateWarranty({ id, formData }))
      .unwrap()
      .then((res) => {
        alert("Warranty updated successfully");
        setShowModal(false);
      })
      .catch((err) => {
        console.error("Update failed:", err);
        alert(err.message || "Error updating warranty");
      });
  };

  const filteredWarranties = warranties.filter((w) =>
    w.warrantyText.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalPages = Math.ceil(filteredWarranties.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentItems = filteredWarranties.slice(indexOfFirst, indexOfLast);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleInputChange = (updatedField) => {
    setFields((prevFields) =>
      prevFields.map((field) =>
        updatedField[field.name] !== undefined
          ? { ...field, value: updatedField[field.name] }
          : field
      )
    );
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const warrantyText = fields.find((f) => f.name === "warrantyText")?.value;
    const file = uploadsOne[0]?.file;

    dispatch(createWarranty({ warrantyText, file }))
      .unwrap()
      .then((res) => {
        console.log("Warranty created:", res);
        alert("Warranty created successfully");

        setFields(fields.map((f) => ({ ...f, value: "" })));

        setUploadsOne((prev) =>
          prev.map((u) => ({ ...u, file: null, previewUrl: null }))
        );

        e.target.reset();
      })
      .catch((err) => {
        console.error("Failed to create warranty:", err);
        alert(err.message || "Error creating warranty");
      });
  };

  const handleImageSelect = (fieldName, file) => {
    const previewUrl = file ? URL.createObjectURL(file) : null;

    setUploadsOne((prev) =>
      prev.map((u) => (u.name === fieldName ? { ...u, file, previewUrl } : u))
    );
  };
  return (
    <div className="p-6 w-[100%] bg-white shadow-lg rounded-xl ">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">All Warranties</h2>
        {loading && <p>Loading...</p>}
        <input
          type="text"
          placeholder="Search by  name"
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
                  <th className="p-3">Warranty Text</th>
                  <th className="p-3">Logo</th>
                  <th className="p-3">Options</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((w) => (
                  <tr key={w.id} className="border-b text-sm hover:bg-gray-50">
                    <td className="p-3 font-medium  ">{w.warrantyText}</td>
                    <td className="p-3 font-medium">
                      {w.logo ? (
                        <img
                          src={`${BASE_URL}${w.logo}`}
                          alt="Warranty Logo"
                          className="h-12 w-12 object-contain rounded"
                        />
                      ) : (
                        "No Logo"
                      )}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center space-x-4">
                        <div className="">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded-full hover:rounded-full bg-[#f1fafd] hover:bg-[#4a89c8] text-[#4a89c8] hover:text-white transition-colors"
                            aria-label="Block User"
                            onClick={() => handleEditClick(w)}
                          >
                            <FaEdit size={18} />
                          </button>
                        </div>

                        <div className="">
                          <button
                            tabIndex={-1}
                            className="peer p-2 rounded-full hover:rounded-full bg-[#fff4f8] hover:bg-[#D10024] text-[#D10024] hover:text-white transition-colors"
                            aria-label="Delete User"
                            onClick={() => handleDelete(w.id)}
                          >
                            <HiOutlineTrash size={18} />
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentItems.length === 0 && (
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
              filteredWarranties.length
            )}
          />
        </div>

        <div className="w-[40%] shadow-md rounded-md  border  mx-auto">
          <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
            <h5 className="text-lg font-semibold">Add New Warranty</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 px-4 py-3">
              <Inputfilled
                data={fields}
                onChange={handleInputChange}
                width="w-[100%]"
                required={fields.required}
              />
              <ImageUpload
                data={uploadsOne}
                width="w-[100%]"
                onImageSelect={handleImageSelect}
                required={uploadsOne[0]?.required}
              />
              {uploadsOne[0]?.previewUrl && (
                <div className="mt-3">
                  <p className="text-sm text-gray-700 text-[16px] font-[500] mb-1">
                    Preview
                  </p>
                  <img
                    src={uploadsOne[0].previewUrl}
                    alt="Selected Logo Preview"
                    className="h-16 w-16 object-contain border rounded"
                  />
                </div>
              )}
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
      <EditWarrantyModal
        show={showModal}
        onClose={() => setShowModal(false)}
        warranty={selectedWarranty}
        onSave={handleSave}
      />
    </div>
  );
};

export default Warranties;
