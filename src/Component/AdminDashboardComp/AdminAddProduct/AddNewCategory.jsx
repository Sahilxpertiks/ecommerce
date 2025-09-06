import React, { useState } from "react";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import TextArea from "../../InputFilledComp/TextArea";
import DropDown from "../../InputFilledComp/DropDown";
import { useDispatch } from "react-redux";
import { createCategory } from "../../../Redux/slices/categorySlice";

const AddNewCategory = () => {
  const dispatch = useDispatch();
  const initialState = {
    name: "",
    orderLevel: 0,
    metaTitle: "",
    metaDescription: "",
    type: "physical",
    parentId: null,
    banner: "",
    icon: "",
    coverImage: "",
    featured: false,
    commission: 0.0,
    filteringAttributes: [],
  };

  const [formData, setFormData] = useState(initialState);

  // Handle text input fields
  const handleInputChange = (values) => {
    setFormData((prev) => ({
      ...prev,
      ...values,
    }));
  };

  // Handle textarea
  const handleTextAreaChange = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      metaDescription: value,
    }));
  };

  // Handle dropdowns
  const handleDropdownSelect = (value) => {
    setFormData((prev) => ({ ...prev, type: value.toLowerCase() }));
  };

  const handleDropdownSelect1 = (selectedName) => {
    const parent = parentCategories.find((c) => c.name === selectedName);
    setFormData((prev) => ({
      ...prev,
      parentId: parent ? parent.id : null,
    }));
  };

  const handleSubmit = async () => {
    console.log("Final JSON Payload:", formData);
    try {
      await dispatch(createCategory(formData));
      setFormData(initialState);
    } catch (err) {
      console.error("Failed to create category", err);
    }
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <h2 className="text-xl font-medium text-gray-600 mb-4">
        Add new Category
      </h2>
      <Inputfilled
        data={[
          {
            label: "Name",
            name: "name",
            placeholder: "Enter category name",
            pattern: /^[A-Za-z\s]*$/,
            value: formData.name,
          },
          {
            label: "Order Level",
            name: "orderLevel",
            placeholder: "Enter order number",
            type: "number",
            pattern: /^[0-9]*$/,
            value: formData.orderLevel,
          },
          {
            label: "Banner URL",
            name: "banner",
            placeholder: "Enter URL",
            pattern: /^(https?:\/\/[^\s]+)?$/,
            value: formData.banner,
          },
          {
            label: "Icon URL",
            name: "icon",
            placeholder: "Enter icon URL",
            pattern: /^(https?:\/\/[^\s]+)?$/,
            value: formData.icon,
          },
          {
            label: "Cover Image URL",
            name: "coverImage",
            placeholder: "Enter cover image URL",
            pattern: /^(https?:\/\/[^\s]+)?$/,
            value: formData.coverImage,
          },
        ]}
        onChange={handleInputChange}
        width="w-[50%]"
      />

      <DropDown
        field={{ label: "Type", placeholder: "Choose one" }}
        options={["Physical", "Digital"]}
        onSelect={handleDropdownSelect}
        width="w-[50%]"
        value={formData.type}
      />

      <DropDown
        field={{ label: "Parent Category", placeholder: "Choose one" }}
        options={["No Parents", "Women Clothing Fashion"]}
        onSelect={handleDropdownSelect1}
        width="w-[50%]"
        value={formData.parentId ? "Women Clothing Fashion" : "No Parents"}
      />
      <Inputfilled
        data={[
          {
            label: "Meta Title",
            name: "metaTitle",
            placeholder: "Enter meta title",
            value: formData.metaTitle, // 👈 add this line
          },
        ]}
        onChange={handleInputChange}
        width="w-[50%]"
      />

      <TextArea
        areas={[
          {
            label: "Meta Description",
            placeholder: "Enter description",
            value: formData.metaDescription,
          },
        ]}
        onChange={handleTextAreaChange}
        width="w-[50%]"
      />

      <button
        onClick={handleSubmit}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Submit
      </button>
    </div>
  );
};

export default AddNewCategory;
