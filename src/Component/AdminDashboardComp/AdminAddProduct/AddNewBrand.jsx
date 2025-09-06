import React, { useState } from "react";
import { createBrand } from "../../../Redux/slices/brandSlice";
import { useDispatch } from "react-redux";
import { fetchCategories } from "../../../Redux/slices/categorySlice";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const AddNewBrand = () => {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState("");
  const { categories, loading } = useSelector((state) => state.categories);
  useEffect(() => {
    if (!categories || categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories]);

  const initialState = {
    logo: "",
    name: "",
    metaTitle: "",
    metaDescription: "",
    categoryId: "",
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      // Only allow alphabets + spaces
      if (/^[A-Za-z\s]*$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else if (name === "logo") {
      if (/^(https?:\/\/[^\s]+)$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      } else if (value === "") {
        setFormData({ ...formData, [name]: "" });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    setSelectedCategory(categoryId);
    setFormData((prev) => ({
      ...prev,
      categoryId,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.categoryId) {
      alert("Please select a category.");
      return;
    }

    const urlPattern = /^(https?:\/\/[^\s]+)$/;
    if (!urlPattern.test(formData.logo)) {
      alert("Please enter a valid URL for logo.");
      return;
    }

    try {
      dispatch(createBrand(formData));
      setFormData(initialState);
      setSelectedCategory("");
    } catch (err) {
      console.error("Failed to create brand", err);
    }
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-xl mx-auto">
      <h2 className="text-xl font-medium text-gray-600 mb-4">Add New Brand</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Select Category
          </label>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="w-[50%] px-4 py-1.5 border bg-[#fff] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
          >
            <option value="">-- Choose Category --</option>
            {!loading &&
              categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Brand Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter brand name"
            className="w-[50%] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D10024]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Logo URL
          </label>
          <input
            type="text"
            name="logo"
            value={formData.logo}
            onChange={handleChange}
            placeholder="Enter logo URL"
            className="w-[50%] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D10024]"
            required
          />
        </div>

        {/* Meta Title */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Meta Title
          </label>
          <input
            type="text"
            name="metaTitle"
            value={formData.metaTitle}
            onChange={handleChange}
            placeholder="Enter title"
            className="w-[50%] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D10024]"
            required
          />
        </div>

        {/* Meta Description */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Meta Description
          </label>
          <textarea
            name="metaDescription"
            value={formData.metaDescription}
            onChange={handleChange}
            placeholder="Enter description"
            className="w-[50%] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D10024]"
            rows="4"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 w-[125px] px-4 py-2 bg-blue-600 text-white rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddNewBrand;
