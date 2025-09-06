import React, { useEffect, useRef, useState } from "react";
import { CiMail } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { MdModeEdit, MdOutlinePhone } from "react-icons/md";
import { PiLink } from "react-icons/pi";
import { Country, State } from "country-state-city";

const AdminUserDetails = ({ back, user, handleImageChange }) => {
  const skillsData = [
    { skill: "Junior", progress: 30 },
    { skill: "UX Researcher", progress: 80 },
    { skill: "Wordpress", progress: 90 },
    { skill: "HTML", progress: 30 },
    { skill: "Graphic Design", progress: 95 },
    { skill: "Code Style", progress: 75 },
  ];

  return (
    <div>
      <div className="flex gap-6 justify-between items-start">
        <div className="w-[25%] flex gap-12  flex-col justify-center items-center">
          <div
            className={`  border text-[rgb(91,107,121)] rounded-lg p-4 card-body relative `}
          >
            <div className="text-center mt-3">
              <div className="px-3 py-3   relative  ">
                {/* Profile Image */}

                <img
                  src={
                    user?.image
                      ? `http://localhost:5001${user?.image}`
                      : "https://placehold.co/100x100"
                  }
                  // src={userData?.image ? `${URL}${userData?.image}` : "https://placehold.co/100x100"}
                  className="m-auto w-[150px] h-[150px] border  rounded-full object-cover "
                  aria-hidden="true"
                  alt="Profile"
                />
              </div>

              <h5 className="mb-0 capitalize">
                {user.firstName} {user.lastName}
              </h5>
              <p className="text-muted text-sm capitalize">{user.role}</p>
              <hr className={`my-4 `} />
              <div
                className={`grid grid-cols-12 gap-0 divide-x rtl:divide-x-reverse divide-inherit divide-theme-border dark:divide-themedark-border`}
              >
                <div className="col-span-4">
                  <h5 className="mb-0">45</h5>
                  <small className="text-muted">Age</small>
                </div>
                <div className="col-span-4">
                  <h5 className="mb-0">86%</h5>
                  <small className="text-muted">Progress</small>
                </div>
                <div className="col-span-4">
                  <h5 className="mb-0">7634</h5>
                  <small className="text-muted">Visits</small>
                </div>
              </div>
              <hr className={`my-4 `} />
              <div className="inline-flex items-center gap-3 w-full mb-3">
                <CiMail />
                <p className="mb-0">{user.email}</p>
              </div>
              <div className="inline-flex items-center gap-3 w-full mb-3">
                <MdOutlinePhone />
                <p className="mb-0">{user.phone}</p>
              </div>
              <div className="inline-flex items-center gap-3 w-full mb-3">
                <IoLocationOutline />
                <p className="mb-0">{user.city}</p>
              </div>
              <div className="inline-flex items-center gap-3 w-full">
                <PiLink />
                <a href="#" className="text-primary-500">
                  <p className="mb-0 text-blue-500">https://anshan.dh.url</p>
                </a>
              </div>
            </div>
          </div>
         
        </div>
        <div className="w-[75%] flex flex-col justify-center items-center">
          <div className={` border text-[rgb(91,107,121)] rounded-lg p `}>
            <div className={`border-b flex justify-between items-center  `}>
              <h5 className="font-semibold text-xl py-3 px-6 ">About me</h5>
               <button
          onClick={back}
          className="bg-[#D10024] text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Back
        </button>
            </div>
            <div className="py-6 px-6">
              <p className="mb-0">
                Hello, I’m {user.name}, a Creative Graphic Designer &amp; User
                Experience Designer based in Website. I create digital products
                to make the digital space more beautiful and usable. Morbid
                accusant ipsum. Nam nec tellus at.
              </p>
            </div>
          </div>
          <div
            className={` w-full my-12 text-[rgb(91,107,121)] border rounded-lg `}
          >
            <h2 className={`text-semibold border-b py-3 px-4`}>
              Personal Details
            </h2>

            {/* <div className="flex flex-wrap py-3 px-3 justify-center items-center"> */}
            <div className="p-4 grid grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-600">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={user.firstName}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-gray-600">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={user.lastName}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-gray-600">Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div className="relative">
                <label className="block text-gray-600">Phone Number</label>
                <div className="flex ">
                  <div className="w-[40%]  " >
                    <input
                      type="text"
                      value={user.phoneCC}
                      className=" p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-1 focus:ring-[rgb(34,197,94)] focus:border-[rgb(34,197,94)]  w-[100%] p-2 border border-gray-300 rounded  "
                      placeholder="Code"
                    />
                  </div>
                  <input
                    type="text"
                    name="phoneNumber"
                    value={user.phone}
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
              </div>
              <div className="">
                <label className="block text-sm font-bold mb-1">
                  WhatsApp Number
                </label>
                <div className="relative flex items-center  inner-input-field-dashboard">
                  <div className=" w-1/3" >
                    <input
                      type="text"
                      value={user.whatsAppCC}
                      className="w-full p-2 border border-gray-300 rounded cursor-pointer"
                      placeholder=" Code"
                    />
                  </div>

                  <input
                    className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-[#42CE76]"
                    placeholder={
                      user?.whatsAppNumber === null ? "Whatsapp" : "Whatsapp"
                    }
                    value={user?.whatsAppNumber}
                    name="whatsAppNumber"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-600">Gender</label>

                <input
                  className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-[#42CE76]"
                  value={user?.gender}
                  name="gender"
                />
               
              </div>

              {/* <div>
                                <label className="block text-gray-600">Status</label>

                                <CustomDropdown
                                    placeholder="Select a Status"
                                    selectedValue={user.status}
                                    name="status"
                                   
                                />
                            </div> */}
            </div>
            {/* </div> */}
          </div>

          <div
            className={`my-12 w-full text-[rgb(91,107,121)] border rounded-lg `}
          >
            <h2 className={`text-semibold border-b py-3 px-4 `}>
              Contact Details
            </h2>
            <div className="p-4 grid grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-600">
                  Flat/Appartment/Suite No.
                </label>
                <input
                  type="text"
                  name="flat"
                  value={user.flat}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-gray-600">Street</label>
                <input
                  type="text"
                  name="street"
                  value={user.street}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-gray-600">City</label>
                <input
                  type="text"
                  name="city"
                  value={user.city}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-gray-600">Country</label>

                <div className="  relative mb-4">
                  <input
                    type="text"
                    value={user.country}
                    className="w-full p-2 border border-gray-300 rounded mt-1 cursor-pointer"
                    placeholder="Select Country"
                  />
                </div>
              </div>

              <div className="w-full relative ">
                <label className="block text-sm font-bold mb-1">State</label>
                <input
                  type="text"
                  value={user.state}
                  className="w-full p-2 border border-gray-300 rounded mt-1 cursor-pointer"
                  placeholder="Select State"
                />
              </div>
              <div>
                <label className="block text-gray-600">
                  Zip Code/Postal Code
                </label>
                <input
                  type="text"
                  name="zipcode"
                  value={user.zipcode}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>
          </div>
          {/* <PersonalDetails user={user}  /> */}
        </div>
      </div>
    </div>
  );
};

export default AdminUserDetails;
