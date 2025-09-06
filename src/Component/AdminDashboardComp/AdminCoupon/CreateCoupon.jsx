import React, { useState } from "react";

const AdminCoupon = () => {
  const [couponType, setCouponType] = useState("");
  const [formData, setFormData] = useState({
    code: "",
    product: "",
    date: "",
    discount: "",
  });

  const products = [
    { id: 1, name: "Product A" },
    { id: 2, name: "Product B" },
    { id: 3, name: "Product C" },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Coupon Data:", {
      type: couponType,
      ...formData,
    });
  };

  return (
    <div className="w-full mx-auto bg-white shadow-md p-6 rounded-lg">
      <h2 className="text-xl font-medium text-gray-600">Create Coupon</h2>

      {/* Select Coupon Type */}
      <label className="block mb-2 text-gray-700 font-medium">
        Select Coupon Type
      </label>
      <select
        value={couponType}
        onChange={(e) => setCouponType(e.target.value)}
        className="w-1/4 p-2 mb-4 border rounded"
      >
        <option value="">-- Select --</option>
        <option value="Product">Product</option>
        <option value="Total Order">Total Order</option>
        <option value="Welcome Coupon">Welcome Coupon</option>
      </select>

      {/* Show form if type is selected */}
      {couponType && (
        <div className="space-y-4">
          {/* Coupon Code */}
          <div className="flex gap-12 justify-start items-center">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Coupon Code
              </label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
 {/* Discount */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Discount (% or value)
              </label>
              <input
                type="text"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            
          </div>
          <div className="flex gap-12 justify-start items-center">
            {/* Date */}
            <div className="w-1/4">
              <label className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

           {/* Product dropdown - only if Product type */}
            {couponType === "Product" && (
              <div className="w-1/4">
                <label className="block text-sm font-medium text-gray-700">
                  Select Product
                </label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                >
                  <option value="">-- Select Product --</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-[#D10024] text-white rounded hover:bg-red-700"
          >
            Save Coupon
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminCoupon;
