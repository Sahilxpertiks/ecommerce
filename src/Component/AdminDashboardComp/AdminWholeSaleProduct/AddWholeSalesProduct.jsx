import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useDispatch } from "react-redux";
import { createNewItems, fetchItems } from "../../../Redux/slices/itemsSlice";

// Categories & Brands
const categories = [
  { id: 1, name: "SmartPhone" },
  { id: 2, name: "Cameras" },
  { id: 3, name: "Accessories" },
  { id: 4, name: "Laptop" },
];

const brandsByCategory = {
  SmartPhone: ["Apple", "Samsung", "OnePlus", "Xiaomi"],
  Cameras: ["Canon", "Nikon", "Sony", "Fujifilm"],
  Accessories: ["Logitech", "Anker", "Belkin", "JBL"],
  Laptop: ["Dell", "HP", "Lenovo", "Asus", "Apple"],
};

const AddNewWholeSaleProduct = () => {
  const dispatch = useDispatch();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    quantity: "",
    price: "",
    brand: "",
    unit: "",
    weight: "",
    barCode: "",
    tags: "",
    images: [],
    refundable: false,
    featured: false,
    todaysDeal: false,
    flashType: "",
    flashDiscount: "",
    flashDiscountType: "",
    tax: "",
    taxType: "",
    gst: "",
    gstType: "",
  });
  const [imagePreviews, setImagePreviews] = useState([]);

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setFormData((prev) => ({ ...prev, brand: "" })); // reset brand
  };

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;

    if (name === "images" && files.length > 0) {
      const file = files[0];
      const imageUrl = URL.createObjectURL(file);
      setImagePreviews([...imagePreviews, imageUrl]);
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, file],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleRemoveImage = (index) => {
    const updatedPreviews = [...imagePreviews];
    updatedPreviews.splice(index, 1);

    const updatedImages = [...formData.images];
    updatedImages.splice(index, 1);

    setImagePreviews(updatedPreviews);
    setFormData((prev) => ({
      ...prev,
      images: updatedImages,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData, selectedCategory, "Creating Item…");

    dispatch(
      createNewItems({
        ...formData,
        category: selectedCategory,
        itemImage: formData.images,
      })
    )
      .then((res) => {
        alert("Item created successfully!");
        dispatch(fetchItems());
        setFormData({
          name: "",
          description: "",
          quantity: "",
          price: "",
          barCode: "",
          tags: "",
          brand: "",
          unit: "",
          weight: "",
          images: [],
          refundable: false,
          featured: false,
          todaysDeal: false,
        });
        setImagePreviews([]);
        setSelectedCategory("");
        console.log("✅ Response:", res);
      })
      .catch((err) => {
        alert("Failed to create item.");
        console.error("🚨 Error:", err);
      });
  };

  return (
    <div className="px-4 py-2 w-full bg-white rounded-xl mx-auto">
      <h2 className="text-xl font-medium text-gray-600 mb-2">Add New Auction Product</h2>

      {/* Step 1: Select Category */}
      <div className="mb-6">
        <label className="block mb-1 text-gray-700">Select Category</label>
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="w-1/3 px-4 py-1.5 border bg-[#fff] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
        >
          <option value="">-- Choose Category --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Step 2: Show form only if category selected */}
      {selectedCategory && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <p className="text-sm text-gray-600">
            Adding product under category:{" "}
            <span className="font-semibold">{selectedCategory}</span>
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
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                  required
                >
                  <option value="">-- Choose Brand --</option>
                  {(brandsByCategory[selectedCategory] || []).map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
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
                  name="barCode"
                  value={formData.barCode}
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
                />
              </div>
            </div>
          
              <div className="w-1/2 flex items-center gap-2">
                <label className="block text-gray-700">Refundable</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="refundable"
                    checked={formData.refundable}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        refundable: e.target.checked,
                      }))
                    }
                    className="sr-only peer"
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
            <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b border-dotted border-gray-300 pb-1">
              Status
            </h3>
            <div className="flex gap-3 flex-col flex-wrap gap-6">
              {/* Featured */}
              <div className="flex items-center gap-2 mt-2">
                <label className="text-gray-700">Featured</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        featured: e.target.checked,
                      }))
                    }
                    className="sr-only peer"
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
                    name="todaysDeal"
                    checked={formData.todaysDeal}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        todaysDeal: e.target.checked,
                      }))
                    }
                    className="sr-only peer"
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
                value={formData.flashType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    flashType: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              >
                <option value="">-- Choose Flash Title --</option>
                <option value="winter Sale">Winter Sale </option>
                <option value="summer sale">Summer Sale</option>
                <option value="end of Season">End of Season</option>
                <option value="flash deal">Flash Deal</option>
                <option value="flash sale">Flash Sale</option>
              </select>
            </div>
            <div className="w-1/2">
              <label className="block mb-1 text-gray-700">
                Flash Deal Discount
              </label>
              <input
                type="number"
                name="flashDiscount"
                value={formData.flashDiscount}
                onChange={(e) =>
                  setFormData({ ...formData, flashDiscount: e.target.value })
                }
                className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              />
            </div>
            <div className="w-1/2">
              <label className="block mb-1 text-gray-700">Discount Type</label>
              <select
                name="flashDiscountType"
                value={formData.flashDiscountType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    flashDiscountType: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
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
                name="gst"
                value={formData.gst}
                onChange={(e) =>
                  setFormData({ ...formData, gst: e.target.value })
                }
                className="w-full px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
                required
              />
            </div>

            <div className="w-1/2 mt-6">
              <select
                name="taxType"
                value={formData.gstType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gstType: e.target.value,
                  })
                }
                className="w-full px-4 py-1.5 bg-[#fff] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#D10024]"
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

export default AddNewWholeSaleProduct;
