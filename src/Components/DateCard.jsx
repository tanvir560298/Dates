import React from "react";
import { Link } from "react-router";

const DateCard = ({ date }) => {
  const { id, name, image, shortDescription, averagePriceSAR } = date;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl hover:scale-[1.02] transition duration-300 rounded-2xl overflow-hidden">
      
      {/* Image */}
      <figure>
        <img
          src={image}
          alt={name}
          className="h-48 md:h-52 w-full object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        
        {/* Title */}
        <h2 className="card-title text-amber-900 text-lg">
          {name}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {shortDescription}
        </p>

        {/* Price */}
        <p className="font-semibold text-amber-700">
          {averagePriceSAR}
        </p>

        {/* Button */}
        <div className="card-actions justify-end mt-2">
          <Link
            to={`/dates/${id}`}
            className="btn bg-amber-700 text-white hover:bg-amber-800 border-none rounded-full px-5"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DateCard;