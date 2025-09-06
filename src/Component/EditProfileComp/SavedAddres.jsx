import React, { useState } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";

const SavedAddress = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "John Doe",
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zip: "10001",
      phone: "+1 123-456-7890",
    },
    {
      id: 2,
      name: "Jane Smith",
      street: "456 Park Ave",
      city: "Los Angeles",
      state: "CA",
      zip: "90001",
      phone: "+1 987-654-3210",
    },
  ]);

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  const handleSelect = (id) => {
    setSelectedAddressId(id);
  };

  const handleDelete = (id) => {
    setAddresses(addresses.filter((addr) => addr.id !== id));
    if (selectedAddressId === id) {
      setSelectedAddressId(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddNew = () => {
    setShowForm(true);
    setFormData({
      name: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      phone: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAddress = {
      id: Date.now(),
      ...formData,
    };
    setAddresses([...addresses, newAddress]);
    setShowForm(false);
  };

  return (
    <div className="p-6 max-w-6xl w-[60%] mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Addresses</h2>
        <button
          onClick={handleAddNew}
          className="bg-[#D10024] text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          + Add New Address
        </button>
      </div>

      {/* Add Address Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 p-4 border rounded-lg shadow-md bg-white"
        >
          <h3 className="text-lg font-semibold mb-4">New Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["name", "street", "city", "state", "zip", "phone"].map((field) => (
              <input
                key={field}
                type="text"
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={formData[field]}
                onChange={handleInputChange}
                className="border px-3 py-2 rounded-md"
                required
              />
            ))}
          </div>
          <div className="mt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#D10024] text-white rounded hover:bg-red-600"
            >
              Save Address
            </button>
          </div>
        </form>
      )}

      {/* Address Cards with Radio Buttons */}
      <div className="space-y-4">
        {addresses.map((address) => (
          <div
            key={address.id}
            className={`flex items-start border rounded-lg p-4 shadow-md relative cursor-pointer ${
              selectedAddressId === address.id ? "bg-red-100" : "bg-white"
            }`}
            onClick={() => handleSelect(address.id)}
          >
            {/* Radio Button */}
            <div className="mt-1 mr-4">
              <input
                type="radio"
                name="selectedAddress"
                checked={selectedAddressId === address.id}
                onChange={() => handleSelect(address.id)}
                className="accent-[#D10024] w-5 h-5"
              />
            </div>

            {/* Address Details */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">{address.name}</h3>
              <p>{address.street}</p>
              <p>
                {address.city}, {address.state} {address.zip}
              </p>
              <p className="mt-1 text-sm text-gray-600">Phone: {address.phone}</p>
            </div>

            {/* Action Icons */}
            <div
              className="absolute top-4 right-4 flex space-x-3 text-gray-500 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button title="Edit">
                <FaEdit className="hover:text-blue-500" />
              </button>
              <button
                title="Delete"
                onClick={() => handleDelete(address.id)}
              >
                <FaTrashAlt className="hover:text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedAddress;
