import React, { useState } from "react";
import ProductPermissions from "./Comp/ProductPermission";

const AddNewRole = ({ onBack }) => {
  const [formData, setFormData] = [
    {
      username: "",
    },
  ];
  const [checked, setChecked] = useState([]);
  const handleSubmit = () => {
    console.log("Selected Permissions:", checked);
  };
  const heading = "Product";
  const permissions = [
    { id: 1, label: "Add New Product" },
    { id: 2, label: "Show All Products" },
    { id: 3, label: "Show In House Products" },
    { id: 4, label: "Show Seller Products" },
    { id: 5, label: "Product Edit" },
    { id: 6, label: "Product Duplicate" },
    { id: 7, label: "Product Delete" },
    { id: 8, label: "Show Digital Products" },
    { id: 9, label: "Add Digital Product" },
    { id: 10, label: "Edit Digital Product" },
    { id: 11, label: "Delete Digital Product" },
    { id: 12, label: "Download Digital Product" },
    { id: 13, label: "Product Bulk Import" },
    { id: 14, label: "Product Bulk Export" },
  ];
  const heading1 = "Customer";
  const permissions1 = [
    { id: 1, label: "View All Seller" },
    { id: 2, label: "View Seller Profile" },
    { id: 3, label: "Login As Seller" },
    { id: 4, label: "Pay to seller" },
    { id: 5, label: "Seller Payment History" },
    { id: 6, label: "Edit Seller" },
    { id: 7, label: "Delete Seller" },
    { id: 8, label: "Ban Seller" },
    { id: 9, label: "Approve Seller" },
    { id: 10, label: "View Seller Payout Requests" },
    { id: 11, label: "Seller Commission Configuration" },
    { id: 12, label: "Seller Verification Form Configuration" },
    { id: 13, label: "Add Seller" },
    { id: 14, label: "View All Seller Rating And Followers" },
    { id: 13, label: "Edit Seller Custom Followers" },
    { id: 13, label: "Set Category Wise Commission" },
    { id: 13, label: "Set Seller Based Commission" },
  ];
  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Add New Role</h2>
        <button
          onClick={onBack}
          className="text-white hover:bg-red-700 bg-[#D10024] p-2 rounded-lg"
        >
          back
        </button>
      </div>
      <div className="mb-4 flex gap-12  justify-start items-start">
        <label className=" text-gray-600"> Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          name="usename"
          value={formData.username}
          className="px-2 p-1 focusw-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
        />
      </div>

      <div className="">
        <h2 className="text-lg font-medium text-gray-600 border-b ">
          Permissions
        </h2>
        <ProductPermissions
          heading={heading}
          data={permissions}
          checked={checked}
          setChecked={setChecked}
        />
        <ProductPermissions
          heading={heading1}
          data={permissions1}
          checked={checked}
          setChecked={setChecked}
        />

        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </div>
    </>
  );
};

export default AddNewRole;
