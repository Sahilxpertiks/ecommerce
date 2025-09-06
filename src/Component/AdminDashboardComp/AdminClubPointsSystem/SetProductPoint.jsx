import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaPlus, FaMinus, FaEdit } from "react-icons/fa";

const initialProducts = [
  {
    id: 1,
    name: "Women's Two-Piece Dress with Embellished Jacket (Petite and Regular)",
    owner: "Filon Asset Store",
    price: "2909",
    point: "0",
  },
  {
    id: 2,
    name: "Women's Two-Piece Dress with Embellished Jacket (Petite and Regular)",
    owner: "Filony Asset Store",
    price: "8909",
    point: "10",
  },
];

const SetProductPoint = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [expandedId, setExpandedId] = useState(null);
  const [products, setProducts] = useState(initialProducts);
  const [editPoint, setEditPoint] = useState("");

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

  const toggleDetails = (prod) => {
    if (expandedId === prod.id) {
      setExpandedId(null);
      setEditPoint("");
    } else {
      setExpandedId(prod.id);
      setEditPoint(prod.point); // initialize with product point
    }
  };

  const handleSave = (id) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, point: editPoint } : prod
      )
    );
    setExpandedId(null);
    setEditPoint("");
  };

   const [rangePoints, setRangePoints] = useState({
    point: "",
    min_price: "5",
    max_price: "25000",
  });

  const [allPoints, setAllPoints] = useState("");

  const handleRangeChange = (e) => {
    setRangePoints({ ...rangePoints, [e.target.name]: e.target.value });
  };

  const handleAllChange = (e) => {
    setAllPoints(e.target.value);
  };

  const handleRangeSubmit = (e) => {
    e.preventDefault();
    console.log("Range Points:", rangePoints);
    // send API call here
  };

  const handleAllSubmit = (e) => {
    e.preventDefault();
    console.log("All Products Points:", allPoints);
    // send API call here
  };
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl flex gap-4  justify-center items-start">
        <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Classified Product</h2>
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
                      onClick={() => toggleDetails(prod)}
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
                  <td className="p-3">
                    <button
                      onClick={() => toggleDetails(prod)}
                      className="text-blue-500 hover:text-blue-700 bg-blue-100 p-2 rounded-full"
                    >
                      <FaEdit size={14} />
                    </button>
                  </td>
                </tr>

                {expandedId === prod.id && (
                  <tr className="bg-gray-50">
                    <td></td>
                    <td colSpan={3} className="p-4">
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Owner:</span>
                          {prod.owner}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Price:</span>
                          {prod.price}
                        </div>
                        <div className="flex gap-6 p-2 border-b">
                          <span className="font-semibold w-40">Point:</span>
                          <input
                            type="text"
                            className="border rounded px-2 py-1 w-1/4"
                            value={editPoint}
                            onChange={(e) => setEditPoint(e.target.value)}
                          />
                          <button
                            onClick={() => handleSave(prod.id)}
                            className="text-white hover:bg-red-700 bg-[#D10024] p-2 rounded-lg"
                          >
                            Save
                          </button>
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
      <div className="lg:w-1/3 w-full space-y-6">
      {/* Card 1 */}
      <div className="bg-white shadow rounded">
        <div className="border-b px-4 py-2">
          <h5 className="text-gray-700 font-semibold">Set Point for Product Within a Range</h5>
        </div>
        <div className="px-4 py-4">
          <p className="text-sm text-gray-500 mb-4">
            Set any specific point for those products which are between Min-price and Max-price.
            Min-price should be less than Max-price.
          </p>
          <form onSubmit={handleRangeSubmit} className="space-y-4">
            <div className="flex items-center">
              <label className="w-1/2 text-sm">Set Point for multiple products</label>
              <input
                type="number"
                name="point"
                min="0"
                step="0.01"
                placeholder="100"
                required
                className="border rounded px-2 py-1 w-1/2"
                value={rangePoints.point}
                onChange={handleRangeChange}
              />
            </div>

            <div className="flex items-center">
              <label className="w-1/2 text-sm">Min Price</label>
              <input
                type="number"
                name="min_price"
                min="0"
                step="0.01"
                required
                className="border rounded px-2 py-1 w-1/2"
                value={rangePoints.min_price}
                onChange={handleRangeChange}
              />
            </div>

            <div className="flex items-center">
              <label className="w-1/2 text-sm">Max Price</label>
              <input
                type="number"
                name="max_price"
                min="0"
                step="0.01"
                required
                className="border rounded px-2 py-1 w-1/2"
                value={rangePoints.max_price}
                onChange={handleRangeChange}
              />
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="bg-red-600 text-white text-sm px-4 py-1 rounded hover:bg-red-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-white shadow rounded">
        <div className="border-b px-4 py-2">
          <h5 className="text-gray-700 font-semibold">Set Point for all Products</h5>
        </div>
        <div className="px-4 py-4">
          <form onSubmit={handleAllSubmit} className="space-y-4">
            <div className="flex items-center">
              <label className="w-1/3 text-sm">Set Point For $1.000</label>
              <input
                type="number"
                name="point"
                step="0.001"
                placeholder="1"
                required
                className="border rounded px-2 py-1 w-2/3"
                value={allPoints}
                onChange={handleAllChange}
              />
              <span className="ml-2 text-sm">Points</span>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="bg-red-600 text-white text-sm px-4 py-1 rounded hover:bg-red-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
};

export default SetProductPoint;
