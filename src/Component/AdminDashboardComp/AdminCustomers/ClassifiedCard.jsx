import React from "react";
import { NavLink } from "react-router-dom";

const ClassifiedCard = ({data}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {data.map((pkg) => (
        <div
          key={pkg.id}
          className="bg-white shadow rounded text-center p-4 flex flex-col items-center"
        >
          <img
            src={pkg.logo}
            alt={`${pkg.name} Logo`}
            className="mb-4 h-[150px] object-contain"
          />
          <p className="mb-2 font-semibold text-lg">{pkg.name}</p>
          <p className="text-xl font-bold">{pkg.price}</p>
          <p className="text-sm mt-2">
            Product Upload:{" "}
            <span className="font-bold">{pkg.uploadLimit}</span>
          </p>

          <div className="mt-4 flex gap-2">
            <NavLink
              to={pkg.editUrl}
              className="bg-blue-500 text-white px-3 py-1 text-sm rounded hover:bg-blue-600"
            >
              Edit
            </NavLink>
            <NavLink
              to={pkg.deleteUrl}
              className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600"
            >
              Delete
            </NavLink>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClassifiedCard;
