import React from "react";
import { Link, useLoaderData, useParams } from "react-router";

const DateDetails = () => {
  const dates = useLoaderData();
  const { id } = useParams();

  const singleDate = dates.find(
    (date) => date.id === Number(id)
  );

  // ⚠️ Safety check
  if (!singleDate) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="px-4 py-6 max-w-5xl mx-auto">
      
      {/* Title */}
      <h1 className="text-2xl md:text-4xl font-bold text-amber-900 mb-4">
        {singleDate.name}
      </h1>

      {/* Image */}
      <img
        src={singleDate.image}
        alt={singleDate.name}
        className="w-full h-60 md:h-80 object-cover rounded-xl mb-6"
      />

      {/* Price */}
      <p className="text-base md:text-lg font-semibold text-amber-700">
        Price: {singleDate.averagePriceSAR}
      </p>

      {/* Description */}
      <p className="mt-4 text-gray-700 text-sm md:text-base">
        {singleDate.shortDescription}
      </p>

      {/* Health Benefits */}
      <div className="mt-6">
        <h2 className="text-xl md:text-2xl font-semibold text-amber-800">
          Health Benefits
        </h2>
        <p className="mt-2 text-gray-700 text-sm md:text-base">
          {singleDate.healthBenefits}
        </p>
      </div>

      {/* Origin */}
      <div className="mt-6">
        <h2 className="text-xl md:text-2xl font-semibold text-amber-800">
          Origin
        </h2>
        <p className="mt-2 text-gray-700 text-sm md:text-base">
          {singleDate.origin}
        </p>
      </div>

      {/* Optional Back Button */}
      <div className="mt-8">
        <Link
          href="/"
          className="btn bg-amber-700 text-white hover:bg-amber-800 border-none"
        >
          ← Back
        </Link>
      </div>

    </div>
  );
};

export default DateDetails;