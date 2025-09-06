import React, { useState } from "react";
import POSCard from "./POSCards/POSCard";
import { FaTruck, FaFrown } from "react-icons/fa";

const POSManager = () => {
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [shipping, setShipping] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [filterVariant, setFilterVariant] = useState("all");
  const [filterBrand, setFilterBrand] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const POSData = [
  {
    id: 1,
    image: "https://placeholder.co/150x150",
    name: "Product A",
    variant: "DarkOrange-M",
    stock: 10,
    price: 19.99,
  },
  {
    id: 2,
    image: "https://placeholder.co/150x150",
    name: "Product B",
    variant: "Blue-S",
    stock: 5,
    price: 14.99,
  },
  {
    id: 3,
    image: "https://placeholder.co/150x150",
    name: "Product C",
    variant: "DarkOrange-M",
    stock: 0,
    price: 24.99,
  },
  {
    id: 4,
    image: "https://placeholder.co/150x150",
    name: "Product D",
    variant: "Red-L",
    stock: 8,
    price: 21.5,
  },
  {
    id: 5,
    image: "https://placeholder.co/150x150",
    name: "Product E",
    variant: "Green-XL",
    stock: 12,
    price: 29.99,
  },
  {
    id: 6,
    image: "https://placeholder.co/150x150",
    name: "Product F",
    variant: "Purple-S",
    stock: 6,
    price: 17.25,
  },
  {
    id: 7,
    image: "https://placeholder.co/150x150",
    name: "Product G",
    variant: "Black-M",
    stock: 3,
    price: 9.99,
  },
  {
    id: 8,
    image: "https://placeholder.co/150x150",
    name: "Product H",
    variant: "White-L",
    stock: 15,
    price: 11.75,
  },
  {
    id: 9,
    image: "https://placeholder.co/150x150",
    name: "Product I",
    variant: "Gray-M",
    stock: 7,
    price: 13.5,
  },
  {
    id: 10,
    image: "https://placeholder.co/150x150",
    name: "Product J",
    variant: "Navy-S",
    stock: 9,
    price: 16.0,
  },
  {
    id: 11,
    image: "https://placeholder.co/150x150",
    name: "Product K",
    variant: "Cyan-M",
    stock: 2,
    price: 12.49,
  },
  {
    id: 12,
    image: "https://placeholder.co/150x150",
    name: "Product L",
    variant: "Pink-XL",
    stock: 4,
    price: 22.0,
  },
  {
    id: 13,
    image: "https://placeholder.co/150x150",
    name: "Product M",
    variant: "Orange-S",
    stock: 10,
    price: 19.0,
  },
  {
    id: 14,
    image: "https://placehold.co/150",
    name: "Product N",
    variant: "Teal-M",
    stock: 11,
    price: 18.5,
  },
  {
    id: 15,
    image: "https://placeholder.co/150x150",
    name: "Product O",
    variant: "Brown-L",
    stock: 1,
    price: 15.99,
  },
];

  const customers = [
    { id: "", name: "Walk In Customer", contact: "" },
    { id: 82, name: "Tina christina", contact: "customer8@example.com" },
    { id: 80, name: "Jhone Pol", contact: "jhone@example.com" },
    { id: 74, name: "asad", contact: "mo@oo.om" },
    { id: 71, name: "ahmed", contact: "menergy800@gmail.com" },
  ];

  const subtotal = 0;
  const tax = 0;
  const total = subtotal + tax + shipping - discount;

  const uniqueVariants = [...new Set(POSData.map((item) => item.variant))];
  const uniqueBrands = [...new Set(POSData.map((item) => item.brand))];
  const uniqueCategories = [...new Set(POSData.map((item) => item.category))];

  const filteredData = POSData.filter((item) => {
    const matchVariant = filterVariant === "all" || item.variant === filterVariant;
    const matchBrand = filterBrand === "all" || item.brand === filterBrand;
    const matchCategory = filterCategory === "all" || item.category === filterCategory;
    const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());

    return matchVariant && matchBrand && matchCategory && matchSearch;
  });

  return (
    <div className="flex gap-2 justify-between items-start">
      {/* Left: Products + Filters */}
      <div className="w-[69%]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <input
            type="text"
            placeholder="Search Product"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
          />
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
          >
            <option value="all">All Brands</option>
            {uniqueBrands.map((brand, index) => (
              <option key={index} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
          >
            <option value="all">All Categories</option>
            {uniqueCategories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={filterVariant}
            onChange={(e) => setFilterVariant(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
          >
            <option value="all">All Variants</option>
            {uniqueVariants.map((variant, index) => (
              <option key={index} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        </div>
        <POSCard data={filteredData} />
      </div>

      {/* Right: Customer + Cart */}
      <div className="w-[29%]">
        <div className="bg-white shadow rounded mb-3">
          <div className="p-4 border-b flex items-center gap-3">
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
            >
              {customers.map((cust) => (
                <option key={cust.id} value={cust.id}>
                  {cust.name}
                </option>
              ))}
            </select>
            <button
              className="text-red-600 hover:text-black"
              title="New Customer"
            >
              <FaTruck size={20} />
            </button>
          </div>

          <div className="p-4 text-center text-gray-400 py-6">
            <FaFrown size={32} className="mx-auto mb-2" />
            <p>No Product Added</p>
          </div>

          <div className="p-4 text-sm text-gray-600 space-y-2">
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>${subtotal.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${tax.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${shipping.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount</span>
              <span>${discount.toFixed(3)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base border-t pt-2">
              <span>Total</span>
              <span>${total.toFixed(3)}</span>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="bg-white p-4 rounded shadow">
          <div className="flex flex-wrap flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex gap-3">
              <div>
                <label className="block text-sm mb-1">Shipping</label>
                <input
                  type="number"
                  min={0}
                  className="w-28 border border-gray-300 rounded px-2 py-1 text-sm"
                  value={shipping}
                  onChange={(e) => setShipping(parseFloat(e.target.value || 0))}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Discount</label>
                <input
                  type="number"
                  min={0}
                  className="w-28 border border-gray-300 rounded px-2 py-1 text-sm"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value || 0))}
                />
              </div>
            </div>

            <button
              onClick={() => alert("Order placed!")}
              className="bg-[#D10024] hover:bg-red-700 text-white px-4 py-2 rounded text-sm w-full md:w-auto"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSManager;
