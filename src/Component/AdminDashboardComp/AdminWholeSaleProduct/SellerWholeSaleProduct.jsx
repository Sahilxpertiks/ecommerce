import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaEye, FaTrash } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    image: "https://placehold.co/300x300",
    name: "Mens Zip Up Hoodie Winter",
    info: "Num of Sale: 0, Base Price: $25.000, Rating: 0",
    totalStock: "low",
    AddedBy: "Robert A. Stewart",
    todayDeals: false,
    featured: false,
    published: true,
  },
  {
    id: 2,
    image: "https://placehold.co/300x300",
    name: "Womens Zip Up Hoodie Winter",
    info: "Num of Sale: 0, Base Price: $25.000, Rating: 0",
    totalStock: "500",
    AddedBy: "James A. Stewart",
    todayDeals: true,
    featured: false,
    published: true,
  },
  {
    id: 3,
    image: "https://placehold.co/300x300",
    name: "Womens Zip Up",
    info: "Num of Sale: 0, Base Price: $25.000, Rating: 0",
    totalStock: "50",
    AddedBy: "Barbara D. Huston",
    todayDeals: true,
    featured: false,
    published: true,
  },
  {
    id: 4,
    image: "https://placehold.co/300x300",
    name: "Hoodie Winter",
    info: "Num of Sale: 0, Base Price: $25.000, Rating: 0",
    totalStock: "200",
    AddedBy: "Mark E. Reale",
    todayDeals: true,
    featured: false,
    published: true,
  },
];

const SellerWholeSaleProducts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSeller, setSelectedSeller] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const [products, setProducts] = useState(initialProducts);
  const [sortOption, setSortOption] = useState("");

  const generateItemsPerPageOptions = (total) => {
    const baseOptions = [5, 10, 20, 30];
    if (total <= 5) return [5];
    const options = baseOptions.filter((opt) => opt <= total);
    const nextOption = baseOptions.find((opt) => opt >= total);
    if (nextOption && !options.includes(nextOption)) options.push(nextOption);
    return [...new Set(options)].sort((a, b) => a - b);
  };

  let filtered = products.filter((p) => {
    const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const sellerMatch = selectedSeller === "" || p.AddedBy.toLowerCase().includes(selectedSeller.toLowerCase());
    return nameMatch && sellerMatch;
  });

  if (sortOption) {
    filtered = [...filtered].sort((a, b) => {
      const stockA = isNaN(parseInt(a.totalStock)) ? 0 : parseInt(a.totalStock);
      const stockB = isNaN(parseInt(b.totalStock)) ? 0 : parseInt(b.totalStock);

      switch (sortOption) {
        case "priceHighLow":
          return stockB - stockA;
        case "priceLowHigh":
          return stockA - stockB;
        default:
          return 0;
      }
    });
  }
  const totalPages = Math.ceil(filtered.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const current = filtered.slice(indexOfFirst, indexOfLast);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleField = (id, field) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, [field]: !prod[field] } : prod
      )
    );
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">
          All Wholesale Products
        </h2>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 bg-[#fff] rounded-md px-4 py-1.5 focus:outline-none focus:border-[#D10024]"
        >
          <option value=""> Sort By </option>
          <option value="priceHighLow">Price: (High - Low)</option>
          <option value="priceLowHigh">Price: (Low - High)</option>
        </select>

        <select
          value={selectedSeller}
          onChange={(e) => {
            setSelectedSeller(e.target.value);
            setCurrentPage(1);
          }}
          className="border border-gray-300 bg-white rounded-md px-4 py-1.5 focus:outline-none focus:border-[#D10024]"
        >
          <option value="">All Sellers</option>
          <option value="Robert A. Stewart">Robert A. Stewart</option>
          <option value="James A. Stewart">James A. Stewart</option>
          <option value="Barbara D. Huston">Barbara D. Huston</option>
          <option value="Mark E. Reale">Mark E. Reale</option>
        </select>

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
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Info</th>
              <th className="p-3">Total Stock</th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {current.map((boy) => (
              <React.Fragment key={boy.id}>
                <tr className="border-b text-sm hover:bg-gray-50">
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(boy.id)}
                      className={`text-white p-1 rounded-full ${
                        expandedId === boy.id
                          ? "bg-[#D10024] hover:bg-[#b8001f]"
                          : "bg-[#EC6C81] hover:bg-[#e04564]"
                      }`}
                    >
                      {expandedId === boy.id ? (
                        <FaMinus size={10} />
                      ) : (
                        <FaPlus size={10} />
                      )}
                    </button>
                  </td>

                  <td className="p-3">
                    <img
                      src={boy.image || "https://placehold.co/300x300"}
                      alt={boy.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>
                  <td className="p-3">{boy.name}</td>
                  <td className="p-3">{boy.info}</td>
                  <td className="p-3">
                    {boy.totalStock === "low" ? (
                      <button className="text-white hover:text-pink-700 bg-pink-500 px-2 py-1 rounded-full">
                        Low
                      </button>
                    ) : (
                      <p>{boy.totalStock}</p>
                    )}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-4">
                      <button className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full">
                        <FaEye size={14} />
                      </button>
                      <button className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full">
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>

                {expandedId === boy.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={5} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Added By:</span>
                          {boy.AddedBy}
                        </div>

                        {["todayDeals", "published", "featured"].map(
                          (field) => (
                            <div key={field} className="flex gap-6 p-2">
                              <span className="font-semibold w-40">
                                {field.replace(/([A-Z])/g, " $1")}:
                              </span>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={boy[field]}
                                  onChange={() => toggleField(boy.id, field)}
                                  className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                              </label>
                            </div>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan="6" className="py-6 px-6 text-center text-gray-500">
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

export default SellerWholeSaleProducts;
