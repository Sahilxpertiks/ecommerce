import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "../AdminNavbar";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

const AdminLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const pathSegments = location.pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.replace(/-/g, " "));

  return (
    <div className="h-screen bg-[#F0F3F5] flex">
      {/* Sidebar */}
      <div
        className={`bg-white border-r shadow h-screen fixed left-0 top-0 overflow-y-auto transition-all duration-300
        ${isSidebarOpen ? "w-[19%]" : "w-0"} 
        `}
      >
        {isSidebarOpen && <AdminSidebar />}
      </div>

      {/* Main Content */}
      <div
        className={`flex flex-col h-screen transition-all duration-300
        ${isSidebarOpen ? "ml-[19%] w-[81%]" : "ml-0 w-full"}
        `}
      >
        {/* Header */}
        <div className="bg-white shadow-lg flex justify-between items-center px-4 py-2 sticky top-0 z-10">
          {/* Hamburger */}
          <button
            onClick={toggleSidebar}
            className="text-xl text-gray-600 hover:text-gray-800 focus:outline-none"
          >
            {isSidebarOpen ? <RxHamburgerMenu /> : <IoMdClose />}
          </button>

          <AdminNavbar />
        </div>

  {/* Breadcrumb */}
        {/* <div className="px-4 py-2 text-sm flex flex-wrap items-center space-x-1 capitalize text-gray-500">
          {pathSegments.map((segment, index) => {
            const isLast = index === pathSegments.length - 1;
            const title = segment.charAt(0).toUpperCase() + segment.slice(1);

            return (
              <span
                key={index}
                className={isLast ? "text-[#000] font-semibold" : ""}
              >
                {title}
                {!isLast && <span className="mx-1 text-gray-400">{">"}</span>}
              </span>
            );
          })}
        </div> */}
        {/* Scrollable Content */}
        <div className="p-4 flex-1 overflow-y-auto bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
