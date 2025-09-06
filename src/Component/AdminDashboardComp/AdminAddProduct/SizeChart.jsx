import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaStar, FaEye, FaEdit } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { HiOutlineTrash } from "react-icons/hi2";

const reviews = [
  {
    id: 1,
    userName: "John Doe",
    productName: "Berne Men's Heritage Hoodie",
    productImage:
      "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/1HygXEMAIzeApDoe5bFqGaWf4UeSFmxzNhtRIj44.webp",
    email: "john@example.com",
    reviewText: "Great quality, very warm and comfortable!",
    rating: 4,
    sizeChart: "M, L, XL",
    category: "Men's Clothing",
    details: "Hoodie made with 100% cotton, warm interior lining",
  },
  {
    id: 2,
    userName: "Jane Smith",
    productName: "iPhone 13 Pro",
    productImage:
      "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/1HygXEMAIzeApDoe5bFqGaWf4UeSFmxzNhtRIj44.webp",
    email: "jane@example.com",
    reviewText: "Love the camera and battery life.",
    rating: 5,
    sizeChart: "128GB, 256GB",
    category: "Electronics",
    details: "Latest model with A15 chip and 3 cameras",
  },
];

const SizeChart = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);

  const filtered = reviews.filter((review) =>
    review.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };
  const handleDelete = (id) => {
    console.log("Delete user with id:", id);
  };

  const handleEdit = (id) => {
    console.log("Edit user with id:", id);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Size Chart </h2>
        <input
          type="text"
          placeholder="Search by product name"
          className="border border-gray-300 rounded-md px-4 py-1 w-72 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <NavLink
          to="/admin/products/add-new-size-chart"
          className="bg-[#D10024] hover:bg-red-600 text-white text-sm px-4 py-2 rounded"
        >
          Add New Size Chart
        </NavLink>
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border">
          <thead className="bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3 w-12"></th>
              <th className="p-3">Size Chart</th>
              <th className="p-3">Category</th>
              <th className="p-3">Details</th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {current.map((review) => (
              <React.Fragment key={review.id}>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(review.id)}
                      className={`text-white p-1 rounded-full 
                        ${
                          expandedId === review.id
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-green-500 hover:bg-green-600"
                        }`}
                    >
                      {expandedId === review.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>
                  <td className="p-3">{review.sizeChart}</td>
                  <td className="p-3">{review.category}</td>
                  <td className="p-3">{review.details}</td>
                  <td className="p-3">
                    <div className="flex items-center space-x-4">
                      <div className="">
                        <button
                          tabIndex={-1}
                          className="peer p-2 rounded-full hover:rounded-fullbg-[#f1fafd] hover:bg-[#4a89c8] text-[#4a89c8] hover:text-white transition-colors"
                          aria-label="Block User"
                          onClick={() => handleEdit(user.id)}
                        >
                          <FaEdit size={18} />
                        </button>
                      </div>

                      <div className="">
                        <button
                          tabIndex={-1}
                          className="peer p-2 rounded-full hover:rounded-full bg-[#fff4f8] hover:bg-[#D10024] text-[#D10024] hover:text-white transition-colors"
                          aria-label="Delete User"
                          onClick={() => handleDelete(user.id)}
                        >
                          <HiOutlineTrash size={18} />
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>

                {expandedId === review.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={2} className="p-4">
                      <div className="space-y-4 text-sm text-gray-700">
                        {/* User Name */}
                        <div className="flex gap-4 items-start">
                          <span className="font-semibold">User Name:</span>
                          <span>{review.userName}</span>
                        </div>

                        {/* Product */}
                        <div className="flex gap-4 items-start">
                          <span className="font-semibold">Product:</span>
                          <div className="flex gap-2">
                            <img
                              src={review.productImage}
                              alt={review.productName}
                              className="w-12 h-12 object-cover rounded border"
                            />
                            <span>{review.productName}</span>
                          </div>
                        </div>

                        {/* Review */}
                        <div className="flex gap-4 items-start">
                          <span className="font-semibold">Review:</span>
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <FaStar
                                  key={i}
                                  size={14}
                                  className={
                                    i < review.rating
                                      ? "text-yellow-400"
                                      : "text-gray-300"
                                  }
                                />
                              ))}
                            </div>
                            <p>{review.reviewText}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="3" className="py-6 text-center text-gray-500">
                  No reviews found.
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
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={(value) => {
          setItemsPerPage(value);
          setCurrentPage(1);
        }}
        itemsPerPageOptions={[5, 10, 20]}
      />
    </div>
  );
};

export default SizeChart;
