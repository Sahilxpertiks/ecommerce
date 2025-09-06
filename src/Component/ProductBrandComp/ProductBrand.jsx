import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
const ProductBanner = ({ images = [] }) => {
  const containerRef = useRef(null);
  const logos = [...images, ...images];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scrollAmount = 0;
    const scrollStep = 0.5; 

    let animationFrameId;

    const maxScroll = container.scrollWidth / 2;

    const scroll = () => {
      scrollAmount += scrollStep;
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0; // reset scroll
      }
      container.scrollLeft = scrollAmount;

      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [logos]);

  return (
    <div className="max-w-[1920px] mx-auto flex flex-wrap gradient-background">
      <div className="w-full md:flex-1  p-20 relative overflow-hidden">
        <div
          ref={containerRef}
          className="flex gap-20 whitespace-nowrap overflow-x-hidden"
        >
          {logos.map(({ src, link }, index) => (
            <NavLink
              key={index}
              to={link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-10 inline-block flex-shrink-0"
            >
              <img
                src={src}
                alt={`Client logo ${index + 1}`}
                className="w-[160px] h-[120px] md:h-[120px] object-contain"
              />
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductBanner;
