import { useEffect, useState } from "react";
import { IoIosCart, IoIosFlash } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";
import { CiDeliveryTruck, CiHeart } from "react-icons/ci";
import { RiQuestionLine, RiRefund2Line } from "react-icons/ri";
import { LuShip } from "react-icons/lu";
import ProductDescriptions from "./ProductDescriptions";
import ProductReview from "./ProductReview";
import ReturnPolicy from "./ProductPolicy";
import Wishlistcard from "../WhishlistComp/Wishlistcard";
import ProductCard from "./ProductCard";
import { FaStar } from "react-icons/fa";

const ProductDetails = () => {
  const { state } = useLocation();
  const product = state?.product;
  const [selectedImage, setSelectedImage] = useState(product.img);
  const [activeTab, setActiveTab] = useState("Descriptions");

  const tabs = ["Descriptions", " Reviews", " Return Policies"];

  if (!product) {
    return <p className="text-center mt-10">Product not found.</p>;
  }

  const [quantity, setQuantity] = useState(1);

  const increment = () => {
    setQuantity((prev) => Math.min(prev + 1, 10000));
  };

  const decrement = () => {
    setQuantity((prev) => Math.max(prev - 1, 0));
  };

  const handleChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 0 && value <= 10000) {
      setQuantity(value);
    }
  };
  const thumbnails = [
    product.img,
    product.img2,
    product.img3,
    product.img4,
  ].filter(Boolean);
  const products = [
    {
      title: "Eston Teddy Bear 3 feet Pink Soft Toy ",
      rating: 3.8,
      ratingsCount: 3338,
      reviewsCount: 185,
      price: 252,
      originalPrice: 1299,
      discount: "80% off",
      type: "Special Price",
      description:
        "Get extra ₹27 off on 1 item(s) (price inclusive of cashback/coupon)",
      icon: "https://rukminim2.flixcart.com/www/36/36/promos/30/07/2019/79f48e86-8a93-46ab-b45a-5a12df491941.png?q=90",
      descriptiontext: `Super Soft Plush Toy Soft Stuffed for Kids utility: Gift for Boyfriend,Girlfriend, Wife, Husband, Couple,
 House Warming, Home Decor, Ideal Gift for Loved One, Romantic Gift for Lover, Honeymoon Gift and Special Gift for Life
  Partner. Perfect option to gift this cute stuffed soft toy on special occasions such as Valentine day, propose day, hug day,
   Rakshbandhan and to express your love made out of non-toxic polyester and fur fabrics Excellent filling fiber used has good
    resiliency making it most appropriate for machine or hand wash. Care Instruction: Do not bleach or soak. Do not wash them 
    with the filler.`,

      title1: "Specifications",
      items: [
        { label: "Sound Support", value: "No" },
        { label: "Washable", value: "Yes" },
        { label: "Ideal For", value: "Boys and Girls" },
        { label: "Minimum Age", value: "2 years" },
        { label: "Filling Material", value: "PLUSH" },
        { label: "External Material", value: "COTTON" },
        { label: "Net Quantity", value: "1" },
      ],
    },
  ];

  const description = [
    {
      heading: "Description",
      type: "paragraph",
      content:
        "Button-up shirt sleeves and a relaxed silhouette. It’s tailored with drapey, crinkle-texture fabric that’s made from LENZING™ ECOVERO™ Viscose — responsibly sourced wood-based fibres produced through a process that reduces impact on forests, biodiversity and water supply.",
    },
    {
      heading: "Features",
      type: "list",
      content: [
        "Front button placket",
        "Adjustable sleeve tabs",
        "Babaton embroidered crest at placket and hem",
      ],
    },
    {
      heading: "Materials Care",
      type: "list",
      content: [
        "Content: 100% LENZING™ ECOVERO™ Viscose",
        "Care: Hand wash",
        "Imported",
      ],
    },
    {
      heading: "Materials Care",
      type: "icons",
      content: [
        {
          icon: "https://ecomus.magentech.com/pub/media/wysiwyg/icon-image/image_demo-des_pr_1.png",
          text: "Machine wash max. 30ºC. Short spin.",
        },
        {
          icon: "https://ecomus.magentech.com/pub/media/wysiwyg/icon-image/image_demo-des_pr_2.png",
          text: "Iron maximum 110ºC.",
        },
        {
          icon: "https://ecomus.magentech.com/pub/media/wysiwyg/icon-image/image_demo-des_pr_3.png",
          text: "Do not bleach/bleach.",
        },
        {
          icon: "https://ecomus.magentech.com/pub/media/wysiwyg/icon-image/image_demo-des_pr_4.png",
          text: "Do not dry clean.",
        },
        {
          icon: "https://ecomus.magentech.com/pub/media/wysiwyg/icon-image/image_demo-des_pr_5.png",
          text: "Tumble dry, medium heat.",
        },
      ],
    },
  ];

  const Releatedproducts = [
    {
      id: 1,
      img: "https://themewagon.github.io/electro/img/product02.png",
      title: "Smartphone XYZ",
      category: "Electronics",
      price: "$299",
      oldPrice: "$399",
      rating: 4,
      label: "New",
      discount: "-25%",
    },
    {
      id: 2,
      img: "https://themewagon.github.io/electro/img/product01.png",
      title: "Wireless Headphones",
      category: "Accessories",
      price: "$89",
      oldPrice: "$129",
      rating: 5,
      label: "Sale",
      discount: "-30%",
    },
    {
      id: 3,
      img: "https://themewagon.github.io/electro/img/product02.png",
      title: "Smartphone XYZ",
      category: "Electronics",
      price: "$299",
      oldPrice: "$399",
      rating: 4,
      label: "New",
      discount: "-25%",
    },
    {
      id: 4,
      img: "https://themewagon.github.io/electro/img/product01.png",
      title: "Wireless Headphones",
      category: "Accessories",
      price: "$89",
      oldPrice: "$129",
      rating: 5,
      label: "Sale",
      discount: "-30%",
    },
    {
      id: 5,
      img: "https://themewagon.github.io/electro/img/product01.png",
      title: "Wireless Headphones",
      category: "Accessories",
      price: "$89",
      oldPrice: "$129",
      rating: 5,
      label: "Sale",
      discount: "-30%",
    },
    {
      id: 6,
      img: "https://themewagon.github.io/electro/img/product02.png",
      title: "Smartphone XYZ",
      category: "Electronics",
      price: "$299",
      oldPrice: "$399",
      rating: 4,
      label: "New",
      discount: "-25%",
    },
    {
      id: 7,
      img: "https://themewagon.github.io/electro/img/product01.png",
      title: "Wireless Headphones",
      category: "Accessories",
      price: "$89",
      oldPrice: "$129",
      rating: 5,
      label: "Sale",
      discount: "-30%",
    },
  
];

