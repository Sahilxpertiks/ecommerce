import React from 'react';
import ProductBanner from './ProductBrand';
import "./DummyProduct.css"
const DummyProduct = () => {
  // Example images array for ProductBanner slider
  const images = [
    { src: 'https://ecomus.magentech.com/pub/media/wysiwyg/brand/b1.png', link: 'https://example.com/1' },
    { src: 'https://ecomus.magentech.com/pub/media/wysiwyg/brand/b2.png', link: 'https://example.com/2' },
    { src: 'https://ecomus.magentech.com/pub/media/wysiwyg/brand/b4.png', link: 'https://example.com/4' },
    { src: 'https://ecomus.magentech.com/pub/media/wysiwyg/brand/b5.png', link: 'https://example.com/5' },
    { src: 'https://ecomus.magentech.com/pub/media/wysiwyg/brand/b6.png', link: 'https://example.com/6' },
  ];

  return (
    <div className="relative h-[290px] overflow-hidden font-sans flex items-center justify-center">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[#F1F3F6] bg-[length:20px_20px] bg-[linear-gradient(#FFC2C8_1px,transparent_1px),linear-gradient(90deg,#FFC2C8_1px,transparent_1px)] z-0"></div>
      
      {/* Optional radial overlay */}
      {/* <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_rgba(255,194,200,0.4)_0%,_transparent_60%)] z-10" /> */}

      {/* Centered Product Banner */}
      <div className="banner-div relative z-30">
        <ProductBanner images={images} />
      </div>
    </div>
  );
};

export default DummyProduct;
