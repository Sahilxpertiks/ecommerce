import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useDispatch } from "react-redux";
import { fetchItems } from "../../../Redux/slices/itemsSlice";
import { createProductItems } from "../../../Redux/slices/productSlice";
import { useSelector } from "react-redux";
import { fetchCategories } from "../../../Redux/slices/categorySlice";
import { fetchBrands } from "../../../Redux/slices/brandSlice";
import {
  showLoader,
  hideLoader,
  showToast,
} from "../../../Redux/slices/uiSlice";

import { useEffect } from "react";

const CreateProduct = () => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.categories);
  const { brands } = useSelector((state) => state.brands);
  const [selectedCategoryName, setSelectedCategoryName] = useState("");

  useEffect(() => {
    if (!categories || categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories]);
  useEffect(() => {
    if (!brands || brands.length === 0) {
      dispatch(fetchBrands());
    }
  }, [dispatch, brands]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    quantity: "",
    price: "",
    brandName: "",
    unit: "",
    weight: "",
    barcode: "",
    tags: "",
    isRefundable: false,
    isFeatured: false,
    isTodayDeal: false,
    flashSale: "",
    discount: "",
    discountType: "",
    tax: "",
    taxType: "",
    vat: "",
    vatType: "",
    categoryName: "",
    status: "draft",
    minPurchaseQty: "",
  });
  const [imagePreviews, setImagePreviews] = useState([]);
  const [images, setImages] = useState([]);

  const handleCategoryChange = (e) => {
    const selectedId = e.target.value;
    const selectedCat = categories.find((cat) => cat.id === selectedId);

    setSelectedCategory(selectedId);
    setSelectedCategoryName(selectedCat ? selectedCat.name : "");

    setFormData((prev) => ({
      ...prev,
      categoryId: selectedId,
      categoryName: selectedCat ? selectedCat.name : "",
      brandName: "",
    }));
  };

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;

    if (name === "images" && files.length > 0) {
      const file = files[0];
      const imageUrl = URL.createObjectURL(file);

      setImages((prev) => [...prev, file]);
      setImagePreviews((prev) => [...prev, imageUrl]);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleRemoveImage = (index) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    setImages((prev) => prev.filter((_, i) => i !== index));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      categoryId: selectedCategory,
      categoryName: selectedCategoryName,
    };
    dispatch(showLoader());
    dispatch(createProductItems(productData))
      .unwrap()
      .then(() => {
        dispatch(
          showToast({
            type: "success",
            message: "Product created successfully!",
          })
        );

        // refresh product list
        // dispatch(fetchItems());

        // reset form
        setFormData({
          name: "",
          description: "",
          quantity: "",
          price: "",
          brandName: "",
          unit: "",
          weight: "",
          barcode: "",
          tags: "",
          isRefundable: false,
          isFeatured: false,
          isTodayDeal: false,
          flashSale: "",
          discount: "",
          discountType: "",
          tax: "",
          taxType: "",
          vat: "",
          vatType: "",
          categoryName: "",
          minPurchaseQty: "",
          status: "draft",
        });
        setImages([]);
        setImagePreviews([]);
        setSelectedCategory("");
      })
      .catch((err) => {
        dispatch(
          showToast({ type: "error", message: "Failed to create product." })
        );
        console.error("Error:", err);
      })
      .finally(() => {
        dispatch(hideLoader());
      });
  };
  if (loading) return <div>Loading categories...</div>;
  return (
    <div className="px-4 py-2 w-full bg-white rounded-xl mx-auto">
      <h2 className="text-xl font-medium text-gray-600 mb-2">Create Product</h2>

      {/* Step 1: Select Category */}
      <div className="mb-6">
        <label className="block mb-1 text-gray-700">Select Category</label>
        <select
          value={selectedCategory}
          onChange={handleCategoryChange} // ✅ use updated handler
          className="w-1/3 px-4 py-1.5 border bg-[#fff] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
        >
          <option value="">-- Choose Category --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {selectedCategory && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <p className="text-sm text-gray-600">
            Adding product under category:{" "}
            <span className="font-semibold">{selectedCategoryName}</span>
          </p>

          <div className="flex gap-4 flex-wrap">
            <div className=" w-full flex gap-4  justify-between items-center">
              {/* Product Name */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>

              {/* Quantity */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>

              {/* Price */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Price ($)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  step="0.01"
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>
              {/* Brand */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Brand</label>
                <select
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleChange}
                  className="w-full px-4 py-1.5 bg-[#fff] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                >
                  <option value="">-- Choose Brand --</option>
                  {brands
                    .filter((brand) => brand.categoryId === selectedCategory)
                    .map((brand) => (
                      <option key={brand.id} value={brand.name}>
                        {brand.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>
            <div className=" w-full flex gap-4  justify-between items-center">
              {/* Unit */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Unit</label>
                <input
                  type="text"
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  placeholder="e.g., pcs, kg"
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>

              {/* Weight */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Weight</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="Weight in grams or kg"
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Bar Code</label>
                <input
                  type="text"
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleChange}
                  placeholder="Enter barcode"
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>
              {/* Tags */}
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Tags</label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="Type and hit enter to add a tag"
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>
            </div>

            <div className="w-1/2 flex items-center gap-2">
              <label className="block text-gray-700">Refundable</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="iRefundable"
                  checked={formData.isRefundable}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isRefundable: e.target.checked,
                    }))
                  }
                  className="sr-only peer"
                  required
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-[#D10024] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </label>
            </div>
          </div>
          {/* Description */}
          <div>
            <label className="block mb-1 text-gray-700">
              Product Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              required
            />
          </div>

          {/* Images */}
          <div>
            <label className="block mb-1 text-gray-700">Product Images</label>
            <input
              type="file"
              name="images"
              accept="image/*"
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              required
            />
          </div>

          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="flex gap-4 flex-wrap">
              {imagePreviews.map((src, index) => (
                <div
                  key={index}
                  className="relative group w-24 h-24 border rounded overflow-hidden"
                >
                  <img
                    src={src}
                    alt={`preview-${index}`}
                    className="object-cover w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-1 right-1 bg-black bg-opacity-60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition"
                  >
                    <IoMdClose size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div>
            <div className="flex gap-4 ">
              <div className="w-1/4">
                <label className="block mb-1 text-gray-700">
                  Min Purchase Qty
                </label>
                <input
                  type="number"
                  name="minPurchaseQty"
                  value={formData.minPurchaseQty}
                  onChange={handleChange}
                  placeholder="Enter minimum purchase quantity"
                  className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                />
              </div>

              {/* Status */}
              <div className="w-1/4">
                <label className="block mb-1 text-gray-700">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
            <div className="flex  flex-col flex-wrap gap-6">
              {/* Featured */}
              <div className="flex items-center gap-2 mt-2">
                <label className="text-gray-700">Featured</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isFeatured: e.target.checked,
                      }))
                    }
                    className="sr-only peer"
                    required
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>

              {/* Today's Deal */}
              <div className="flex items-center gap-2">
                <label className="text-gray-700">Today's Deal</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="isTodayDeal"
                    checked={formData.isTodayDeal}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isTodayDeal: e.target.checked,
                      }))
                    }
                    className="sr-only peer"
                    required
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b border-dotted border-gray-300 pb-1">
            Flash Deal{" "}
            <span className=" text-sm font-normal">
              (If you want to select this product as a flash deal, you can use
              it)
            </span>
          </h3>

          <div className="flex gap-4  justify-between items-center">
            <div className="w-1/2">
              <label className="block mb-1 text-gray-700">Add To Flash</label>
              <select
                name="flashType"
                value={formData.flashSale}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    flashSale: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              >
                <option value="">-- Choose Flash Title --</option>
                <option value="Winter Sale">Winter Sale</option>
                <option value="End of Season">End of Season</option>
                <option value="Electronic">Electronic</option>
                <option value="Flash Deal">Flash Deal</option>
                <option value="Flash Sale">Flash Sale</option>
              </select>
            </div>
            <div className="w-1/2">
              <label className="block mb-1 text-gray-700">
                Flash Deal Discount
              </label>
              <input
                type="number"
                name="flashDiscount"
                value={formData.discount}
                onChange={(e) =>
                  setFormData({ ...formData, discount: e.target.value })
                }
                className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              />
            </div>
            <div className="w-1/2">
              <label className="block mb-1 text-gray-700">Discount Type</label>
              <select
                name="flashDiscountType"
                value={formData.discountType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    discountType: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              >
                <option value="">-- Choose Discount Type --</option>
                <option value="%">Percentage (%)</option>
                <option value="flat">Flat Amount</option>
              </select>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b border-dotted border-gray-300 pb-1">
            {" "}
            GST & TAX{" "}
          </h3>

          <div className="flex gap-4  justify-between items-center">
            <div className="w-1/2">
              <label className="block mb-1 text-gray-700">Tax</label>
              <input
                type="number"
                name="tax"
                value={formData.tax}
                onChange={(e) =>
                  setFormData({ ...formData, tax: e.target.value })
                }
                className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              />
            </div>

            <div className="w-1/2 mt-6">
              <select
                name="taxType"
                value={formData.taxType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    taxType: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              >
                <option value="">-- Choose --</option>
                <option value="flat">Flat </option>
                <option value="percent">Percent </option>
              </select>
            </div>
          </div>
          <div className="flex gap-4  justify-between items-center">
            <div className="w-1/2 ">
              <label className="block mb-1 text-gray-700">GST</label>
              <input
                type="number"
                name="vat"
                value={formData.vat}
                onChange={(e) =>
                  setFormData({ ...formData, vat: e.target.value })
                }
                className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              />
            </div>

            <div className="w-1/2 mt-6">
              <select
                name="vatType"
                value={formData.vatType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    vatType: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              >
                <option value="">-- Choose --</option>
                <option value="flat">Flat </option>
                <option value="percent">Percent </option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#D10024] text-white px-6 py-2 rounded hover:bg-red-600 transition"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default CreateProduct;
