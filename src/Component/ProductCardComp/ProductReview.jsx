import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const ratingsData = [
  { id: 1, label: "Quality", name: "ratings[1]" },
  { id: 2, label: "Value", name: "ratings[2]" },
  { id: 3, label: "Price", name: "ratings[3]" },
];

const ProductReview = () => {
  const [formData, setFormData] = useState({
    nickname: "",
    summary: "",
    detail: "",
    ratings: {},
  });

  const handleRatingChange = (categoryId, value) => {
    setFormData((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [categoryId]: value },
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // Add validation/submission logic
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 max-w-6xl mx-auto shadow rounded"
    >
      <fieldset className="mb-6  p-4 rounded">
        <legend className="text-lg font-semibold">
          You're reviewing: <strong>Wool Fleece Suit Moss Green</strong>
        </legend>

        <div className="mt-6">
          <h3 className="font-medium mb-2">Your Rating</h3>
          {ratingsData.map((item, idx) => (
            <div key={idx} className="mb-6 flex gap-2">
              <label className="block font-medium mb-1">{item.label} : </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => handleRatingChange(item.id, star)}
                    className="cursor-pointer text-2xl transition-colors"
                  >
                    <FaStar
                      color={
                        formData.ratings[item.id] >= star ? "#FF5501" : "#ccc"
                      }
                    />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label htmlFor="nickname" className="block font-medium mb-1">
              Nickname
            </label>
            <input
              type="text"
              id="nickname"
              name="nickname"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              value={formData.nickname}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="flex-1">
            <label htmlFor="summary" className="block font-medium mb-1">
              Summary
            </label>
            <input
              type="text"
              id="summary"
              name="summary"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              value={formData.summary}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="detail" className="block font-medium mb-1">
            Review
          </label>
          <textarea
            id="detail"
            name="detail"
            rows="3"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
            value={formData.detail}
            onChange={handleInputChange}
            required
          />
        </div>

        <button
          type="submit"
          className="hover:bg-black hover:text-[#D10024] px-4 py-2 rounded bg-[#D10024] text-white"
        >
          Submit Review
        </button>
      </fieldset>
    </form>
  );
};

export default ProductReview;
