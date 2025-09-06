import React, { useEffect, useState } from "react";

const CartCard = ({ products, onRemove }) => {
  const [cartItems, setCartItems] = useState([]);

  // Update cartItems when products change
  useEffect(() => {
    if (products && products.length > 0) {
      const initializedItems = products.map((product) => ({
        ...product,
        quantity: 1,
        totalPrice: product.discountedPrice,
      }));
      setCartItems(initializedItems);
    }
  }, [products]);

  const handleIncrement = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
              totalPrice: (item.quantity + 1) * item.discountedPrice,
            }
          : item
      )
    );
  };

  const handleDecrement = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
              totalPrice: (item.quantity - 1) * item.discountedPrice,
            }
          : item
      )
    );
  };


  

  return (
    <div className="space-y-6 ">
      {cartItems.map((product) => (
        <div
          key={product.id}
          className="bg-white   flex flex-col md:flex-row gap-4 border rounded-lg p-4 shadow-sm"
        >
          {/* Image */}
          <a href="#">
            <img
              src={product.image}
              alt={product.title}
              className="w-28 h-28 object-contain"
            />
          </a>

          {/* Product Details */}
          <div className="flex flex-col justify-between flex-grow">
            <div>
              <a
                href="#"
                className="font-semibold text-sm text-[#000] hover:underline block"
              >
                {product.title}
              </a>
              <p className="text-sm text-gray-600 mt-1">{product.subtitle}</p>
              <p className="text-sm text-gray-500 mt-1">
                Seller: {product.unit}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-gray-400 line-through text-sm">
                  {product.oldPrice }
                </span>
                <span className="text-red-600 font-semibold text-md">
                  {product.price}
                </span>
                {product.less ? (
                  <span className="text-green-600 text-sm font-medium">
                    {product.less} Off
                  </span>
                ) : (
                  <></>
                )}
              </div>
              <p className="text-sm text-green-700 mt-1">
                {product.offers} offers available
              </p>
            </div>

            {/* Delivery Info */}
            <div className="text-sm text-gray-700 mt-2">
              Delivery by{" "}
              <span className="font-medium">
                {product.deliveryDate} 12-June
              </span>{" "}
              | ₹ 20
              {product.deliveryCharge}
            </div>
          </div>

          {/* Quantity Controls + Actions */}
          <div className="flex flex-col items-center justify-between">
            {/* Quantity Controls */}
            <div className="flex items-center border rounded">
              <button
                onClick={() => handleDecrement(product.id)}
                className="px-2 py-1 text-gray-700"
              >
                –
              </button>
              <input
                type="text"
                value={product.quantity}
                readOnly
                className="w-10 text-center border-x outline-none"
              />
              <button
                onClick={() => handleIncrement(product.id)}
                className="px-2 py-1 text-gray-700"
              >
                +
              </button>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-2 text-blue-600 cursor-pointer text-sm">
              <span
                onClick={() => onRemove(product.id)}
                className="text-red-600"
              >
                Remove
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartCard;
