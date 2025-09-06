import React, { useState } from "react";
import ClassifiedCard from "./ClassifiedCard";

const ClassifiedPackages = () => {
  const [packages, setPackages] = useState([
    {
      id: 1,
      name: "Basic",
      price: "$0.000",
      uploadLimit: 2,
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/wLaFVfItk6cR9H09zj11iZfSwGB0Q573nRHFz6AT.webp",
      editUrl: "#",
      deleteUrl: "#",
    },
    {
      id: 2,
      name: "Standard",
      price: "$29.99",
      uploadLimit: 25,
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/wLaFVfItk6cR9H09zj11iZfSwGB0Q573nRHFz6AT.webp",
      editUrl: "#",
      deleteUrl: "#",
    },
    {
      id: 2,
      name: "Premium",
      price: "$59.99",
      uploadLimit: 50,
      logo: "https://demo.activeitzone.com/ecommerce_repo/public/uploads/all/wLaFVfItk6cR9H09zj11iZfSwGB0Q573nRHFz6AT.webp",
      editUrl: "#",
      deleteUrl: "#",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    uploadLimit: "",
    logo: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPackage = {
      ...formData,
      id: Date.now(),
      price: `$${parseFloat(formData.price).toFixed(2)}`,
      editUrl: "#",
      deleteUrl: "#",
    };
    setPackages((prev) => [...prev, newPackage]);
    setFormData({ name: "", price: "", uploadLimit: "", logo: "" });
    setShowModal(false);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">
          Classified Packages
        </h2>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#D10024] hover:bg-red-600 text-white text-sm px-4 py-2 rounded"
        >
          Add New Package
        </button>
      </div>

      <ClassifiedCard data={packages} />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h3 className="text-lg font-semibold mb-4">Add New Package</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium">Package Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Amount ($)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  className="w-full border rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">
                  Product Upload Limit
                </label>
                <input
                  type="number"
                  name="uploadLimit"
                  value={formData.uploadLimit}
                  onChange={handleInputChange}
                  required
                  className="w-full border rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Package Logo URL</label>
                <input
                  type="text"
                  name="logo"
                  value={formData.logo}
                  onChange={handleInputChange}
                  required
                  className="w-full border rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm rounded bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm rounded bg-[#D10024] text-white hover:bg-red-600"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassifiedPackages;
