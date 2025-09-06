import React, { useContext, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { BiDollar } from "react-icons/bi";
import { CiHeart, CiMail } from "react-icons/ci";
import { FaUserAlt } from "react-icons/fa";
import { IoIosCart } from "react-icons/io";
import { MdOutlineLocalPhone, MdOutlineLocationOn } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { GiWorld } from "react-icons/gi";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Redux/slices/authSlice";
import useSignOut from "react-auth-kit/hooks/useSignOut";

const Header = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  console.log(user, "user");
  const authHeader = useAuthHeader();
  const { cartCount } = useContext(CartContext);
  const cartItems = cartCount();
 const signOut = useSignOut()

  const { wishlistCount } = useContext(WishlistContext);
  const WhishlistItems = wishlistCount();
  console.log(WhishlistItems, "WhishlistItems");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Track scroll position
  const [scrolled, setScrolled] = useState(false);
  const handleLogout = () => {
    signOut();
    dispatch(logout());
  };
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const data = [
    { to: "/", label: "Home" },
    { to: "/hot-deals", label: "Hot Deals" },
    { to: "/categories", label: "Categories" },
    { to: "/laptop", label: "Laptops" },
    { to: "/smartphones", label: "Smartphones" },
    { to: "/cameras", label: "Cameras" },
    { to: "/accessories", label: "Accessories" },
  ];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Wrapping all headers in fixed container when scrolled */}
      <div
        className={`w-full z-50 ${
          scrolled ? "fixed top-0 left-0" : "relative"
        }`}
      >
        {/* Top Header */}
        <AnimatePresence>
          {!scrolled && (
            <motion.div
              initial={{ opacity: 1, height: "auto" }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0, transition: { duration: 0.3 } }}
              className="bg-gray-900 text-white text-sm py-3 px-4"
            >
              <div className="px-14 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0 relative">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center gap-2 hover:text-[#D10024] cursor-pointer">
                    <MdOutlineLocalPhone size={20} color="#D10024" />{" "}
                    +021-95-51-84
                  </span>
                  <span className="flex items-center gap-2 hover:text-[#D10024] cursor-pointer">
                    <CiMail size={20} color="#D10024" /> email@email.com
                  </span>
                  <span className="flex items-center gap-2 hover:text-[#D10024] cursor-pointer">
                    <GiWorld size={20} color="#D10024" /> 1734 Stonecoal Road
                  </span>
                </div>

                <div
                  className="flex items-center space-x-4 relative"
                  ref={dropdownRef}
                >
                  {/* <span className="flex items-center gap-2 hover:text-[#D10024]">
                    <BiDollar size={20} color="#D10024" /> USD
                  </span> */}

                  {user ? (
                    <>
                      <button
                        onClick={toggleDropdown}
                        className="flex items-center gap-2 hover:text-[#D10024] focus:outline-none"
                      >
                        <FaUserAlt size={15} color="#D10024" /> My Account
                      </button>

                      {isDropdownOpen && (
                        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-md z-10">
                          <ul className="text-sm text-gray-700">
                            <NavLink
                              to="/edit-profile"
                              onClick={() => setIsDropdownOpen(false)}
                            >
                              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                Edit Profile
                              </li>
                            </NavLink>
                            <NavLink
                              to="/saved-address"
                              onClick={() => setIsDropdownOpen(false)}
                            >
                              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                Saved Address
                              </li>
                            </NavLink>
                            <NavLink
                              to="/order"
                              onClick={() => setIsDropdownOpen(false)}
                            >
                              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                Orders
                              </li>
                            </NavLink>
                            <li
                              onClick={handleLogout}
                              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            >
                              Log out
                            </li>
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to="/signin"
                      className="bg-[#D10024] rounded px-2 py-1 flex items-center gap-2 hover:text-[#111827] hover:bg-[#fff] focus:outline-none"
                    >
                      Sign in
                    </NavLink>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Middle Header */}
        <div
          initial={false}
          animate={{
            position: scrolled ? "fixed" : "relative",
            top: scrolled ? 0 : 0,
            left: scrolled ? 0 : 0,
            width: scrolled ? "100%" : "auto",
            zIndex: scrolled ? 1001 : "auto",
            boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.3)" : "none",
          }}
          transition={{ duration: 0.5 }}
          className={`bg-black text-white py-6 ${scrolled ? "px-14" : ""}`}
          style={{ maxWidth: "100vw" }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Logo */}
            <NavLink to="/" className="text-4xl font-bold text-white">
              Electro<span className="text-[#D10024] ">.</span>
            </NavLink>

            {/* Search Bar */}
            <div className="w-full max-w-xl">
              <div className="flex rounded-full overflow-hidden">
                <select className="bg-white text-gray-500 px-3 py-2 border-r outline-none text-sm">
                  <option className="p-2">All Categories</option>
                  <option>Laptops</option>
                  <option>Smartphones</option>
                </select>
                <input
                  type="text"
                  placeholder="Search here"
                  className="flex-grow px-4 py-2 text-black"
                />
                <button className="bg-[#D10024] text-white px-5 font-semibold">
                  Search
                </button>
              </div>
            </div>

            {/* Icons */}
            <div className="flex justify-center items-center space-x-8">
              <NavLink
                to="/wishlist"
                className="relative flex flex-col justify-center items-center"
              >
                {WhishlistItems > 0 && ( // Show notification badge if cartItems > 0
                  <span className="absolute -top-2 -right-1 bg-[#D10024] text-xs px-[7px] py-[2px] rounded-full">
                    {WhishlistItems}
                  </span>
                )}

                <CiHeart size={30} />
                <span className="text-sm"> Wishlist</span>
              </NavLink>
              <NavLink
                to="/cart"
                className="relative flex flex-col justify-center items-center"
              >
                {cartItems > 0 && ( // Show notification badge if cartItems > 0
                  <span className="absolute top-[-10px] right-0 -mt-1 -mr-4 bg-[#D10024] text-white text-xs font-semibold rounded-full px-2 py-1">
                    {cartItems}
                  </span>
                )}
                <IoIosCart size={30} />
                <span className="text-sm"> Cart</span>
              </NavLink>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}

        <nav
          initial={false}
          animate={{
            position: scrolled ? "fixed" : "relative",
            top: scrolled ? 96 : "auto", // 96px = height of middle header (py-6 + content height)
            left: scrolled ? 0 : "auto",
            width: scrolled ? "100%" : "auto",
            zIndex: scrolled ? 1000 : "auto",
            boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.3)" : "none",
          }}
          transition={{ duration: 0.3 }}
          className="bg-white shadow border-t-[3px] border-[#D10024]"
          style={{ maxWidth: "100vw" }}
        >
          <div className="max-w-7xl mx-auto flex space-x-6 px-14 py-4 overflow-x-auto">
            {data.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? "text-red-600 underline underline-offset-4 font-bold"
                    : "hover:text-red-600 hover:underline underline-offset-4"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>

      {/* Spacer div so content doesn't jump */}
      {scrolled && <div style={{ height: "150px" }} />}
    </>
  );
};

export default Header;
