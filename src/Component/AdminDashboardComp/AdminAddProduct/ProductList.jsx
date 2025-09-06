import React, { useEffect, useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import SelectedProductDetails from "./SelectedProductDetails";
import { useDispatch, useSelector } from "react-redux";

import EditProductModal from "./EditProductModal";
import { FaEdit, FaTrash } from "react-icons/fa";
import {
  showLoader,
  hideLoader,
  showToast,
} from "../../../Redux/slices/uiSlice";

import {
  fetchProducts,
  deleteProductById,
} from "../../../Redux/slices/productSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const { allItems } = useSelector((state) => state.products);
 

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];

    if (total <= 5) return [5];

    const options = baseOptions.filter((opt) => opt <= total);

    const nextOption = baseOptions.find((opt) => opt >= total);

    if (nextOption && !options.includes(nextOption)) {
      options.push(nextOption);
    }

    const uniqueOptions = [...new Set(options)].sort((a, b) => a - b);

    return uniqueOptions;
  };

  // const filteredUsers = allItems?.filter((user) =>
  //   `${user.name} ${user.price}`
  //     .toLowerCase()
  //     .includes(searchTerm.toLowerCase())
  // );
  const [sortOption, setSortOption] = useState("");

  let filteredUsers =
    allItems?.filter((product) =>
      `${product.name} ${product.price ?? ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    ) || [];

  if (sortOption) {
    filteredUsers = [...filteredUsers].sort((a, b) => {
      switch (sortOption) {
        case "priceHighLow":
          return b.price - a.price;
        case "priceLowHigh":
          return a.price - b.price;
        default:
          return 0;
      }
    });
  }

  const totalPages =
    Math.ceil((filteredUsers?.length || 0) / usersPerPage) || 1;
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstProduct = indexOfLastUser - usersPerPage;
  const currentProducts = filteredUsers?.slice(
    indexOfFirstProduct,
    indexOfLastUser
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleUserClick = (order) => {
    setSelectedProductDetails(order);
  };

  const handleBack = () => {
    setSelectedProductDetails(null);
  };
  const openEditModal = (product) => {
    console.log("Editing product:", product);
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    dispatch(showLoader());
    dispatch(deleteProductById(id))
      .unwrap()
      .then(() => {
        dispatch(
          showToast({
            type: "success",
            message: "Product deleted successfully!",
          })
        );
      })
      .catch((err) => {
        dispatch(
          showToast({ type: "error", message: "Failed to delete: " + err })
        );
      })
      .finally(() => dispatch(hideLoader()));
  };

  const handleSave = (updatedProduct) => {
    console.log("Updated product:", updatedProduct);

    // setSelectedProduct(null);
    // setShowEditModal(false);
  };

  useEffect(() => {
    dispatch(showLoader());
    dispatch(fetchProducts())
      .unwrap()
      .catch(() => {
        console.error("Failed to fetch products.");
      })
      .finally(() => {
        dispatch(hideLoader());
      });
  }, [dispatch]);

  return (
    <div className="p-4 bg-white  shadow-lg rounded-xl">
      {selectedProductDetails ? (
        <>
          <SelectedProductDetails back={handleBack} />
        </>
      ) : (
        <>
          <div className="flex justify-between   items-center mb-4">
            <h2 className="text-xl font-medium text-gray-600">
              Product Details
            </h2>
            <div className="flex gap-4 justify-center  items-center">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="border border-gray-300 bg-[#fff] rounded-md px-4 py-2.5 focus:outline-none focus:border-[#D10024]"
              >
                <option value=""> Sort By </option>
                <option value="priceHighLow">Price: (High - Low)</option>
                <option value="priceLowHigh">Price: (Low - High)</option>
              </select>

              <input
                type="text"
                placeholder="Search by name"
                className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:border-[#D10024]"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="overflow-x-auto  rounded-md">
            <table className="min-w-full text-sm text-left text-gray-700 border">
              <thead className="text-md bg-gray-100 text-gray-600 border-b">
                <tr>
                  <th className="p-3 font-medium">Product Name</th>
                  {/* <th className="p-3 font-medium">Image</th> */}
                  <th className="p-3 font-medium">Description</th>
                  <th className="p-3 font-medium">Price</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium">Stock</th>
                  <th className="p-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts?.map((product, index) => {
                  const isOutOfStock =
                    product.totalItems ===
                    product.delivered + product.inProcess;
                  return (
                    <tr
                      key={product.id}
                      className="border-b text-sm hover:bg-gray-50 cursor-pointer"
                    >
                      <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        {product.name}
                      </td>
                      {/* <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        <img
                          src={product?.Category?.coverImage}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      </td> */}
                      <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        {product.description}
                      </td>
                      <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        ${product.price}
                      </td>
                      <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        {product.status}
                      </td>
                      {/* <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        {product.totalItems}
                      </td>
                      <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        {product.delivered}
                      </td>
                      <td
                        className="p-3"
                        onClick={() => handleUserClick(product)}
                      >
                        {product.inProcess}{" "}
                      </td> */}
                      <td className="p-3 font-semibold">
                        {isOutOfStock ? (
                          <span className="text-red-500">Out of Stock</span>
                        ) : (
                          <span className="text-green-600">In Stock</span>
                        )}
                      </td>
                      <td className="p-3 space-x-4">
                        <button
                          onClick={() => openEditModal(product)}
                          className="text-blue-500 hover:text-blue-700 bg-blue-200 p-2 rounded-full"
                        >
                          <FaEdit size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-500 hover:text-red-700 bg-red-200 p-2 rounded-full"
                        >
                          <FaTrash size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {currentProducts?.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="py-6 px-6 text-center text-gray-500"
                    >
                      No products found.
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
              filteredUsers?.length
            )}
          />

          {showEditModal && (
            <EditProductModal
              product={selectedProduct}
              onClose={() => setShowEditModal(false)}
              save={handleSave}
            />
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;
