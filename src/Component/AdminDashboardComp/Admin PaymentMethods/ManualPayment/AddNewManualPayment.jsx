import React, { useState } from "react";
import Inputfilled from "../../../InputFilledComp/Inputfilled";
import ImageUpload from "../../../InputFilledComp/ImageUpload";
import DropDown from "../../../InputFilledComp/DropDown";
import TextArea from "../../../InputFilledComp/TextArea";

const AddNewManualPayment = () => {
  const [textAreas, setTextAreas] = useState([
    { label: "Description", placeholder: "Enter description", value: "" },
  ]);

  const handleChange = (index, value) => {
    const updated = [...textAreas];
    updated[index].value = value;
    setTextAreas(updated);
  };
  const fields = [
    {
      label: "Name",
      name: "Name",
      placeholder: "Enter Name",
      required: true,
    },
  ];

  const uploadsOne = [
    {
      label: "Checkout Thumbnail (438x235)px",
      name: "Checkout",
    },
  ];
  const handleInputChange = (values) => {
    console.log("Current Form Values:", values);
  };
  const handleImageSelect = (fieldName, file) => {
    console.log(`Image selected for ${fieldName}:`, file);
    // Example: you can preview the image URL
    console.log("Preview URL:", URL.createObjectURL(file));
  };
  const handleSubmit = () => {
    console.log("datatata");
  };
  const dropdownFields1 = {
    label: "Type",
    placeholder: "Choose one",
  };
  const options1 = ["Custom Payment", "Bank Payment", "Check Payment"];

  const handleDropdownSelect1 = (value) => {
    console.log("Selected:", value);
  };
  return (
    <div>
      <div className="w-[70%] bg-white  shadow-md rounded-md  border  mx-auto">
        <div className="text-md bg-gray-100 text-gray-600 border-b px-4 py-2">
          <h5 className="text-lg font-semibold">
            Add New Manual payment Methods
          </h5>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 px-4 py-3">
            <DropDown
              field={dropdownFields1}
              options={options1}
              onSelect={handleDropdownSelect1}
              width="w-[100%]"
            />

            <Inputfilled
              data={fields}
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

export default AddNewManualPayment;
