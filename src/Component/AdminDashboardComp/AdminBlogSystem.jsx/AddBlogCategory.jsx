import React, { useState } from "react";
import Inputfilled from "../../InputFilledComp/Inputfilled";


const AddBlogCategory = () => {
  const fields = [
    {
      label: "Blog Title",
      name: "Blog Title",
      placeholder: "Enter Blog Title",
      required: true,
    },
  ];
  const handleInputChange = () => {
    console.log("Current Form Values:", );
  };

  const handleSubmit = () => {
    console.log("datatata");
  };

  return (
    <div>
      <div className="w-[70%] bg-white  shadow-md rounded-md  border  mx-auto">
        <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
          <h5 className="text-lg font-semibold">Blog Category Information</h5>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 px-4 py-3">
            <Inputfilled
              data={fields}
              onChange={handleInputChange}
              width="w-[100%]"
            />
          </div>

          <div className="text-right  px-4 pb-4">
            <button
              type="submit"
              className="bg-[#D10024] text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlogCategory;
