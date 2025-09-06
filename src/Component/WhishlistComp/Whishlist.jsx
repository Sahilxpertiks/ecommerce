import React, { useEffect, useState } from "react";
import Wishlistcard from "./Wishlistcard";
import { NavLink } from "react-router-dom";

const Whishlist = () => {
  const [wishlistData, setWishlistData] = useState([]);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistData(storedWishlist);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {wishlistData >= 0 ? (
        <div className="my-12 flex gap-4  flex-col justify-center items-center ">
          <h2 className="font-bold text-4xl mb-6  text-center">
            Your Wishlist{" "}
          </h2>
          <p> Your wishlist is currently empty.</p>
          <NavLink
            to="/"
            className=" border border-[#D10024] px-4 py-2  hover:text-white hover:bg-[#D10024] rounded-lg "
          >
            Back to shop
          </NavLink>
        </div>
      ) : (
        <>
          <h2 className="font-bold text-4xl mb-6  text-center">
            Your Wishlist{" "}
          </h2>
          <Wishlistcard data={wishlistData} />
        </>
      )}
    </div>
  );
};

export default Whishlist;
