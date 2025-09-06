import React from "react";
import { FaSearch, FaFileCsv, FaDownload, FaCog } from "react-icons/fa";
import { HiOutlineBell } from "react-icons/hi2";
import { NavLink } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <header className=" w-full px-4 py-1 ">
      <div className=" w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 flex-wrap">
        {/* Left Section - Search Bar */}
        <div className="w-full lg:w-[20%] md:w-[10%]  hidden md:flex relative">
          <input
            type="text"
            placeholder="Search here..."
            className="rounded-full w-full px-4 py-1 pl-10 text-sm bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D10024] transition-all"
          />
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#D10024]">
            <FaSearch />
          </span>
        </div>

        {/* Right Section - Buttons and Icons */}
        <div className="flex items-center gap-1 flex-wrap w-full   lg:w-[78.3%] justify-between ">
          {/* Export Button */}
          <NavLink to="/admin/dashboard" className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-1 rounded-full hover:bg-[#D10024] hover:text-white transition">
           Dashboard
          </NavLink>
<NavLink to="/admin/orders/sales-order" className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-1 rounded-full hover:bg-[#D10024] hover:text-white transition">
           Orders
          </NavLink>
<NavLink to="/admin/deliveryBoys/create" className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-1 rounded-full hover:bg-[#D10024] hover:text-white transition">
           Delivery
          </NavLink>
          <NavLink to="/admin/dashboard" className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-1 rounded-full hover:bg-[#D10024] hover:text-white transition">
           Earning
          </NavLink>
          <NavLink to="/admin/products/product-reviews" className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-1 rounded-full hover:bg-[#D10024] hover:text-white transition">
           Reviews
          </NavLink>

          {/* Download Button */}
          <NavLink  to="/admin/dashboard" className="flex items-center gap-2 text-sm border border-gray-300 px-4 py-1 rounded-full hover:bg-[#D10024] hover:text-white transition">
            Download
          </NavLink>

          {/* Settings Cog Icon */}
          <div className="w-8 h-8 rounded-full bg-white border flex items-center justify-center hover:bg-[#D10024]/10 transition-all">
            <FaCog className="text-gray-600 animate-spin-slow" />
          </div>

          {/* Notification Bell */}
          <div className="relative w-8 h-8 rounded-full bg-white border flex items-center justify-center hover:bg-[#D10024]/10 transition-all">
            <HiOutlineBell className="text-gray-600 text-xl" />
            {/* Ping animation */}
            <span className="absolute -top-1 -right-1 bg-[#D10024] text-white text-xs w-4 h-4 flex items-center justify-center rounded-full animate-ping-slow z-10">
              1
            </span>
            {/* Static Badge */}
            <span className="absolute -top-1 -right-1 bg-[#D10024] text-white text-xs w-4 h-4 flex items-center justify-center rounded-full z-20">
              1
            </span>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-2 cursor-pointer">
            
            <div className="text-sm hidden md:block">
              <div className="font-semibold text-gray-800">Steve Rogers</div>
              <div className="text-gray-400 text-end text-xs">Super Admin</div>
            </div>
            <img
              src="https://placehold.co/50x50"
              alt="User"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
