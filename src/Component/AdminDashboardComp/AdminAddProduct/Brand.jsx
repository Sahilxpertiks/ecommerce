import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaStar, FaEye } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchBrands } from "../../../Redux/slices/brandSlice";
import { useSelector } from "react-redux";

const Brand = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const dispatch = useDispatch();
  const { brands = [], loading, error } = useSelector((state) => state.brands);
  useEffect(() => {
    dispatch(fetchBrands());
  }, [dispatch]);

  const filtered = brands.filter((br) =>
    br.name.toLowerCase().includes(searchTerm.toLowerCase())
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
  if (loading) return <div>Loading categories...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600"> Brand</h2>
        <input
          type="text"
          placeholder="Search by product name"
          className="border border-gray-300 rounded-md px-4 py-1 w-72 focus:outline-none focus:border-[#D10024]"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <NavLink
          to="/admin/products/add-new-brand"
          className="bg-[#D10024] hover:bg-red-600 text-white text-sm px-4 py-2 rounded"
        >
          Add New Brand
        </NavLink>
      </div>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full text-sm text-left text-gray-700 border">
          <thead className="bg-gray-100 text-gray-600 border-b">
            <tr>
              <th className="p-3 w-12"></th>
              <th className="p-3">Brand Name</th>
            </tr>
          </thead>
          <tbody>
            {current.map((br) => (
              <React.Fragment key={br.id}>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(br.id)}
                      className={`text-white p-1 rounded-full 
                        ${
                          expandedId === br.id
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-green-500 hover:bg-green-600"
                        }`}
                    >
                      {expandedId === br.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>
                  <td className="p-3">{br.name}</td>
                </tr>

                {expandedId === br.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={2} className="p-4">
                      <div className="space-y-4 text-sm text-gray-700">
                        {/* User Name */}
                        {/* <div className="flex gap-4 items-start">
                          <span className="font-semibold">User Name:</span>
                          <span>{review.userName}</span>
                        </div> */}

                        {/* Product */}
                        <div className="flex gap-4 items-start">
                          <span className="font-semibold">Brand:</span>
                          <div className="flex gap-4">
                            <img
                              src={br.logo}
                              alt={br.name}
                              className="w-12 h-12 object-cover rounded border"
                            />
                            <span>{br.metaTitle}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-semibold">Category:</span>
                          <p>{br.category?.name || "No category"}</p>
                        </div>
                        <div className="flex gap-2 ">
                          <span className="font-semibold">Description:</span>
                          <p>{br.metaDescription}</p>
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

export default Brand;
