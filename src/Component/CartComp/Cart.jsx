import React, { useEffect, useState } from "react";
import CartCard from "./CartCard";
import PriceDetails from "./Price";
import { NavLink } from "react-router-dom";

const Cart = () => {
  const [cartData, setCartData] = useState([]);
  console.log(cartData, "cartData");
  const products = [
    {
      id: 1,
      title:
        "Bevzilla Instant Coffee Gift Box of 24 Assorted Coffee Sachets & Frother Instant Coffee",
      subtitle:
        "24 x 2 g, Vanilla, Hazelnut, Butterscotch, Unflavoured Flavoured",
      seller: "BEVZILLAPvtLtd",
      originalPrice: 799,
      discountedPrice: 289,
      discountPercent: 63,
      offers: 5,
      image:
        "https://rukminim2.flixcart.com/image/224/224/xif0q/coffee/6/0/u/48-instant-coffee-gift-box-of-24-assorted-coffee-sachets-frother-original-imah96jagdp2ycxf.jpeg?q=90",
      deliveryDate: "Mon May 26",
      deliveryCharge: 40,
    },
    {
      id: 2,
      title:
        "Bevzilla Instant Coffee Gift Box of 24 Assorted Coffee Sachets & Frother Instant Coffee",
      subtitle:
        "24 x 2 g, Vanilla, Hazelnut, Butterscotch, Unflavoured Flavoured",
      seller: "BEVZILLAPvtLtd",
      originalPrice: 799,
      discountedPrice: 289,
      discountPercent: 63,
      offers: 5,
      image:
        "https://rukminim2.flixcart.com/image/224/224/xif0q/coffee/6/0/u/48-instant-coffee-gift-box-of-24-assorted-coffee-sachets-frother-original-imah96jagdp2ycxf.jpeg?q=90",
      deliveryDate: "Mon May 26",
      deliveryCharge: 40,
    },
  ];

  // useEffect(() => {
  //   // Fetch cards data
  //   fetch("src/Component/CartComp/Cart.json")
  //     .then((res) => res.json())
  //     .then((data) => setCartData(data))
  //     .catch((err) => console.error("Error loading cards data:", err));

  // }, []);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartData(storedCart);
  }, []);

  const handleRemove = (id) => {
    const updatedItems = cartData.filter((item) => item.id !== id);
    setCartData(updatedItems);
    localStorage.setItem("cart", JSON.stringify(updatedItems));
  };
  console.log(handleRemove, "handleRemove");
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="bg-white mb-4 flex flex-col md:flex-row justify-between items-center gap-4 border p-4 rounded-md shadow-sm">
        {/* Left Section */}
        <div>
          <div className="text-sm font-medium text-gray-800">
            From Saved Addresses
          </div>
        </div>

        {/* Right Section */}
        <div>
          <NavLink
            to="/saved-address"
            className="px-4 py-2 bg-[#D10024] text-white text-sm rounded hover:bg-black hover:text-[#D10024] transition"
          >
            Enter Delivery Pincode
          </NavLink>
        </div>
      </div>
      {cartData.length > 0 ? (
        <div className="w-[100%] flex gap-4  justify-between items-start">
          <div className="w-[75%]">
            <CartCard products={cartData} onRemove={handleRemove} />
          </div>
          <div className="w-[25%]">
            <PriceDetails data={cartData} />

            <div className="flex justify-center">
              <form method="post" action="">
                <input type="hidden" name="domain" value="physical" />
                <NavLink
                  to="/order-summary"
                  className="bg-[#D10024] hover:bg-black hover:text-[#D10024] text-white font-semibold py-2 px-6 rounded"
                >
                  <span>Place Order</span>
                </NavLink>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className=" flex flex-col justify-center items-center">
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-download-in-svg-png-gif-file-formats--shopping-ecommerce-simple-error-state-pack-user-interface-illustrations-6024626.png"
            alt="cart"
          />
          <p className="text-xl mb-4 ">Your cart is empty</p>
          <NavLink
            to="/"
            className="border border-[#D10024] px-4 py-2  hover:text-white hover:bg-[#D10024] rounded-lg focus:outline-none"
          >
            Shop Now
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Cart;
