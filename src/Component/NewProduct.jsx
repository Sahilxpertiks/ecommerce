import React, { useEffect, useState } from "react";

import ProductCard from "./ProductCardComp/ProductCard";

const NewProduct = () => {
  const [activeTab, setActiveTab] = useState("Laptops");
const [productData ,setProductData] = useState([])
  const tabs = ["Laptops", " Smartphones", " Cameras", " Accessories"];

 

  useEffect(() => {
    // Fetch cards data
    fetch("src/Component/MenuPage/slideData.json")
      .then((res) => res.json())
      .then((data) => setProductData(data))
      .catch((err) => console.error("Error loading cards data:", err));

  }, []);

  return (
    <div className="max-w-[1920px] m-auto p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mx-4 md:mx-6 my-4 md:my-6 gap-4 md:gap-0">
        {/* Heading */}
        <div>
          <h2 className="font-bold text-xl md:text-2xl uppercase">
            New Products
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap md:flex-nowrap gap-2 md:gap-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
          py-2 px-4 whitespace-nowrap
          border-b-2 
          hover:border-red-500
          transition-all
          ${
            activeTab === tab
              ? "text-red-600 border-red-600 font-bold"
              : "text-gray-700 font-normal"
          }
        `}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content based on the active tab */}
      <div className="mx-6 my-4">
        {activeTab === "Laptops" && <ProductCard products={productData} />}
        {activeTab === " Smartphones" && <ProductCard products={productData} />}
        {activeTab === " Cameras" && <ProductCard products={productData} />}
        {activeTab === " Accessories" && <ProductCard products={productData} />}
      </div>
    </div>
  );
};

export default NewProduct;
