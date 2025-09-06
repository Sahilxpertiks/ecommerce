import React, { useState } from "react";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import ImageUpload from "../../InputFilledComp/ImageUpload";
import DropDown from "../../InputFilledComp/DropDown";
import TextArea from "../../InputFilledComp/TextArea";

const AddNewBlog = () => {
  const [textAreas, setTextAreas] = useState([
    { label: "Description", placeholder: "Enter description", value: "" },
  ]);

  const handleChange = (index, value) => {
    const updated = [...textAreas];
    updated[index].value = value;
    setTextAreas(updated);
  };
  //Input field
  const fields = [
    {
      label: "Blog Title",
      name: "Blog Title",
      placeholder: "Enter Blog Title",
      required: true,
    },
  ];
   const fields2 = [
    {
      label: " Slug",
      name: "Slug",
      placeholder: "Enter Slug",
      required: true,
    },
  ];
   const fields3 = [
    {
      label: "Meta Title",
      name: "Meta Title",
      placeholder: "Enter Meta Title",
      required: true,
    },
  ];
   const fields4 = [
    {
      label: "Meta Keywords",
      name: "Meta Keywords",
      placeholder: "Enter Meta Keywords",
      required: true,
    },
  ];
   const handleInputChange = (values) => {
    console.log("Current Form Values:", values);
  };

  const uploadsOne = [
    {
      label: "Banner (1300x650)",
      name: "Banner",
    },
  ];
   const uploadsTwo = [
    {
      label: "Meta Image (200x200)",
      name: "Meta Image",
    },
  ];
  
 
  const handleImageSelect = (fieldName, file) => {
    console.log(`Image selected for ${fieldName}:`, file);
    // Example: you can preview the image URL
    console.log("Preview URL:", URL.createObjectURL(file));
  };
  const handleSubmit = () => {
    console.log("datatata");
  };

  //dropdown 

  const dropdownFields1 = {
    label: "Type",
    placeholder: "Choose one",
  };
  const options1 = ["Family", "Home", "Tech", "Style"];

  const handleDropdownSelect1 = (value) => {
    console.log("Selected:", value);
  };
  return (
    <div>
      <div className="w-[70%] bg-white  shadow-md rounded-md  border  mx-auto">
        <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
          <h5 className="text-lg font-semibold">Add New Blog</h5>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 px-4 py-3">
            <Inputfilled
              data={fields}
              onChange={handleInputChange}
              width="w-[100%]"
            />
            <DropDown
              field={dropdownFields1}
              options={options1}
              onSelect={handleDropdownSelect1}
              width="w-[100%]"
            />
            <Inputfilled
              data={fields2}
              onChange={handleInputChange}
              width="w-[100%]"
            />

            <ImageUpload
              data={uploadsOne}
              width="w-[100%]"
              onImageSelect={handleImageSelect}
            />
            <TextArea
              areas={textAreas}
              onChange={handleChange}
              width="w-[100%]"
            />

            <Inputfilled
              data={fields3}
              onChange={handleInputChange}
              width="w-[100%]"
            />
            <ImageUpload
              data={uploadsTwo}
              width="w-[100%]"
              onImageSelect={handleImageSelect}
            />
            <TextArea
              areas={textAreas}
              onChange={handleChange}
              width="w-[100%]"
            />
            <Inputfilled
              data={fields4}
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

export default AddNewBlog;
