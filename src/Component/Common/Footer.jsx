import React from "react";
import { BsFillTelephoneFill } from "react-icons/bs";
import { CiMail } from "react-icons/ci";
import {
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaRegCreditCard,
  FaTwitter,
} from "react-icons/fa";
import { IoLocation } from "react-icons/io5";
import { href, NavLink } from "react-router-dom";

const footerData = [
  {
    title: "About Us",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut.",
    links: [
      {
        href:"/",
        icon: <IoLocation size={20} color="#D10024" />,
        text: "1734 Stonecoal Road",
      },
      {
        href:"/",
        icon: <BsFillTelephoneFill size={15} color="#D10024" />,
        text: "+021-95-51-84",
      },
      {href:"/", icon: <CiMail size={20} color="#D10024" />, text: "email@email.com" },
    ],
  },
  {
    title: "Categories",
    links: [
      { text: "Hot deals" },
      { text: "Laptops" },
      { text: "Smartphones" },
      { text: "Cameras" },
      { text: "Accessories" },
    ],
  },
  {
    title: "Information",
    links: [
      { text: "About Us" },
      { text: "Contact Us" },
      { text: "Privacy Policy" },
      { text: "Orders and Returns" },
      { text: "Terms & Conditions" },
    ],
  },

  // {
  //   title: "Social Media",
  //   links: [
  //     { icon: <FaFacebook size={20} /> },
  //     { icon: <FaTwitter size={20} /> },
  //     { icon:  <FaInstagram size={20} /> },
  //     { icon: <FaPinterest size={20} /> },
  //   ],
  // },
];

const paymentIconsOne = [
  <FaCcVisa size={20} color="#99B7BC" />,
  <FaRegCreditCard size={20} color="#99B7BC" />,
  <FaCcPaypal size={20} color="#99B7BC" />,
  <FaCcMastercard size={20} color="#99B7BC" />,
  <FaCcDiscover size={20} color="#99B7BC" />,
  <FaCcAmex size={20} color="#99B7BC" />,
];

const paymentIconstwo = [
  <FaFacebook size={20} color="#99B7BC" />,
  <FaTwitter size={20} color="#99B7BC" />,
  <FaInstagram size={20} color="#99B7BC" />,
  <FaPinterest size={20} color="#99B7BC" />,
];
const Footer = () => {
  return (
    <footer className=" ">
      {/* Top Footer */}
      <div className="bg-[#15161D] text-[#B9BABC] py-10 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            {footerData.map((section, index) => (
              <div key={index} className="w-full md:w-1/4 px-4 mb-8 md:mb-0">
                <h3 className="text-xl text-[#fff] font-semibold mb-4">
                  {section.title}
                </h3>
                {section.content && (
                  <p className="mb-4 text-lg">{section.content}</p>
                )}
                <ul className="space-y-2 text-lg">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <NavLink
                        to={link.href}
                        className="flex gap-2  items-center hover:text-red-600"
                      >
                        {link.icon}
                        {link.text}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className=" w-full sm:w-1/4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-start justify-start w-full">
                {/* Heading */}
                <p className="text-lg sm:text-xl mb-4 text-[#fff]">
                  Sign Up for the <strong>NEWSLETTER</strong>
                </p>

                {/* Email Form */}
                <form className="w-full flex flex-col  gap-4   mb-6 ">
                  <input
                    className="w-full sm:flex-1 p-3 rounded-lg   border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                    type="email"
                    placeholder="Enter Your Email"
                  />
                  <button
                    type="submit"
                    className="w-[70%]  bg-red-600 text-white px-5 py-3 rounded-lg   hover:bg-red-700 flex items-center justify-center"
                  >
                    <FaEnvelope className="mr-2" /> Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#1E1F29] text-[#fff] py-4 ">
        <div className="container mx-auto px-4">
          <div className="flex  items-center justify-between text-center">
            <ul className="flex space-x-4 text-xl ">
              {paymentIconsOne.map((icon, index) => (
                <li key={index}>
                  <a href="#">{icon}</a>
                </li>
              ))}
            </ul>
            <span className="text-sm text-gray-600 ">
              © {new Date().getFullYear()} All rights reserved
            </span>
            <ul className="flex space-x-4 text-xl ">
              {paymentIconstwo.map((icon, index) => (
                <li key={index}>
                  <a href="#">{icon}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