useEffect(() => {
  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
}, []);
  return (
    <div className="max-w-6xl relative  mx-auto">
      <div className=" bg-[#fff] ">
        <div className="my-8 border flex gap-2  justify-between items-start ">
          <div className="w-[40%] sticky top-4  mx-auto p-6 ">
            <h1 className="text-2xl font-bold mb-4 ">{product.title}</h1>
            <div className="w-full flex gap-4">
              {/* Thumbnails */}
              <div className="w-1/4 flex flex-col gap-2">
                {thumbnails.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index}`}
                    className={`w-full h-20 object-contain border p-2 cursor-pointer ${
                      selectedImage === img ? "border-blue-500" : ""
                    }`}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>

              {/* Main Image */}
              <div className="w-3/4 flex items-center justify-center">
                <img
                  src={selectedImage}
                  alt="Selected Product"
                  className="w-80 h-80 object-contain border p-2"
                />
              </div>
            </div>
          </div>
          <div className="w-[60%]  ">
            {products.map((product, index) => (
              <div
                key={index}
                className="w-[100%] border rounded-lg p-4 shadow hover:shadow-lg transition"
              >
                <h1 className="text-3xl font-bold text-gray-800">
                  <span
                    className="block"
                    data-ui-id="page-title-wrapper"
                    itemProp="name"
                  >
                    {product.title}
                  </span>
                </h1>

                <div className="my-4 flex items-center space-x-2 text-sm text-gray-600 ">
                  <span className="flex items-center space-x-1">
                    <span className="text-yellow-500 font-bold">
                      {product.rating}
                    </span>
                     <FaStar  color="#F7D200"/>
                    
                  </span>
                  <span>
                    {product.ratingsCount} Ratings & {product.reviewsCount}
                    Reviews
                  </span>
                </div>

                <div className="text-sm text-green-600 font-semibold my-4">
                  Special price
                </div>

                <div className="my-4 flex items-baseline space-x-3">
                  <div className="text-2xl font-bold text-gray-900">
                    ₹{product.price}
                  </div>
                  <div className="text-sm line-through text-gray-500">
                    ₹{product.originalPrice}
                  </div>
                  <div className="text-sm text-green-600  ">
                    {product.discount}
                  </div>
                </div>
                <label
                  htmlFor="qty"
                  className="text-sm font-medium text-gray-700"
                >
                  Qty
                </label>
                <div className=" my-4 flex  justify-start items-center">
                  {/* Minus button */}
                  <button
                    type="button"
                    onClick={decrement}
                    className="px-3 py-1 text-lg bg-gray-200 hover:text-[#D10024] "
                  >
                    −
                  </button>

                  {/* Quantity input */}
                  <p className="w-16 text-center bg-gray-200   px-2 py-2 text-sm">
                    {" "}
                    {quantity}
                  </p>
                  {/* Plus button */}
                  <button
                    type="button"
                    onClick={increment}
                    className="px-3 py-1 text-lg bg-gray-200 hover:text-[#D10024] "
                  >
                    +
                  </button>
                </div>

                <div className="my-6 flex flex-col justify-start items-start gap-6  group">
                  {/* ADD TO CART BUTTON */}

                  <div className="w-[100%] flex justify-between items-center gap-4  ">
                    <NavLink
                      to="/cart"
                      className="group/button relative  inline-flex items-center justify-center w-[80%] h-12 p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg transition-all duration-300 hover:bg-black hover:text-[#D10024]"
                    >
                      <span className="inline-block w-0 overflow-hidden transition-all duration-300 group-hover/button:w-5 mr-2 text-white group-hover/button:text-[#D10024]">
                        <IoIosCart size={20} />
                      </span>
                      <span>Add to Cart</span>
                    </NavLink>

                    {/* Add to Wishlist */}
                    <div className="w-[10%] flex rounded-lg  jusctify-center items-center  p-2 border hover:border-[#D10024]">
                      <CiHeart size={30} className=" w-full " />
                    </div>
                  </div>

                  {/* BUY NOW BUTTON */}
                  <NavLink
                    to="/cart"
                    className="group/button relative  inline-flex items-center justify-center w-[100%] h-12 p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg transition-all duration-300 hover:bg-black hover:text-[#D10024]"
                  >
                    <span className="inline-block w-0 overflow-hidden transition-all duration-300 group-hover/button:w-5 mr-2 text-white group-hover/button:text-[#D10024]">
                      <IoIosFlash size={20} />
                    </span>
                    <span>BUY NOW</span>
                  </NavLink>
                </div>
                <div className="my-6 flex flex-col sm:flex-row gap-4">
                  {/* Ask a Question Button */}
                  <div
                    className="cursor-pointer text-sm inline-flex items-center gap-2"
                    data-toggle="modal"
                    data-target="#askquestionModal"
                  >
                    <span className="inline-block text-gray-700">
                      <RiQuestionLine size={25} />
                    </span>
                    <span className="font-semibold text-gray-800">
                      Ask a question
                    </span>
                  </div>

                  {/* Delivery & Return Button */}
                  <div
                    className="cursor-pointer text-sm inline-flex items-center gap-2"
                    data-toggle="modal"
                    data-target="#deliveryModal"
                  >
                    <CiDeliveryTruck size={30} />
                    <span className="font-semibold text-gray-800">
                      Delivery & Return
                    </span>
                  </div>
                </div>
                <div className="my-6 flex flex-col lg:flex-row gap-8">
                  {/* Delivery Info */}
                  <div className="w-full lg:w-1/2  border p-6 rounded">
                    <div className="flex flex-col  justify-center items-center gap-4">
                      <div className="shrink-0">
                        <LuShip size={30} />
                      </div>
                      <p className="text-gray-700  text-center ">
                        Estimate delivery times:
                        <br />
                        <strong> 12-26 days</strong>
                        <br /> (International),
                        <strong> 3-6 days</strong>
                        <br /> (United States).
                      </p>
                    </div>
                  </div>

                  {/* Return Info */}
                  <div className="w-full lg:w-1/2 border p-6 rounded">
                    <div className="flex flex-col  justify-center items-center gap-4">
                      <div className="shrink-0">
                        <RiRefund2Line size={30} />
                      </div>

                      <p className="text-gray-700 text-center ">
                        Returns accepted within <strong>30 days</strong> of
                        purchase. Buyer pays return shipping.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className=" px-8 flex flex-wrap md:flex-nowrap gap-2 md:gap-4">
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
              ? "border-red-600 text-red-600 font-bold"
              : "text-gray-700 font-normal"
          }
        `}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="mx-6 my-4">
          {activeTab === "Descriptions" && (
            <ProductDescriptions data={description} />
          )}
          {activeTab === " Reviews" && <ProductReview />}
          {activeTab === " Return Policies" && <ReturnPolicy />}
        </div>
      </div>

      <h2 className="font-bold text-4xl mb-6  text-center"> Releated Post </h2>
      <ProductCard products={Releatedproducts}/>
    </div>
  );
};

export default ProductDetails;
