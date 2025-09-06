import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const OrderSummary = () => {
  const [ratings, setRatings] = useState({});

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      image: "https://themewagon.github.io/electro/img/product09.png",
      seller: "ElectroMart",
      price: 1500,
      discountPrice: 999,
      quantity: 1,
      delivery: "Free delivery by Tue, 21 May",
    },
    {
      id: 2,
      name: "Bluetooth Speaker",
      image: "https://themewagon.github.io/electro/img/product07.png",
      seller: "SoundShop",
      price: 2500,
      discountPrice: 1999,
      quantity: 1,
      delivery: "Free delivery by Wed, 22 May",
    },
  ];

  const handleRating = (productId, star) => {
    setRatings((prev) => ({
      ...prev,
      [productId]: star,
    }));
  };

  return (
    <div className="my-12 max-w-4xl mx-auto p-6 bg-white rounded-lg ">
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>

      {/* Product List */}
      {products.map((product) => (
        <div
          key={product.id}
          className="flex border-b py-4 gap-4 items-start justify-between"
        >
          <div className="flex gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-500">Seller: {product.seller}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-red-600 font-bold">
                  ₹{product.discountPrice}
                </span>
                <span className="line-through text-gray-500 text-sm">
                  ₹{product.price}
                </span>
                <span className="text-green-600 text-sm font-semibold">
                  {Math.round(
                    ((product.price - product.discountPrice) / product.price) * 100
                  )}
                  % off
                </span>
              </div>
              <p className="text-sm mt-1 text-gray-600">
                Qty: {product.quantity}
              </p>
              <p className="text-sm text-green-600 mt-1">{product.delivery}</p>
            </div>
          </div>

          {/* Star Rating */}
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                size={20}
                className={`cursor-pointer ${
                  ratings[product.id] >= star ? "text-yellow-400" : "text-gray-300"
                }`}
                onClick={() => handleRating(product.id, star)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderSummary;
