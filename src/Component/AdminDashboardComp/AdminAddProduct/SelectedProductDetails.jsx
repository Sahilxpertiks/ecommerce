import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaCheck } from 'react-icons/fa'
import { IoIosCart, IoIosFlash } from 'react-icons/io'
import { CiHeart, CiDeliveryTruck } from 'react-icons/ci'
import { RiQuestionLine, RiRefund2Line } from 'react-icons/ri'
import { LuShip } from 'react-icons/lu'

// Mock product data (replace with actual data or props)
const sampleProduct = {
  title: "Sample Product",
  images: [
    "https://themewagon.github.io/electro/img/product01.png",
    "https://themewagon.github.io/electro/img/product02.png",
    "https://themewagon.github.io/electro/img/product09.png",
    "https://themewagon.github.io/electro/img/product01.png",

  ],
  rating: 4.5,
  ratingsCount: 120,
  reviewsCount: 50,
  price: 1500,
  originalPrice: 2000,
  discount: "25% OFF"
};

const SelectedProductDetails = ({back}) => {
  const [product] = useState(sampleProduct);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);

  const increment = () => {
    setQuantity((prev) => Math.min(prev + 1, 10000));
  };

  const decrement = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  if (!product) {
    return <p className="text-center mt-10">Product not found.</p>;
  }

  const thumbnails = product.images;
  const products = [product]; // You can replace this with an actual product list

  return (
    <>
    <div className={`mb-2 flex justify-between items-center border-b `}>
        <h5 className="font-semibold text-xl  ">Product Details</h5>
        <div className="mb-2 flex gap-4  justify-between items-center">
          <button className="px-3 py-1 bg-gray-300 rounded-lg" onClick={back}>
            Back
          </button>
          <button className="px-3 py-1 bg-[#D10024] text-[#ffff] rounded-lg">
            Delete
          </button>
        </div>
      </div>
      <div className="my-8 border flex gap-2 justify-between items-start">
      {/* Left Image Section */}
      <div className="w-[40%] sticky top-4 mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
        <div className="w-full flex gap-4">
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
          <div className="w-3/4 flex items-center justify-center">
            <img
              src={selectedImage}
              alt="Selected Product"
              className="w-80 h-80 object-contain border p-2"
            />
          </div>
        </div>
      </div>

      {/* Right Product Detail Section */}
      <div className="w-[60%]">
        {products.map((product, index) => (
          <div key={index} className="w-full border rounded-lg p-4 shadow hover:shadow-lg transition">
            <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>

            <div className="my-4 flex items-center space-x-2 text-sm text-gray-600">
              <span className="flex items-center space-x-1">
                <span className="text-yellow-500 font-bold">{product.rating}</span>
                <img
                  src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMyIgaGVpZ2h0PSIxMiI+PHBhdGggZmlsbD0iI0ZGRiIgZD0iTTYuNSA5LjQzOWwtMy42NzQgMi4yMy45NC00LjI2LTMuMjEtMi44ODMgNC4yNTQtLjQwNEw2LjUuMTEybDEuNjkgNC4wMSA0LjI1NC40MDQtMy4yMSAyLjg4Mi45NCA0LjI2eiIvPjwvc3ZnPg=="
                  alt="star"
                  className="w-4 h-4"
                />
              </span>
              <span>{product.ratingsCount} Ratings & {product.reviewsCount} Reviews</span>
            </div>

            <div className="text-sm text-green-600 font-semibold my-4">Special price</div>

            <div className="my-4 flex items-baseline space-x-3">
              <div className="text-2xl font-bold text-gray-900">₹{product.price}</div>
              <div className="text-sm line-through text-gray-500">₹{product.originalPrice}</div>
              <div className="text-sm text-green-600">{product.discount}</div>
            </div>

            {/* Quantity */}
            <label htmlFor="qty" className="text-sm font-medium text-gray-700">Qty</label>
            <div className="my-4 flex items-center">
              <button onClick={decrement} className="px-3 py-1 text-lg bg-gray-200 hover:text-[#D10024]">−</button>
              <p className="w-16 text-center bg-gray-200 px-2 py-2 text-sm">{quantity}</p>
              <button onClick={increment} className="px-3 py-1 text-lg bg-gray-200 hover:text-[#D10024]">+</button>
            </div>

            {/* Buttons */}
            <div className="my-6 flex flex-col gap-6">
              <div className="flex justify-between items-center gap-4">
                <NavLink to="#" className="group/button inline-flex items-center justify-center w-[80%] h-12 p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg transition-all duration-300 hover:bg-black hover:text-[#D10024]">
                  <span className="inline-block w-0 overflow-hidden transition-all duration-300 group-hover/button:w-5 mr-2 text-white group-hover/button:text-[#D10024]">
                    <IoIosCart size={20} />
                  </span>
                  <span>Add to Cart</span>
                </NavLink>
                <div className="w-[10%] flex rounded-lg justify-center items-center p-2 border hover:border-[#D10024]">
                  <CiHeart size={30} />
                </div>
              </div>

              <NavLink to="#" className="group/button inline-flex items-center justify-center w-full h-12 p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg transition-all duration-300 hover:bg-black hover:text-[#D10024]">
                <span className="inline-block w-0 overflow-hidden transition-all duration-300 group-hover/button:w-5 mr-2 text-white group-hover/button:text-[#D10024]">
                  <IoIosFlash size={20} />
                </span>
                <span>BUY NOW</span>
              </NavLink>
            </div>

            {/* Other Info */}
            <div className="my-6 flex flex-col sm:flex-row gap-4">
              <div className="cursor-pointer text-sm inline-flex items-center gap-2">
                <RiQuestionLine size={25} />
                <span className="font-semibold text-gray-800">Ask a question</span>
              </div>
              <div className="cursor-pointer text-sm inline-flex items-center gap-2">
                <CiDeliveryTruck size={30} />
                <span className="font-semibold text-gray-800">Delivery & Return</span>
              </div>
            </div>

            <div className="my-6 flex flex-col lg:flex-row gap-8">
              <div className="w-full lg:w-1/2 border p-6 rounded flex flex-col items-center gap-4">
                <LuShip size={30} />
                <p className="text-gray-700 text-center">
                  Estimate delivery times:<br />
                  <strong>12–26 days</strong> (International),<br />
                  <strong>3–6 days</strong> (United States)
                </p>
              </div>
              <div className="w-full lg:w-1/2 border p-6 rounded flex flex-col items-center gap-4">
                <RiRefund2Line size={30} />
                <p className="text-gray-700 text-center">
                  Returns accepted within <strong>30 days</strong> of purchase. Buyer pays return shipping.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
   
  )
}

export default SelectedProductDetails
