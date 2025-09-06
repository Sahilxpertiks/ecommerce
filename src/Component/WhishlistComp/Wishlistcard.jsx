import React, { useEffect, useState } from "react";
import { FaExchangeAlt, FaEye, FaHeart } from "react-icons/fa";
import { IoIosCart } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Wishlistcard = ({ data }) => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsToShow = 4;
  const navigate = useNavigate();

  const handleCardClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + itemsToShow) % data.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - itemsToShow + data.length) % data.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [data.length]);

  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if item already exists
    const exists = cart.find((item) => item.id === product.id);
    if (!exists) {
      cart.push({ ...product, quantity: 1 });
    } else {
      // If already in cart, increase quantity
      cart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.title} added to cart!`);
  };


  const [wishlist, setWishlist] = useState([]);
console.log(wishlist, "wishlist")
  // const isWishlisted = wishlist.some((item) => item.id === product?.id);
  // console.log(isWishlisted, "isWishlisted", wishlist);
  const handleToggleWishlist = (product) => {
    let updatedWishlist = [...wishlist];
    const exists = updatedWishlist.find((item) => item.id === product.id);

    if (exists) {
      updatedWishlist = updatedWishlist.filter(
        (item) => item.id !== product.id
      );
    } else {
      updatedWishlist.push(product);
    }

    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };
  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(storedWishlist);
  }, []);

  return (
    <div className="  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((product, index) => {
          const isWishlisted = wishlist.some((item) => item.id === product.id);

        return(

        <div
          key={`${product.id}-${index}`}
          className="mb-20 relative group cursor-pointer"
          onClick={() => handleCardClick(product)}
        >
          <div className="relative bg-white overflow-hidden border border-gray-200 shadow group-hover:shadow-xl transition group-hover:border-red-500">
            <div className="relative p-4">
              <img
                src={product.img || "https://placehold.co/400x300"}
                alt={product.title}
                className="w-full h-48 object-contain mx-auto"
              />
              {product.label && (
                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  {product.label}
                </span>
              )}
              {product.discount && (
                <span className="absolute top-2 right-2 border border-red-500 text-red-500 text-xs font-semibold px-2 py-1 rounded">
                  {product.discount}
                </span>
              )}
            </div>

            <div className="px-4 pb-4 text-center">
              <p className="text-xs text-gray-500">{product.category}</p>
              <h3 className="font-semibold text-sm mb-1">{product.title}</h3>
              <div className="text-red-600 font-bold text-lg">
                {product.price}
                <span className="line-through text-gray-400 text-sm ml-2">
                  {product.oldPrice}
                </span>
              </div>
              <div className="text-yellow-400 mt-1">
                {"★".repeat(product.rating)}
                {"☆".repeat(5 - product.rating)}
              </div>
              <div
                className="flex justify-center space-x-3"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Wishlist Button */}
                <div className="relative">
                <button
                      tabIndex={-1}
                      onClick={() => handleToggleWishlist(product)}
                      className={`peer p-2 rounded hover:rounded-full hover:bg-red-500 ${
                        isWishlisted ? "text-red-500" : "text-gray-700"
                      } hover:text-white transition-colors`}
                      aria-label="Add to wishlist"
                    >
                      <FaHeart size={18} />
                    </button>
                  <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                  {isWishlisted
                        ? "remove from wishlist"
                        : "add to wishlist"}
                  </span>
                </div>

                {/* Quick View Button */}
                <div className="relative">
                  <button
                    tabIndex={-1}
                    className="peer p-2 rounded hover:rounded-full hover:bg-green-500 text-gray-700 hover:text-white transition-colors"
                    aria-label="Quick view"
                  >
                    <FaEye size={18} />
                  </button>
                  <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 peer-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none transition-opacity">
                    quick view
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hover add to cart */}
          <div className="absolute left-0 -bottom-16 w-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
            <div
              className="w-[97%] m-auto bg-black p-3 flex justify-center"
              onClick={() => handleAddToCart(product)}
            >
              <button className="group/button flex items-center rounded-3xl text-white p-2 bg-[#EF233C] transition-all duration-300 hover:bg-white hover:text-[#EF233C]">
                <span className="inline-block w-0 overflow-hidden transition-all duration-300 group-hover/button:w-5 mr-2 text-white group-hover/button:text-[#EF233C]">
                  <IoIosCart size={20} />
                </span>
                <span>ADD TO CART</span>
              </button>
            </div>
          </div>
        </div>
      )})}
    </div>
  );
};

export default Wishlistcard;
