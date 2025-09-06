import React, { createContext, useState, useEffect } from "react";

export const WishlistContext = createContext();

const WishlistProvider = (props) => {
  const [wishlist, setWishlist] = useState(() => {
    // Retrieve wishlist from localStorage if it exists, otherwise initialize as an empty array
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (product) => {
    const existingItemIndex = wishlist.findIndex((item) => item.id === product.id);

    if (existingItemIndex !== -1) {
      const updatedWishlist = wishlist.map((item, index) =>
        index === existingItemIndex
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setWishlist(updatedWishlist);
    } else {
      setWishlist([...wishlist, { ...product, quantity: 1 }]);
    }
  };

  const removeFromWishlist = (itemId) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== itemId);
    setWishlist(updatedWishlist);
  };

  const wishlistCount = () => {
    return wishlist.length;
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, wishlistCount, clearWishlist }}
    >
      {props.children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;
