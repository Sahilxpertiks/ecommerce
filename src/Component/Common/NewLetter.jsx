import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaPinterest,
  FaEnvelope,
} from "react-icons/fa";

const Newsletter = () => {
  return (
    <div
      id="newsletter"
      className="py-12 bg-white border-t border-t-gray-200 border-b-4 border-b-red-600 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Heading */}
          <p className="text-lg sm:text-xl mb-4">
            Sign Up for the <strong>NEWSLETTER</strong>
          </p>

          {/* Email Form */}
          <form className="w-full max-w-md flex flex-col sm:flex-row items-stretch sm:items-center mb-6 gap-3 sm:gap-0">
            <input
              className="flex-1 p-3 rounded-2xl sm:rounded-l-2xl sm:rounded-r-none border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
              type="email"
              placeholder="Enter Your Email"
            />
            <button
              type="submit"
              className="bg-red-500 text-white px-5 py-3 rounded-2xl sm:rounded-l-none sm:rounded-r-2xl hover:bg-red-600 flex items-center justify-center"
            >
              <FaEnvelope className="mr-2" /> Subscribe
            </button>
          </form>

          {/* Social Icons */}
          <ul className="flex flex-wrap justify-center gap-4 text-gray-600 text-xl">
            <li className="group border p-2 hover:bg-gray-200">
              <a href="#" className="group-hover:text-red-600">
                <FaFacebook size={20} />
              </a>
            </li>
            <li className="group border p-2 hover:bg-gray-200">
              <a href="#" className="group-hover:text-red-600">
                <FaTwitter size={20} />
              </a>
            </li>
            <li className="group border p-2 hover:bg-gray-200">
              <a href="#" className="group-hover:text-red-600">
                <FaInstagram size={20} />
              </a>
            </li>
            <li className="group border p-2 hover:bg-gray-200">
              <a href="#" className="group-hover:text-red-600">
                <FaPinterest size={20} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
