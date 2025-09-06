import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { HiMiniBellAlert } from "react-icons/hi2";
import { NavLink } from "react-router-dom";

const OrderLogin = () => {
  return (
    <div className="w-full flex flex-col md:flex-row w-full">
      {/* Left Side - Form */}
      <div className="md:w-5/12 w-full p-4">
        <div className=" shadow-md rounded-md">
          <form>
            {/* Input Field */}
            <div className="relative mb-4">
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-[#D10024]"
                autoComplete="off"
              />
              <label className="absolute top-2 left-3 text-gray-500 text-sm pointer-events-none transition-all">
                Enter Email/Mobile number
              </label>
            </div>

            {/* Terms */}
            <div className="text-sm text-gray-600 mb-4">
              By continuing, you agree to Flipkart's{" "}
              <NavLink
                to="/pages/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Terms of Use
              </NavLink>
              and
              <NavLink
                to="/pages/privacypolicy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Privacy Policy
              </NavLink>.
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#D10024] text-white px-4 py-2 rounded"
              >
                <span>CONTINUE</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Info */}
      <div className="md:w-7/12 w-full p-4">
        <div className="bg-gray-100  rounded-md">
          <span className="block font-semibold text-lg mb-3">
            Advantages of our secure login
          </span>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-gray-700">
            <CiDeliveryTruck size={30} color="#D10024" />
              <span>Easily Track Orders, Hassle free Returns</span>
            </li>
            <li className="flex items-start gap-2 text-gray-700">
            <HiMiniBellAlert size={30} color="#D10024" />
              <span>Get Relevant Alerts and Recommendations</span>
            </li>
            <li className="flex items-start gap-2 text-gray-700">
              <span className="text-yellow-500"> <FaStar size={30} /> </span>
              <span>Wishlist, Reviews, Ratings and more.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OrderLogin;
