import React, { useState } from "react";
import Inputfilled from "../../InputFilledComp/Inputfilled";
import ImageUpload from "../../InputFilledComp/ImageUpload";
import TextArea from "../../InputFilledComp/TextArea";

const AddNewDigitalProducts = () => {
const [textAreas, setTextAreas] = useState([
    { label: "Description", placeholder: "Enter description", value: "" }
  ]);

  const handleChange = (index, value) => {
    const updated = [...textAreas];
    updated[index].value = value;
    setTextAreas(updated);
  };

  const fields = [
    {
      label: "Product Name",
      name: "productName",
      placeholder: "Enter product name",
      required: true,
    },
  ];
  const uploads = [
    {
      label: "Main Images",
      name: "Main Images",
    },
     {
      label: "Thumbnail Image (290x300)",
      name: "Thumbnail Image",
    },
  ];
  const handleImageSelect = (fieldName, file) => {
    console.log(`Image selected for ${fieldName}:`, file);
    // Example: you can preview the image URL
    console.log("Preview URL:", URL.createObjectURL(file));
  };
  const fieldsTwo = [
    {
      label: "Tags",
      name: "Tags",
      placeholder: "Enter tags",
      required: true,
    },
  ];

  const fieldsThree = [
    {
      label: "Meta Title",
      name: "Meta Title",
      placeholder: "Enter Meta Title",
      required: true,
    },
  ];
  
   const uploadsOne = [
    {
      label: "Meta Image",
      name: "Meta Image",
    }
  ];
    const fieldsFour = [
    {
      label: "Tags",
      name: "Tags",
      placeholder: "Enter tags",
      required: true,
    },
  ];
  const handleInputChange = (values) => {
    console.log("Current Form Values:", values);
  };
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-600">Digital Products </h2>
      </div>
        <div className="bg-white shadow rounded-lg">
          <div className="border-b px-4 py-2 bg-gray-200 rounded-t-lg ">
            <h5 className="text-lg font-semibold mb-0">General</h5>
          </div>
          <div className="p-4 w-[100%] flex gap-4  flex-col justify-start items-start">
            <Inputfilled data={fields}  onChange={handleInputChange} width="w-[50%]"/>
            <ImageUpload data={uploads}  width="w-[50%]" onImageSelect={handleImageSelect} />
            <Inputfilled data={fieldsTwo}  onChange={handleInputChange} width="w-[50%]"/>
          </div>
        </div>
        <div className="bg-white shadow rounded-lg">
          <div className="border-b px-4 py-2 bg-gray-200 rounded-t-lg ">
            <h5 className="text-lg font-semibold mb-0"> Images</h5>
          </div>
          <div className="p-4 w-[100%] flex gap-4  flex-col justify-start items-start">
            <ImageUpload data={uploads}  width="w-[50%]" onImageSelect={handleImageSelect}/>
            
          </div>
        </div>
        <div className="bg-white shadow rounded-lg">
          <div className="border-b px-4 py-2 bg-gray-200 rounded-t-lg ">
            <h5 className="text-lg font-semibold mb-0"> Meta Tags</h5>
          </div>
          <div className="p-4 w-[100%] flex gap-4  flex-col justify-start items-start">
            <Inputfilled data={fieldsThree}  onChange={handleInputChange} width="w-[50%]"/>
             <TextArea areas={textAreas} onChange={handleChange} width="w-[50%]"/>
            <ImageUpload data={uploadsOne} width="w-[50%]" onImageSelect={handleImageSelect} />
          </div>
        </div>
      </div>
  );
};

export default AddNewDigitalProducts;
