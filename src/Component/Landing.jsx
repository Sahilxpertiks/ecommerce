import React, { useEffect, useState } from "react";
import Card from "./CardComp/Card";
import Carousel from "./CarouselComp/Carousel";
import NewProduct from "./NewProduct";
import TopSelling from "./TopSelling";
import ProductBanner from "./ProductBrandComp/ProductBrand";
import DummyProduct from "./ProductBrandComp/DummyProductB";
import CountdownTimer from "./CountDownBannerComp/CountDownTimer";

const Landing = () => {
  const [cards, setCards] = useState([]);
  const [products, setProducts] = useState([]);
  const [bannerData, setBannerData] = useState([]);
   
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);
  
  useEffect(() => {
    // Fetch cards data
    fetch("src/Component/Landing/card.json")
      .then((res) => res.json())
      .then((card) => setCards(card))
      .catch((err) => console.error("Error loading cards data:", err));

    // Fetch products data
    fetch("src/Component/Landing/product.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading products data:", err));

    // Fetch banner data
    fetch("src/Component/Landing/banner.json")
      .then((res) => res.json())
      .then((data) => setBannerData(data))
      .catch((err) => console.error("Error loading banner data:", err));
  }, []);

  
  return (
    <div>
      <Card data={cards} />
      <NewProduct />
    
     <CountdownTimer/>

      <TopSelling />
      {/* <ProductBanner images={BannerData} /> */}
      <DummyProduct />
      <div className="my-12 container m-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4">
          <div className="md:w-full ">
            <div className="mb-4">
              <h4 className="text-xl font-semibold mb-2">Top Selling</h4>
              {/* Navigation is built-in with arrows */}
            </div>
            <Carousel data={products} />
          </div>

          <div className="md:w-full ">
            <div className="mb-4">
              <h4 className="text-xl font-semibold mb-2"> Hot Deals </h4>
              {/* Navigation is built-in with arrows */}
            </div>
            <Carousel data={products} />
          </div>

          <div className="md:w-full ">
            <div className="mb-4">
              <h4 className="text-xl font-semibold mb-2">Categories</h4>
              {/* Navigation is built-in with arrows */}
            </div>
            <Carousel data={products} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;