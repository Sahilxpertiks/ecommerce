import React, { useState } from "react";
import Pagination from "../../PaginationComp/Pagination";
import { FaBan, FaEdit, FaTrash } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { HiOutlineTrash } from "react-icons/hi2";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import ImageUpload from "../../InputFilledComp/ImageUpload";
import DropDown from "../../InputFilledComp/DropDown";
import TextArea from "../../InputFilledComp/TextArea";

const AddNewSizeChart = () => {
  const [textAreas, setTextAreas] = useState([
    { label: "Description", placeholder: "Enter description", value: "" },
  ]);
  const handleChange = (index, value) => {
    const updated = [...textAreas];
    updated[index].value = value;
    setTextAreas(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this with your API submission logic
    console.log("Submitted Name:", name);
  };

  const Lfields = [
    {
      label: "Chart Name",
      name: "Chart Name",
      placeholder: "Enter Chart Name",
      required: true,
    },
  ];
  const uploadsOne = [
    {
      label: "Meta Image",
      name: "Meta Image",
    },
  ];
  const handleImageSelect = (fieldName, file) => {
    console.log(`Image selected for ${fieldName}:`, file);
    // Example: you can preview the image URL
    console.log("Preview URL:", URL.createObjectURL(file));
  };

  const dropdownFields1 = {
    label: "Category",
    placeholder: "Choose Category",
  };
  const options1 = ["Party Dress", "Women Clothing Fashion"];

  const handleDropdownSelect1 = (value) => {
    console.log("Selected:", value);
  };
  const dropdownFields2 = {
    label: "Fit Type",
    placeholder: "Choose Fit Type",
  };
  const dropdownFields3 = {
    label: "Stretch Type",
    placeholder: "Choose Stretch Type",
  };
  const dropdownFields4 = {
    label: "Measurement Points",
    placeholder: "Choose Measurement Points",
  };
   const dropdownFields5 = {
    label: "Size Options",
    placeholder: "Choose Size Options",
  };
  const options2 = ["Slim Fit", "Regular Fit", "Relaxed"];
  const options3 = ["Non", "Slight", "Medium", "High"];
  const options4 = ["Party Dress", "Women Clothing Fashion"];
  const options5 = ["S", "M", "L", "XL", "XLL"];

  const handleInputChange = (values) => {
    console.log("Current Form Values:", values);
  };
  return (
    <div className="p-6 w-[100%] bg-white shadow-lg rounded-xl ">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">
          Add new Size chart
        </h2>
      </div>
      <div className="flex gap-4 justify-between items-start">
        <div className="w-[60%] border rounded-md">
          <div className="overflow-x-auto rounded-md">
            <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
              <h5 className="text-lg font-semibold">Size Chart Information</h5>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4 px-4 py-3">
                <Inputfilled
                  data={Lfields}
                  onChange={handleInputChange}
                  width="w-[100%]"
                />
                <ImageUpload
                  data={uploadsOne}
                  width="w-[100%]"
                  onImageSelect={handleImageSelect}
                />
                <DropDown
                  field={dropdownFields1}
                  options={options1}
                  onSelect={handleDropdownSelect1}
                  width="w-[100%]"
                />
                <TextArea
                  areas={textAreas}
                  onChange={handleChange}
                  width="w-[100%]"
                />
              </div>
            </form>
          </div>
        </div>

        <div className="w-[40%] shadow-md rounded-md  border  mx-auto">
          <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
            <h5 className="text-lg font-semibold">Add New color</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 px-4 py-3">
              <DropDown
                field={dropdownFields2}
                options={options2}
                onSelect={handleDropdownSelect1}
                width="w-[100%]"
              />
              <DropDown
                field={dropdownFields3}
                options={options3}
                onSelect={handleDropdownSelect1}
                width="w-[100%]"
              />
              <DropDown
                field={dropdownFields4}
                options={options4}
                onSelect={handleDropdownSelect1}
                width="w-[100%]"
              />
              <DropDown
                field={dropdownFields5}
                options={options5}
                onSelect={handleDropdownSelect1}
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
    </div>
  );
};

export default AddNewSizeChart;
