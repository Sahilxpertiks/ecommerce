import React from "react";
import "./Card.css";
import { NavLink } from "react-router-dom";

const Card = ({ data }) => {
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-8 lg:px-14">
        {data.map((card, index) => (
          <div
            key={index}
            className="relative group overflow-hidden w-full aspect-[4/3] shadow-md"
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[#D10024] clip-triangle transform transition-transform ">
              <div className="p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">
                  {card.title}
                  <br />
                  {card.subtitle}
                </h2>
                <NavLink
                  to ={card.link}
                  className="inline-flex items-center text-sm font-semibold"
                >
                  SHOP NOW ➜
                </NavLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
