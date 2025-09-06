import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-10 -top-10 z-10 bg-white p-2 rounded-full shadow"
  >
    <FaArrowRight />
  </button>
)

const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-20 -top-10 z-10 bg-white p-2 rounded-full shadow"
  >
    <FaArrowLeft />
  </button>
)

const Carousel = ({ data }) => {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  }

  return (
    <div className="relative">
      <Slider {...settings}>
        {[0, 1].map((chunkIdx) => (
          <div key={chunkIdx}>
            <div className="grid gap-4">
              {data.slice(chunkIdx * 3, chunkIdx * 3 + 3).map((product) => (
                <div key={product.id} className="flex  p-2">
                  <img src={product.img} alt={product.name} className="w-16 h-16 object-contain mr-4" />
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <h3 className="text-md font-medium">{product.name}</h3>
                    <h4 className="text-sm text-red-600 font-semibold">
                      ${product.price.toFixed(2)}{' '}
                      <span className="line-through text-gray-400">${product.oldPrice.toFixed(2)}</span>
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default Carousel
