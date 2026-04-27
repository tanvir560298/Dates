import React from "react";
import { useLoaderData } from "react-router";
import DateCard from "../Components/DateCard";

const Home = () => {
  const dates = useLoaderData();

  return (
    <div className="container mx-auto px-4 mt-6">
      <div
        className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        gap-6
      "
      >
        {dates.map((date) => (
          <DateCard key={date.id} date={date} />
        ))}
      </div>
    </div>
  );
};

export default Home;
