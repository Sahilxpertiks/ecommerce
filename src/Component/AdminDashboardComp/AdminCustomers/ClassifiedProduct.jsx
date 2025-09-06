import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaTrash, FaEye } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    name: "Women's Two-Piece Dress with Embellished Jacket (Petite and Regular)",
    email: "john@example.com",
    phone: "+123456789",
    referredBy: "Paul K. Jensen (customer@example.com)",
    image:
      "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/wLaFVfItk6cR9H09zj11iZfSwGB0Q573nRHFz6AT.webp",
    uploadedBy: "Admin",
    customerStatus: "Verified",
    published: true,
  },
  {
    id: 2,
    name: "Women's Two-Piece Dress with Embellished Jacket (Petite and Regular)",
    email: "jane@example.com",
    phone: "+987654321",
    referredBy: "Paul K. John (customer@example.com)",
    image:
      "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/wLaFVfItk6cR9H09zj11iZfSwGB0Q573nRHFz6AT.webp",
    uploadedBy: "Customer",
    customerStatus: "Pending",
    published: false,
  },
];

const ClassifiedProduct = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const [products, setProducts] = useState(initialProducts);

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  const filtered = products.filter((prod) =>
    prod.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const togglePublished = (id) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, published: !prod.published } : prod
      )
    );
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">
          Classified Product
        </h2>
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
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {current.map((prod) => (
              <React.Fragment key={prod.id}>
                <tr className="border-b text-sm hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(prod.id)}
                      className={`text-white p-1 rounded-full ${
                        expandedId === prod.id
                          ? "bg-[#D10024] hover:bg-[#b8001f]"
                          : "bg-[#EC6C81] hover:bg-[#e04564]"
                      }`}
                    >
                      {expandedId === prod.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>

                  <td className="p-3">{prod.id}</td>
                  <td className="p-3">{prod.name}</td>
                  <td className="p-3 flex gap-4 ">
                    <button
                      onClick={() => toggleDetails(prod.id)}
                      className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                    >
                      <FaEye size={14} />
                    </button>
                    <button
                      className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full"
                    >
                      <FaTrash size={14} />
                    </button>
                  </td>
                </tr>

                {expandedId === prod.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={3} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Image:</span>
                          <img
                            src={prod.image}
                            alt="product"
                            className="h-24 w-24 object-contain border"
                          />
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">
                            Uploaded By:
                          </span>
                          {prod.uploadedBy}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">
                            Customer Status:
                          </span>
                          {prod.customerStatus}
                        </div>
                        <div className="flex gap-6 p-2">
                          <span className="font-semibold w-40">Published:</span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              name="Published"
                              checked={prod.published}
                              onChange={() => togglePublished(prod.id)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 px-6 text-center text-gray-500">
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
        itemsPerPageOptions={generateItemsPerPageOptions(filtered.length)}
      />
    </div>
  );
};

export default ClassifiedProduct;
